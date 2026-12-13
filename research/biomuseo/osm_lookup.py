import json, urllib.request
from pathlib import Path
from shapely.geometry import Polygon, Point, mapping
from shapely.ops import unary_union, transform
from pyproj import Transformer
ids={687411132:"garden",74450873:"museum"}
features=[]
tr=Transformer.from_crs("EPSG:4326","EPSG:32617",always_xy=True).transform
for id,kind in ids.items():
    url=f"https://api.openstreetmap.org/api/0.6/way/{id}/full.json"
    req=urllib.request.Request(url,headers={"User-Agent":"DeltaX territory research (contact: r3actor.cl)"})
    with urllib.request.urlopen(req,timeout=45) as r:data=json.load(r)
    nodes={x["id"]:(x["lon"],x["lat"]) for x in data["elements"] if x["type"]=="node"}
    w=next(x for x in data["elements"] if x["type"]=="way" and x["id"]==id)
    ring=[nodes[n] for n in w["nodes"]]
    assert ring[0]==ring[-1],"Not a closed way"
    p=Polygon(ring)
    assert p.is_valid and p.area>0
    features.append({"type":"Feature","id":str(id),"geometry":mapping(p),"properties":{"kind":kind,"source":url,"osm_id":id,"osm_version":w.get("version"),"osm_timestamp":w.get("timestamp"),"tags":w.get("tags",{}),"area_ha":transform(tr,p).area/10000,"license":"ODbL","attribution":"© OpenStreetMap contributors"}})
    print("OSM_FEATURE",json.dumps(features[-1],ensure_ascii=False,separators=(",",":")))
from shapely.geometry import shape
g=unary_union([shape(f["geometry"]) for f in features])
report={"type":"Feature","id":"PA-BIOMUSEO-01-osm-candidate","geometry":mapping(g),"properties":{"site_id":"PA-BIOMUSEO-01","area_ha":transform(tr,g).area/10000,"geometry_type":g.geom_type,"valid":g.is_valid,"covers_reference_point":g.covers(Point(-79.544917,8.932083)),"source_ways":list(ids),"gap_m":transform(tr,shape(features[0]["geometry"])).distance(transform(tr,shape(features[1]["geometry"]))),"attribution":"© OpenStreetMap contributors","license":"https://www.openstreetmap.org/copyright","status":"candidate_not_verified_full_expansion","ready_for_mrv":False}}
Path("biomuseo-osm-features.geojson").write_text(json.dumps({"type":"FeatureCollection","features":features},ensure_ascii=False))
Path("biomuseo-osm-union.geojson").write_text(json.dumps(report,ensure_ascii=False))
print("OSM_UNION",json.dumps(report,ensure_ascii=False,separators=(",",":")))
