import { label, number } from './csv.mjs';

export function analyze(input) {
    const rows = input.map((row, i) => {
        const production = number(row, 'produccion_kg', i);
        const price = number(row, 'precio_kg', i);
        const sales = number(row, 'ventas_registradas', i);
        return [label(row, 'territorio', i), label(row, 'cultivo', i), label(row, 'fecha', i),
            production, price, sales, production * price, label(row, 'fuente', i)];
    });
    return {
        columns: ['Territorio', 'Cultivo', 'Fecha', 'Producción (kg)', 'Precio por kg',
            'Ventas registradas', 'Valor bruto estimado', 'Fuente'],
        rows, summary: rows.length + ' registros con ventas y valoración de producción',
    };
}
