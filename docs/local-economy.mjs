import {parseCsv} from './terminal/csv.mjs';
export const metrics=['valor_suelo','credito_agropecuario','valor_produccion','inventario_ganadero','explotaciones'];
export const countries={SLV:'El Salvador',PER:'Perú',DOM:'República Dominicana',PAN:'Panamá'};
export function normalize(text,meta){
 if(!Object.hasOwn(countries,meta.country)||!metrics.includes(meta.metric)||!/^https:\/\//.test(meta.source)||!meta.institution?.trim()||!meta.unit?.trim()||!meta.definition?.trim()||!meta.level?.trim())throw Error('Metadatos de fuente incompletos');
 const map=meta.columns,required=['territory','period','value'];
 if(required.some(k=>!map[k])||new Set(required.map(k=>map[k])).size!==3)throw Error('Identifique columnas distintas');
 const records=parseCsv(text,[...new Set(Object.values(map).filter(Boolean))]);const rows=[],seen=new Set();
 for(const r of records){
 const territory=r[map.territory],period=r[map.period],id=map.code?r[map.code]:null,dimension=map.dimension?r[map.dimension]:null,raw=r[map.value];
 if(!territory||!period)throw Error('Falta territorio o período');
 const key=JSON.stringify([id||territory,period,dimension]);if(seen.has(key))throw Error('Clave duplicada: '+key+'; seleccione una dimensión adicional o depure la fuente');seen.add(key);
 const value=raw===''||raw==='NA'||raw==='..'?null:/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)?Number(raw):NaN;
 if(value!==null&&!Number.isFinite(value))throw Error('Formato numérico no reconocido: '+raw);
 rows.push({territory,period,id,dimension,value});
 }
 return {metadata:{...meta,provenance:'declared_source_not_independently_verified',loadedAt:new Date().toISOString()},rows};
}
export function filterRows(report,{territory='',period='',dimension=''}={}){return report.rows.filter(r=>(!territory||r.territory.toLocaleLowerCase('es').includes(territory.toLocaleLowerCase('es'))||r.id===territory)&&(!period||r.period===period)&&(!dimension||r.dimension===dimension))}
