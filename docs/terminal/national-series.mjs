// World Bank WDI national series: no parcel-level inference.
export const indicators=[["NV.AGR.TOTL.CD","Valor agregado de agricultura, silvicultura y pesca","USD corrientes"],["NV.AGR.TOTL.ZS","Valor agregado sectorial como proporción del PIB","%"],["NV.AGR.TOTL.KD.ZG","Crecimiento real anual del valor agregado sectorial","%"],["AG.PRD.CROP.XD","Producción de cultivos","2014–16 = 100"],["AG.YLD.CREL.KG","Rendimiento de cereales","kg/ha"],["SL.AGR.EMPL.ZS","Empleo agrícola","%"],["AG.LND.AGRI.ZS","Superficie agrícola","%"]];
export const countries={'El Salvador':'SLV','República Dominicana':'DOM','Perú':'PER','Panamá':'PAN'};
export function queryUrl(country,indicator,start,end,page=1){
 const iso=countries[country];
 if(!iso||!indicators.some(x=>x[0]===indicator))throw Error('País o indicador no admitido');
 if(!Number.isInteger(start)||!Number.isInteger(end)||start<1960||end>new Date().getUTCFullYear()||start>end)throw Error('Intervalo anual inválido');
 if(!Number.isInteger(page)||page<1||page>20)throw Error('Página inválida');
 return 'https://api.worldbank.org/v2/country/'+iso+'/indicator/'+indicator+'?format=json&source=2&date='+start+':'+end+'&per_page=100&page='+page;
}
export async function fetchSeries({country,indicator,start,end},fetcher=fetch){
 const config=indicators.find(x=>x[0]===indicator),values=new Map(),queries=[];
 let page=1,totalPages=1,updated=null;
 do{
  const url=queryUrl(country,indicator,start,end,page);queries.push(url);
  const response=await fetcher(url,{signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw Error('Banco Mundial HTTP '+response.status);
  const payload=await response.json(),meta=payload?.[0],rows=payload?.[1];
  if(!meta||!Array.isArray(rows)||Number(meta.page)!==page||!Number.isInteger(Number(meta.pages))||Number(meta.pages)<1||Number(meta.pages)>20)throw Error('Respuesta incompleta o inválida');
  if(page>1&&totalPages!==Number(meta.pages))throw Error('Cambió la paginación; repetir');
  totalPages=Number(meta.pages);updated=meta.lastupdated??updated;
  for(const row of rows){
   const year=Number(row.date),v=row.value;
   if(row.countryiso3code!==countries[country]||row.indicator?.id!==indicator||!Number.isInteger(year)||year<start||year>end)throw Error('Registro inesperado');
   if(v!==null&&(typeof v!=='number'||!Number.isFinite(v)))throw Error('Valor inválido');
   if(values.has(year)&&values.get(year)!==v)throw Error('Conflicto de valores');
   values.set(year,v);
  }page++;
 }while(page<=totalPages);
 return {country,indicator,label:config[1],unit:config[2],source:'Banco Mundial WDI',updated,retrievedAt:new Date().toISOString(),queries,rows:Array.from({length:end-start+1},(_,i)=>({year:start+i,value:values.get(start+i)??null}))};
}

export async function fetchRegional({indicator,start,end},fetcher=fetch){
 const codes=Object.values(countries);for(const country of Object.keys(countries))queryUrl(country,indicator,start,end);
 const url='https://api.worldbank.org/v2/country/'+codes.join(';')+'/indicator/'+indicator+'?format=json&source=2&date='+start+':'+end+'&per_page=1000';
 const response=await fetcher(url,{signal:AbortSignal.timeout(25000)});
 if(!response.ok)throw Error('Banco Mundial HTTP '+response.status);
 const payload=await response.json(),meta=payload?.[0],rows=payload?.[1];
 if(!meta||!Array.isArray(rows)||Number(meta.pages)!==1)throw Error('Respuesta incompleta');
 const values=Object.fromEntries(codes.map(c=>[c,{}])),seen=new Map();
 for(const row of rows){const c=row.countryiso3code,y=Number(row.date),v=row.value,k=c+':'+y;
 if(!codes.includes(c)||row.indicator?.id!==indicator||!Number.isInteger(y)||y<start||y>end||(v!==null&&!Number.isFinite(v)))throw Error('Registro inesperado');
 if(seen.has(k)&&seen.get(k)!==v)throw Error('Conflicto de valores');seen.set(k,v);if(v!==null)values[c][y]=v;
 }if(!Object.values(values).some(x=>Object.keys(x).length))throw Error('Sin observaciones');
 return {values,updated:meta.lastupdated??null,retrievedAt:new Date().toISOString(),url,source:'Banco Mundial WDI'};
}
export function comparisonYear(series,codes){return [...new Set(codes.flatMap(c=>Object.keys(series?.[c]||{}).map(Number)))].sort((a,b)=>b-a).find(y=>codes.every(c=>Number.isFinite(series?.[c]?.[y])))??null;}
