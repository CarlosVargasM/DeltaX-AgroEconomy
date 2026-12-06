import { demoScales, periods, summarize, demoMetadata } from './engine.mjs';

const messages = {
  es: {
    demo: 'Datos sintéticos · USD', title: 'Margen agrícola', intro: 'Explora ingresos estimados, costos variables y margen por escala y período del escenario de demostración.',
    scale: 'Escala', area: 'Área', period: 'Período', kind: 'Tipo de dato', trend: 'Margen por período', family: 'Economía familiar', detail: 'Detalle por cultivo',
    export: 'Exportar CSV', empty: 'Sin datos para esta selección.', phase: 'Horizonte', crop: 'Cultivo', revenueCents: 'Ingresos estimados', costCents: 'Costos variables', marginCents: 'Margen bruto',
    region: 'Región', municipality: 'Municipio', producer: 'Productor', all: 'Todos', real: 'Real', estimated: 'Estimado', projected: 'Proyectado', historical: 'Histórico', current: 'Actual', demoOption: 'Demostración',
    hiddenFamily: 'Resumen familiar disponible para grupos de demostración con cobertura suficiente.', noFamily: 'Sin indicadores familiares para esta selección.', noImpact: 'Este saldo agrícola agregado no mide ingreso total del hogar ni efectos causales.',
    source: 'Fuente: escenario sintético DeltaX', date: 'Fecha de referencia', method: 'Método: producción × precio − costos variables', confidence: 'Confianza empírica: no disponible', unavailable: 'Sin fuente para la selección.',
  },
  en: {
    demo: 'Synthetic data · USD', title: 'Agricultural margin', intro: 'Explore estimated revenue, variable costs and gross margin by scale and period in the demo scenario.',
    scale: 'Scale', area: 'Area', period: 'Period', kind: 'Data type', trend: 'Margin by period', family: 'Household economics', detail: 'Crop breakdown',
    export: 'Export CSV', empty: 'No data for this selection.', phase: 'Time horizon', crop: 'Crop', revenueCents: 'Estimated revenue', costCents: 'Variable costs', marginCents: 'Gross margin',
    region: 'Region', municipality: 'Municipality', producer: 'Producer', all: 'All', real: 'Actual', estimated: 'Estimated', projected: 'Projected', historical: 'Historical', current: 'Current', demoOption: 'Demo',
    hiddenFamily: 'Household summary is available for demo groups with enough coverage.', noFamily: 'No household indicators for this selection.', noImpact: 'This aggregate farm margin does not measure total household income or causal effects.',
    source: 'Source: DeltaX synthetic scenario', date: 'Reference date', method: 'Method: production × price − variable costs', confidence: 'Empirical confidence: unavailable', unavailable: 'No source for this selection.',
  },
};
const byId = (id) => document.getElementById(id);
const fields = ['revenueCents', 'costCents', 'marginCents'];
const crops = { es: { maize: 'Maíz', beans: 'Frijol' }, en: { maize: 'Maize', beans: 'Beans' } };
let language = 'es';
let visibleRows = [];

function options(id, entries, selected) {
  byId(id).replaceChildren(...entries.map(([value, label]) => new Option(label, value)));
  if (entries.some(([value]) => value === selected)) byId(id).value = selected;
}

function render() {
  const t = messages[language];
  const money = (cents) => new Intl.NumberFormat(language === 'es' ? 'es-SV' : 'en-US', {
    style: 'currency', currency: 'USD',
  }).format(cents / 100);
  const filters = Object.fromEntries(['scale', 'area', 'period', 'kind'].map((key) => [key, byId(key).value]));
  document.documentElement.lang = language;
  byId('language').textContent = language === 'es' ? 'English' : 'Español';
  byId('language').lang = language === 'es' ? 'en' : 'es';
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = t[el.dataset.text];
  options('scale', Object.keys(demoScales).map((value) => [value, t[value]]), filters.scale);
  const scale = byId('scale').value;
  options('area', [['all', t.all], ...demoScales[scale].map((value) => [
    value, language === 'en' ? value.replace('municipio', 'municipality').replace('productor', 'producer').replace('piloto', 'pilot') : value,
  ])], filters.area);
  options('period', [['all', t.all], ...periods.map((value) => [value, value])], filters.period);
  options('kind', [['demo', t.demoOption], ...['real', 'estimated', 'projected'].map((value) => [value, t[value]])], filters.kind);
  const { rows, totals, family } = summarize({
    scale, area: byId('area').value, period: byId('period').value, kind: byId('kind').value,
  });
  visibleRows = rows;
  byId('empty').hidden = rows.length > 0;
  byId('export').disabled = rows.length === 0;
  byId('totals').innerHTML = fields.map((field) => `<div class="card">${t[field]}<strong>${rows.length ? money(totals[field]) : '—'}</strong></div>`).join('');
  byId('rows').replaceChildren(...rows.map((row) => {
    const tr = document.createElement('tr');
    const crop = crops[language][row.crop] ?? row.crop;
    for (const value of [row.period, t[row.phase], crop, ...fields.map((field) => money(row[field]))]) {
      tr.insertCell().textContent = value;
    }
    return tr;
  }));
  const trend = new Map();
  for (const row of rows) trend.set(row.period, (trend.get(row.period) ?? 0) + row.marginCents);
  const max = Math.max(1, ...Array.from(trend.values(), Math.abs));
  byId('chart').innerHTML = [...trend].map(([period, cents]) => {
    const width = 50 * Math.abs(cents) / max;
    const left = cents < 0 ? 50 - width : 50;
    return `<div class="bar-row"><span>${period}</span><div class="track" aria-hidden="true"><div class="bar ${cents < 0 ? 'loss' : ''}" style="left:${left}%;width:${width}%"></div></div><strong>${money(cents)}</strong></div>`;
  }).join('') || t.empty;
  byId('family').textContent = family
    ? language === 'es'
      ? `${family.households} hogares demo. Margen agrícola agregado de la selección: ${money(family.marginCents)}. Disponibilidad familiar modelada (50 % de cada margen positivo): ${money(family.availableCents)}. ${t.noImpact}`
      : `${family.households} demo households. Aggregate farm margin for the selection: ${money(family.marginCents)}. Modeled household availability (50% of each positive margin): ${money(family.availableCents)}. ${t.noImpact}`
    : rows.length ? t.hiddenFamily : t.noFamily;
  byId('metadata').textContent = rows.length
    ? [t.source, `${t.date} ${demoMetadata.date}`, t.method, t.confidence].join(' · ')
    : t.unavailable;
}

byId('language').addEventListener('click', () => { language = language === 'es' ? 'en' : 'es'; render(); });
for (const id of ['scale', 'area', 'period', 'kind']) byId(id).addEventListener('change', render);
byId('export').addEventListener('click', () => {
  const header = ['data_type', 'reference_date', 'currency', 'period', 'phase', 'crop', 'revenue_cents', 'cost_cents', 'margin_cents'];
  const lines = visibleRows.map((row) => ['demo', demoMetadata.date, 'USD', row.period, row.phase, row.crop, ...fields.map((field) => row[field])]);
  const csv = [header, ...lines].map((line) => line.map((value) => '"' + String(value).replaceAll('"', '""') + '"').join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'deltax-demo.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
render();
