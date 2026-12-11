'use strict';
const C={SLV:['El Salvador','#ffb32c',13.7,-89.2],PER:['Perú','#4ad1dc',-9.2,-75],DOM:['República Dominicana','#be9cff',18.8,-70.4],PAN:['Panamá','#60da99',8.6,-80]};
const M={'NV.AGR.TOTL.ZS':['Participación agroforestal y pesca en PIB','%',1],'NV.AGR.TOTL.CD':['Valor agregado agroforestal y pesca','USD millones',1e6],'NV.AGR.TOTL.KD.ZG':['Crecimiento real anual del sector','%',1],'AG.PRD.CROP.XD':['Índice de producción de cultivos','2014–16 = 100',1],'AG.YLD.CREL.KG':['Rendimiento de cereales','kg/ha',1],'SL.AGR.EMPL.ZS':['Empleo agrícola (estimación OIT)','%',1],'AG.LND.AGRI.ZS':['Superficie agrícola','% territorio',1]};
const ids=Object.keys(C), metrics=Object.keys(M), $=id=>document.getElementById(id), start=2014,end=new Date().getUTCFullYear(), finite=Number.isFinite;
const snapshot={'NV.AGR.TOTL.ZS':{SLV:{2025:4.4},PER:{2024:7.5},DOM:{2025:4.6},PAN:{2025:2.6}}};
let data=structuredClone(snapshot), provenance={},busy=false,map=null,markers={};
const f=v=>finite(v)?v.toLocaleString('es-CL',{maximumFractionDigits:2}):'—';
const v=(m,c,y)=>data[m]?.[c]?.[y]??null;
function years(m,c){return Object.keys(data[m]?.[c]||{}).map(Number).filter(y=>finite(v(m,c,y))).sort((a,b)=>b-a)}
function latest(m,c){const y=years(m,c)[0];return {y,x:y===undefined?null:v(m,c,y)}}
function selected(m,c){const y=$('year').value;return y==='latest'?latest(m,c):{y:Number(y),x:v(m,c,Number(y))}}
const scaled=(m,x)=>finite(x)?x/M[m][2]:null;

