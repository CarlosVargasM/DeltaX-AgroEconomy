import json, re, urllib.request, urllib.parse, concurrent.futures
from pathlib import Path
BASE="https://sigigntg.anati.gob.pa/arcgisserver/rest/services"
TARGETS={208998,209003,209008}
report={"source":BASE,"targets":sorted(TARGETS),"layers":[],"errors":[]}
features=[]
def get(url, **params):
    params["f"]=params.get("f","json")
    req=urllib.request.Request(url+"?"+urllib.parse.urlencode(params),headers={"User-Agent":"DeltaX cadastral geometry research/1.0"})
    with urllib.request.urlopen(req,timeout=15) as r: d=json.load(r)
    if "error" in d: raise RuntimeError(str(d["error"]))
    return d
services=set()
for suffix in ("","/Hosted"):
    try:
        d=get(BASE+suffix)
        for s in d.get("services",[]):
            if re.search(r"catast|predio|predial|parcela|finca|propietar|lotes|catastr",s["name"],re.I):
                services.add(BASE+"/"+s["name"]+"/"+s["type"])
    except Exception as e: report["errors"].append({"url":BASE+suffix,"error":str(e)})
services.add(BASE+"/Hosted/CAPA_DE_PROPIETARIO__MIGRADA/FeatureServer")
def scan(s):
    out=[]; errors=[]; ff=[]
    try:
        d=get(s)
        for l in d.get("layers",[]):
            url=s+"/"+str(l["id"])
            try:
                m=get(url)
                if m.get("geometryType")!="esriGeometryPolygon":continue
                fields=[f for f in m.get("fields",[]) if re.search(r"finca|num.*predio|predio.*num|folio_real",f["name"]+" "+f.get("alias",""),re.I)]
                for f in fields[:5]:
                    name=f["name"]
                    if not re.fullmatch(r"[A-Za-z0-9_]+",name):continue
                    vals=",".join("'"+str(n)+"'" if f["type"]=="esriFieldTypeString" else str(n) for n in sorted(TARGETS))
                    q=get(url+"/query",where=f"{name} IN ({vals})",outFields=name,returnGeometry="true",outSR=4326,f="geojson",resultRecordCount=30)
                    rows=q.get("features",[])
                    out.append({"layer":url,"field":name,"count":len(rows),"exceededTransferLimit":q.get("exceededTransferLimit",False)})
                    for row in rows:
                        if row.get("geometry"):ff.append({"type":"Feature","geometry":row["geometry"],"properties":{"source":url,"source_field":name,"finca":row.get("properties",{}).get(name),"status":"candidate_verify_current_park"}})
            except Exception as e:errors.append({"url":url,"error":str(e)})
    except Exception as e:errors.append({"url":s,"error":str(e)})
    return out,errors,ff
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
    for rows,errors,ff in ex.map(scan,sorted(services)[:12]):
        report["layers"].extend(rows);report["errors"].extend(errors);features.extend(ff)
report["services"]=sorted(services)
report["features_found"]=len(features)
Path("biomuseo-anati-report.json").write_text(json.dumps(report,indent=2,ensure_ascii=False))
Path("biomuseo-anati-candidates.geojson").write_text(json.dumps({"type":"FeatureCollection","features":features},ensure_ascii=False))
print("ANATI_RESULT",json.dumps(report,ensure_ascii=False))
for f in features:print("ANATI_CANDIDATE",json.dumps(f,separators=(",",":")))
