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

from shapely.ops import unary_union
from shapely.geometry import shape
byid={f["properties"]["osm_id"]:f for f in out}
for id in (687411132,74450873,548767574,915910493):
    if id not in byid:raise RuntimeError("Missing expected way "+str(id))
    print("OSM_TARGET",json.dumps(byid[id],separators=(",",":"),ensure_ascii=False))
core=unary_union([shape(byid[id]["geometry"]) for id in (687411132,74450873)])
exp=shape(byid[548767574]["geometry"])
convention=shape(byid[915910493]["geometry"])
u=unary_union([core,exp])
pg=transform(tr,u)
report={"type":"Feature","id":"PA-BIOMUSEO-01-expanded-study-candidate","geometry":mapping(u),"properties":{"status":"provisional_unverified_park_association","ready_for_mrv":False,"source_ways":[687411132,74450873,548767574],"area_ha":pg.area/10000,"geometry_type":u.geom_type,"valid":u.is_valid,"gap_m":transform(tr,core).distance(transform(tr,exp)),"candidate_distance_to_convention_m":transform(tr,exp).distance(transform(tr,convention)),"candidate_centroid":[exp.centroid.x,exp.centroid.y],"inventory_area_ha":10.7,"difference_pct":100*(pg.area/10000-10.7)/10.7,"attribution":"© OpenStreetMap contributors","license":"ODbL"}}
print("EXPANSION_CANDIDATE",json.dumps(report,separators=(",",":"),ensure_ascii=False))
