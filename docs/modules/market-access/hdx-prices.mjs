// Public HDX CKAN discovery, not a guarantee of price coverage.
export const countries={'El Salvador':'el-salvador','República Dominicana':'dominican-republic','Perú':'peru','Panamá':'panama'};
export function queryUrl(country){
 if(!Object.hasOwn(countries,country))throw Error('País inválido');
 const u=new URL('https://data.humdata.org/api/3/action/package_show');
 u.searchParams.set('id','wfp-food-prices-for-'+countries[country]);return u.href;
}
export async function fetchResources(country,fetcher=fetch){
 const query=queryUrl(country),r=await fetcher(query,{signal:AbortSignal.timeout(20000)});
 if(!r.ok)throw Error('HDX HTTP '+r.status+'; cobertura nacional no confirmada');
 const d=await r.json();
 if(d.success!==true||!Array.isArray(d.result?.resources)||d.result.name!=='wfp-food-prices-for-'+countries[country])throw Error('Metadatos HDX no reconocidos');
 const resources=d.result.resources.filter(x=>String(x.format).toUpperCase()==='CSV').map(x=>{
 const u=new URL(x.url);if(u.protocol!=='https:'||u.username||u.password)throw Error('URL de recurso no admitida');
 return {id:x.id,name:x.name??'',url:u.href,modified:x.last_modified??x.metadata_modified??null};
 });
 return {country,source:'WFP / HDX',dataset:d.result.title,license:d.result.license_title??null,query,retrieved_at:new Date().toISOString(),resources};
}
export function priceRows(records,countryIso){
 const rows=[],seen=new Set();
 for(const r of records){
 if(r.countryiso3!==countryIso)continue;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(r.date??'')||!r.market||!r.commodity||!r.unit||!r.currency||!r.pricetype||!r.priceflag||!r.price?.trim())continue;
 const price=Number(r.price);if(!Number.isFinite(price)||price<0)continue;
 const k=JSON.stringify([r.market_id||r.market,r.admin1,r.admin2,r.commodity,r.unit,r.currency,r.pricetype,r.priceflag,r.date]);
 if(seen.has(k))throw Error('Registro de precio duplicado: '+r.market+' '+r.date);
 seen.add(k);const coordinate=(value,limit)=>value!=null&&String(value).trim()!==''&&Number.isFinite(Number(value))&&Math.abs(Number(value))<=limit?Number(value):null;const lat=coordinate(r.latitude,90),lon=coordinate(r.longitude,180);rows.push({date:r.date,market:r.market,marketId:JSON.stringify([r.market_id||r.market,r.admin1??'',r.admin2??'']),admin1:r.admin1??'',admin2:r.admin2??'',lat,lon,commodity:r.commodity,unit:r.unit,currency:r.currency,priceType:r.pricetype,priceFlag:r.priceflag,price});
 }
 return rows;
}

export function previousMonth(month){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))return null;const [y,m]=month.split('-').map(Number);return m===1?(y-1)+'-12':y+'-'+String(m-1).padStart(2,'0')}
export function monthlyChange(current,prior){return Number.isFinite(current)&&Number.isFinite(prior)&&prior>0?100*(current/prior-1):null}
export function comparableKey(r){return JSON.stringify([r.commodity,r.unit,r.currency,r.priceType,r.priceFlag])}
export function median(values){const a=values.filter(Number.isFinite).sort((a,b)=>a-b);return a.length?(a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2:null}
