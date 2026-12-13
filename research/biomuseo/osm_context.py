import json, urllib.request
from pathlib import Path
from shapely.geometry import Polygon, Point, mapping, shape
from shapely.ops import transform
from pyproj import Transformer
bbox="-79.550,8.927,-79.540,8.937"
url="https://api.openstreetmap.org/api/0.6/map.json?bbox="+bbox
req=urllib.request.Request(url,headers={"User-Agent":"DeltaX territory research (contact: r3actor.cl)"})
with urllib.request.urlopen(req,timeout=60) as r:d=json.load(r)
nodes={x["id"]:(x["lon"],x["lat"]) for x in d["elements"] if x["type"]=="node"}
tr=Transformer.from_crs("EPSG:4326","EPSG:32617",always_xy=True).transform
p=transform(tr,Point(-79.544917,8.932083))
out=[]
for w in d["elements"]:
    tags=w.get("tags",{})
    if w["type"]!="way" or not tags:continue
    ns=w.get("nodes",[])
    if len(ns)<4 or ns[0]!=ns[-1] or not all(n in nodes for n in ns):continue
    if not any(k in tags for k in ("leisure","landuse","natural","tourism","boundary","amenity","building","historic")):continue
    g=Polygon([nodes[n] for n in ns])
    if not g.is_valid:continue
    pg=transform(tr,g)
    if pg.area<500 or pg.distance(p)>700:continue
    props={"osm_id":w["id"],"name":tags.get("name"),"tags":{k:v for k,v in tags.items() if k in ("name","leisure","landuse","natural","tourism","boundary","amenity","building","historic","operator")},"area_ha":round(pg.area/10000,6),"distance_m":round(pg.distance(p),2),"osm_version":w.get("version"),"timestamp":w.get("timestamp")}
    out.append({"type":"Feature","geometry":mapping(g),"properties":props})
out.sort(key=lambda f:f["properties"]["distance_m"])
result={"type":"FeatureCollection","features":out,"metadata":{"source":url,"bbox":bbox,"attribution":"© OpenStreetMap contributors","license":"ODbL","status":"context_only_no_automatic_boundary_selection"}}
Path("biomuseo-osm-context.geojson").write_text(json.dumps(result,ensure_ascii=False))
print("OSM_CONTEXT",json.dumps([f["properties"] for f in out],ensure_ascii=False))