function economicSignal(m,c,y){
 const current=v(m,c,y),previous=v(m,c,y-1),pct=finite(current)&&finite(previous)&&previous!==0?100*(current-previous)/Math.abs(previous):null,delta=finite(current)&&finite(previous)?current-previous:null;
 if(!finite(current))return {level:'missing',message:'Sin dato'};
 if(m==='NV.AGR.TOTL.KD.ZG'&&current<0)return {level:current<=-5?'critical':'warning',message:'Contracción real de '+f(Math.abs(current))+' %'};
 if(['AG.PRD.CROP.XD','AG.YLD.CREL.KG'].includes(m)&&finite(pct)&&pct<=-5)return {level:pct<=-10?'critical':'warning',message:'Caída interanual de '+f(Math.abs(pct))+' %'};
 if(['AG.PRD.CROP.XD','AG.YLD.CREL.KG'].includes(m)&&finite(pct)&&pct>=5)return {level:'positive',message:'Aumento interanual de '+f(pct)+' %'};
 if(m==='NV.AGR.TOTL.KD.ZG'&&current>=5)return {level:'positive',message:'Expansión real de '+f(current)+' %'};
 if(finite(pct)&&Math.abs(pct)>=10&&m==='NV.AGR.TOTL.CD')return {level:'watch',message:'Variación nominal de '+f(pct)+' %; revisar precios y tipo de cambio'};
 if(finite(delta)&&M[m][1].startsWith('%')&&Math.abs(delta)>=3)return {level:'watch',message:'Cambio de '+f(delta)+' p.p.; requiere contexto'};
 return {level:'normal',message:finite(delta)?'Sin señal material según umbrales de exploración':'Sin comparación interanual'};
}
const severity={critical:0,warning:1,watch:2,positive:3,normal:4,missing:5};
function focusAnalysis(m,shown){
 const items=shown.map(c=>{const {x,y}=selected(m,c),s=economicSignal(m,c,y),ys=years(m,c).filter(z=>z<=y&&z>=y-4).sort((a,b)=>a-b),xs=ys.map(z=>v(m,c,z));let trend=null;if(xs.length>=3&&ys.at(-1)>ys[0])trend=scaled(m,(xs.at(-1)-xs[0])/(ys.at(-1)-ys[0]));return {c,x,y,s,trend,n:xs.length}});
 items.sort((a,b)=>severity[a.s.level]-severity[b.s.level]);const relevant=items.filter(a=>severity[a.s.level]<=3);
 $('signals').innerHTML=(relevant.length?relevant:items).map(a=>'<div class="signal dx-'+a.s.level+'"><b>'+C[a.c][0]+' · '+(a.y||'—')+'</b><span class="dx-tag">'+({critical:'ALERTA ALTA',warning:'ALERTA',watch:'REVISAR',positive:'SEÑAL POSITIVA',normal:'SIN ALERTA',missing:'SIN DATO'}[a.s.level])+'</span><div>'+a.s.message+'</div><small>'+ (finite(a.trend)?'Cambio medio anual últimos '+a.n+' datos: '+f(a.trend)+' '+(M[m][1].startsWith('%')?'p.p.':M[m][1])+'/año':'Tendencia no calculable')+'</small></div>').join('');
 const ranked=items.filter(a=>finite(a.x)),same=ranked.length>1&&ranked.every(a=>a.y===ranked[0].y);let summary=relevant.length?relevant.length+' señales relevantes · '+C[relevant[0].c][0]+': '+relevant[0].s.message:'Sin señales destacadas para la selección.';
 if(same){ranked.sort((a,b)=>b.x-a.x);let gap=scaled(m,ranked[0].x-ranked.at(-1).x);summary+=' | Brecha entre máximo y mínimo: '+f(gap)+' '+(M[m][1].startsWith('%')?'p.p.':M[m][1])+'.'}else if(shown.length>1)summary+=' | Comparación directa requiere año común.';
 $('focusSummary').textContent=summary;
 for(const [i,k] of metrics.entries())for(const [q,c] of ids.entries()){const td=$('tbody').rows[i]?.cells[q+1];if(!td)continue;let a=selected(k,c),s=economicSignal(k,c,a.y);td.classList.add('dx-'+s.level);td.title=s.message;if(severity[s.level]<=3){let tag=document.createElement('small');tag.className='dx-cell-tag';tag.textContent=({critical:'! ALTA',warning:'! ALERTA',watch:'REVISAR',positive:'↑ AUMENTO'}[s.level]);td.append(tag)}}
}

