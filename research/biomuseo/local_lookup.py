import json, re, urllib.request, urllib.parse, concurrent.futures
from pathlib import Path
BBOX="-79.550,8.927,-79.540,8.937"
ANATI="https://sigigntg.anati.gob.pa/arcgisserver/rest/services/Hosted/"
report={"bbox":BBOX,"searches":[],"layers":[],"errors":[]}
features=[]
def get(url,**params):
    params.setdefault("f","json")
    req=urllib.request.Request(url+"?"+urllib.parse.urlencode(params),headers={"User-Agent":"DeltaX public park geometry research"})
    with urllib.request.urlopen(req,timeout=20) as r:d=json.load(r)
    if "error" in d:raise RuntimeError(str(d["error"]))
    return d
layers={ANATI+"FINCAS_MADRES/FeatureServer/22",ANATI+"PREDIOS_TITULADOS_MIGRADOS/FeatureServer/0"}
try:
    org=get("https://geomupa.maps.arcgis.com/sharing/rest/portals/self").get("id")
    if not org:raise RuntimeError("No public org ID")
    for term in ('parques','"areas verdes"','"espacios abiertos"','catastro','zonificacion','arbolado'):
        d=get("https://www.arcgis.com/sharing/rest/search",q=f'orgid:{org} AND type:"Feature Service" AND ({term})',num=30)
        items=[{"id":x["id"],"title":x["title"],"url":x.get("url")} for x in d.get("results",[])]
        report["searches"].append({"term":term,"items":items})
        for x in items:
            url=x.get("url")
            if not url or not url.startswith("https://"):continue
            try:
                if re.search(r"/(?:FeatureServer|MapServer)/\d+$",url):layers.add(url)
                else:
                    for l in get(url).get("layers",[])[:15]:
                        layers.add(url.rstrip("/")+"/"+str(l["id"]))
            except Exception as e:report["errors"].append({"url":url,"error":str(e)})
except Exception as e:report["errors"].append({"source":"GEOMUPA","error":str(e)})
def query(url):
    try:
        m=get(url)
        if m.get("geometryType")!="esriGeometryPolygon":return {"url":url,"status":"not_polygon"},[]
        fields=[f["name"] for f in m.get("fields",[]) if re.search(r"finca|parcela|folio|^id$|objectid|nombre|name|^uso$|^tipo$|area|superficie|catastr|codigo",f["name"],re.I) and not re.search(r"propiet|cedula|persona|domicilio|correo|telefono",f["name"],re.I)]
        p=dict(where="1=1",geometry=BBOX,geometryType="esriGeometryEnvelope",inSR=4326,spatialRel="esriSpatialRelIntersects",outSR=4326)
        n=get(url+"/query",**p,returnCountOnly="true").get("count")
        if not n or n>250:return {"url":url,"name":m.get("name"),"count":n,"status":"empty_or_large"},[]
        rows=get(url+"/query",**p,outFields=",".join(fields) or m.get("objectIdField","OBJECTID"),returnGeometry="true",f="geojson",resultRecordCount=250)
        ff=[{"type":"Feature","geometry":x["geometry"],"properties":{"layer":url,"layer_name":m.get("name"),"attributes":x.get("properties",{}),"status":"candidate_not_validated"}} for x in rows.get("features",[]) if x.get("geometry")]
        return {"url":url,"name":m.get("name"),"count":n,"received":len(ff),"truncated":rows.get("exceededTransferLimit",False)},ff
    except Exception as e:return {"url":url,"error":str(e)},[]
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    for d,ff in pool.map(query,sorted(layers)[:35]):
        report["layers"].append(d);features.extend(ff)
report["features_found"]=len(features)
Path("biomuseo-local-report.json").write_text(json.dumps(report,indent=2,ensure_ascii=False))
Path("biomuseo-local-candidates.geojson").write_text(json.dumps({"type":"FeatureCollection","features":features},ensure_ascii=False))
print("LOCAL_REPORT",json.dumps(report,ensure_ascii=False))
for f in features:
    a=f["properties"]["attributes"]
    if re.search(r"biomuseo|biodiversidad|amador|208998|209003|209008",json.dumps(a,ensure_ascii=False),re.I):print("LOCAL_MATCH",json.dumps(f,separators=(",",":"),ensure_ascii=False))