function render(){
syncDirectControls();
const m=$('metric').value,country=$('country').value,shown=country==='ALL'?ids:[country],unit=M[m][1];$('unit').textContent=unit;
$('tiles').innerHTML=ids.map(c=>{let {x,y}=selected(m,c);return '<button class="tile '+(country===c?'active':'')+'" data-c="'+c+'" style="--c:'+C[c][1]+'">'+C[c][0]+'<strong>'+f(scaled(m,x))+'</strong><small>'+unit+' · '+(finite(x)?y:'Sin dato')+'</small></button>'}).join('');
$('tiles').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('country').value=b.dataset.c;render()});
let points=shown.map(c=>({c,...selected(m,c)})).filter(o=>finite(o.x)).sort((a,b)=>b.x-a.x);
let lo=Math.min(0,...points.map(o=>o.x)),hi=Math.max(0,...points.map(o=>o.x));if(hi===lo)hi=lo+1;
$('yearlabel').textContent=$('year').value==='latest'?'Últimos años publicados':$('year').value;
$('bars').innerHTML=points.map(o=>'<div class="barrow"><div class="barlabel"><span>'+C[o.c][0]+'</span><span>'+f(scaled(m,o.x))+' '+unit+' · '+o.y+'</span></div><div class="track"><div class="fill" style="background:'+C[o.c][1]+';left:'+((Math.min(0,o.x)-lo)/(hi-lo)*100)+'%;width:'+(Math.abs(o.x)/(hi-lo)*100)+'%"></div></div></div>').join('')||'No hay datos disponibles para la selección.';
const all=shown.flatMap(c=>years(m,c).map(y=>({y,x:scaled(m,v(m,c,y)),c})));let minY=Math.min(0,...all.map(p=>p.x)),maxY=Math.max(0,...all.map(p=>p.x));if(maxY===minY)maxY=minY+1;const X=y=>65+(y-start)/(end-start)*655,Y=x=>230-(x-minY)/(maxY-minY)*208;
let svg='';for(let i=0;i<=4;i++){let t=minY+(maxY-minY)*i/4,yy=Y(t);svg+='<line x1="65" y1="'+yy+'" x2="720" y2="'+yy+'" stroke="#293745"/><text x="60" y="'+(yy+4)+'" text-anchor="end">'+f(t)+'</text>'}
for(let y=start;y<=end;y+=2)svg+='<text x="'+X(y)+'" y="250" text-anchor="middle">'+y+'</text>';
for(const c of shown){let prev=null;for(let y=start;y<=end;y++){let x=scaled(m,v(m,c,y));if(!finite(x)){prev=null;continue}if(prev)svg+='<line x1="'+X(prev.y)+'" y1="'+Y(prev.x)+'" x2="'+X(y)+'" y2="'+Y(x)+'" stroke="'+C[c][1]+'" stroke-width="2.5"/>';svg+='<circle cx="'+X(y)+'" cy="'+Y(x)+'" r="3.5" fill="'+C[c][1]+'"><title>'+C[c][0]+' '+y+': '+f(x)+' '+unit+'</title></circle>';prev={y,x}}}
for(const c of shown)for(const y of years(m,c)){const sig=economicSignal(m,c,y);if(severity[sig.level]>2)continue;let x=scaled(m,v(m,c,y));svg+='<circle cx="'+X(y)+'" cy="'+Y(x)+'" r="7" fill="none" stroke="'+(sig.level==='watch'?'#ffb649':'#ff716b')+'" stroke-width="2"><title>'+C[c][0]+' '+y+': '+sig.message+'</title></circle>';} $('chart').innerHTML=svg;$('legend').innerHTML=shown.map(c=>'<span style="color:'+C[c][1]+'">● '+C[c][0]+'</span>').join('');$('historyNote').textContent=all.length?'No se interpolan años ausentes; pasa el cursor sobre los puntos.':'Serie histórica no disponible.';
$('signals').innerHTML=shown.map(c=>{let {x,y}=selected(m,c),old=v(m,c,y-1),delta=finite(x)&&finite(old)?scaled(m,x-old):null;return '<div class="signal"><b>'+C[c][0]+'</b> · '+(finite(x)?f(scaled(m,x))+' '+unit+' ('+y+')':'Sin dato')+'<small>'+(finite(delta)?'Cambio frente al año anterior: '+(delta>0?'+':'')+f(delta)+(unit==='%'?' puntos porcentuales':' '+unit):'Cambio interanual no calculable')+'</small></div>'}).join('');
$('thead').innerHTML='<tr><th>Indicador</th>'+ids.map(c=>'<th>'+C[c][0]+'</th>').join('')+'</tr>';$('tbody').innerHTML=metrics.map(k=>'<tr><td><button data-m="'+k+'">'+M[k][0]+'</button><small>'+M[k][1]+'</small></td>'+ids.map(c=>{let {x,y}=selected(k,c);return '<td>'+f(scaled(k,x))+'<small>'+(finite(x)?y:'Sin dato')+'</small></td>'}).join('')+'</tr>').join('');$('tbody').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('metric').value=b.dataset.m;render()});
focusAnalysis(m,shown);
if(map){for(const c of ids){let {x,y}=selected(m,c);markers[c].setTooltipContent(C[c][0]+' · '+f(scaled(m,x))+' '+unit+(finite(x)?' ('+y+')':''));markers[c].setStyle({fillOpacity:country==='ALL'||country===c?.85:.2})}}
$('source').textContent=metrics.map(k=>M[k][0]+': '+(provenance[k]|| (k===metrics[0]?'Respaldo WDI publicado, redondeado a 1 decimal; consulta 11/12/2026.':'Pendiente de consulta API'))).join(' | ');
}
function initMap(){if(!window.L){$('map').hidden=true;$('mapfallback').textContent='Mapa no disponible; coordenadas de referencia: '+ids.map(c=>C[c][0]+' '+C[c][2]+', '+C[c][3]).join(' | ');return}map=L.map('map').fitBounds(ids.map(c=>C[c].slice(2)),{padding:[35,35]});L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:18}).addTo(map);for(const c of ids){markers[c]=L.circleMarker(C[c].slice(2),{radius:9,color:C[c][1],fillColor:C[c][1],fillOpacity:.85}).addTo(map).bindTooltip(C[c][0]).on('click',()=>{$('country').value=c;render()})}}
async function load(m){let url='https://api.worldbank.org/v2/country/'+ids.join(';')+'/indicator/'+m+'?format=json&source=2&date='+start+':'+end+'&per_page=1000';try{let response=await fetch(url,{signal:AbortSignal.timeout(18000)});if(!response.ok)throw Error('HTTP '+response.status);let j=await response.json();if(!Array.isArray(j[1])||Number(j[0]?.pages)!==1)throw Error('Respuesta inválida');let result={};for(let r of j[1]){let c=r.countryiso3code,y=Number(r.date);if(ids.includes(c)&&r.indicator?.id===m&&Number.isInteger(y)&&y>=start&&y<=end&&finite(r.value)){(result[c]??={})[y]=r.value}}if(!Object.keys(result).length)throw Error('Sin observaciones');data[m]=result;provenance[m]='API WDI · actualización '+(j[0].lastupdated||'no informada');try{localStorage.setItem('dx-agro-'+m,JSON.stringify({data:result,source:provenance[m]}))}catch{}return true}catch(e){provenance[m]=(provenance[m]|| (m===metrics[0]?'Respaldo WDI 11/12/2026':'Sin datos'))+' · API no disponible';return false}}
async function refresh(){if(busy)return;busy=true;$('refresh').disabled=true;$('status').textContent='';let n=0;await Promise.all(metrics.map(async m=>{if(await load(m))n++;render()}));$('status').textContent=n===metrics.length?'':'Hay datos no actualizados; revisar fuentes.';$('refresh').disabled=false;busy=false}
for(let m of metrics){let o=document.createElement('option');o.value=m;o.textContent=M[m][0];$('metric').append(o);try{let cache=JSON.parse(localStorage.getItem('dx-agro-'+m));if(cache?.data){data[m]=cache.data;provenance[m]='Copia local · '+cache.source}}catch{}}
$('year').innerHTML='<option value="latest">Último publicado por país</option>'+Array.from({length:end-start+1},(_,i)=>'<option>'+ (end-i)+'</option>').join('');
for(let id of ['country','metric','year'])$(id).onchange=render;$('refresh').onclick=refresh;$('csv').onclick=()=>{let rows=[['pais','indicador','anio','valor','unidad','fuente']];for(let m of metrics)for(let c of ids)for(let y of years(m,c))rows.push([c,m,y,scaled(m,v(m,c,y)),M[m][1],provenance[m]||'WDI respaldo 2026-12-11']);let csv=rows.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='DeltaX-AgroEconomy.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};

const shortLabels={'NV.AGR.TOTL.ZS':'Participación PIB','NV.AGR.TOTL.CD':'Valor agregado','NV.AGR.TOTL.KD.ZG':'Crecimiento real','AG.PRD.CROP.XD':'Producción','AG.YLD.CREL.KG':'Rendimiento','SL.AGR.EMPL.ZS':'Empleo','AG.LND.AGRI.ZS':'Superficie'};
function createDirectControls(){
 const groups=[['country','countryControls',[['ALL','REGIONAL'],...ids.map(c=>[c,C[c][0]])]],['metric','metricControls',metrics.map(m=>[m,shortLabels[m]])],['year','yearControls',[['latest','ÚLTIMO'],...Array.from({length:end-start+1},(_,i)=>[String(start+i),String(start+i)])]]];
 for(const [id,target,items] of groups){$(target).replaceChildren(...items.map(([value,label])=>{const button=document.createElement('button');button.type='button';button.textContent=label;button.dataset.value=value;button.title=id==='metric'?M[value][0]:id==='year'&&value==='latest'?'Último año disponible de cada país':label;button.setAttribute('aria-pressed','false');button.onclick=()=>{$(id).value=value;render()};return button}));}
}
function syncDirectControls(){for(const [id,target] of [['country','countryControls'],['metric','metricControls'],['year','yearControls']])for(const button of $(target).children){const active=button.dataset.value===$(id).value;button.classList.toggle('chosen',active);button.setAttribute('aria-pressed',String(active));}}

createDirectControls();
try{initMap()}catch(e){$('mapfallback').textContent='Mapa no disponible: '+e.message}render();refresh();