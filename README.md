# DeltaX-AgroEconomy
Mapa del valor económico agrícola por cultivo y territorio. Registra producción, precios, ventas observadas y valor bruto estimado, con fuente, fecha y cobertura. Piloto inicial en El Salvador

## Margen bruto estimado

Para un cultivo, territorio y período, el valor bruto estimado es la
producción multiplicada por el precio unitario. El margen bruto estimado
es ese valor menos los costos variables totales. El cálculo usa el valor
de toda la producción al precio indicado, independientemente del volumen
de ventas observado. Un resultado negativo indica que los costos variables
superan el valor estimado de la producción.

Ejemplo sintético de maíz para un territorio y período del piloto en
El Salvador, con producción en kg, precio en USD/kg y costos en USD.

```python
from decimal import Decimal
from margen_bruto import calcular_margen_bruto

margen = calcular_margen_bruto(Decimal("1250"), Decimal("0.37"), Decimal("320.25"))
print(margen)  # 142.25 USD
```

Ejecuta las pruebas con `python3 -m unittest -v`. Solo se requiere Python 3
y su biblioteca estándar.

## Panel de demostración

Desde la raíz del repositorio ejecuta `python3 -m http.server 3000 --bind 127.0.0.1 --directory docs` y abre `http://127.0.0.1:3000/`. El panel usa HTML, CSS y módulos ECMAScript. Se puede servir como sitio estático y el motor JavaScript corre en el navegador. La función Python de la etapa 1 se mantiene independiente. No hay dependencias de ejecución externas. CI usa Python 3.12 y Node.js 22.

- El motor suma ingresos estimados, costos variables y márgenes en centavos enteros de USD. El producto usa cantidades enteras de kg y precios en centavos por kg. El rango de los fixtures y sus sumas está dentro de los enteros seguros de [ECMAScript 2024](https://tc39.es/ecma262/2024/multipage/numbers-and-dates.html#sec-number.max_safe_integer).
- Los datos demo son sintéticos. 2025, 2026 y 2027 representan historia, actual y proyección dentro del escenario; las tres fechas conservan procedencia demo. Al seleccionar real, estimado o proyectado como procedencia se indica que no hay datos. La fecha de referencia del escenario es el 6 de diciembre de 2026 y no tiene confianza empírica.
- El escenario permite filtrar región, municipio y productor ficticios. Por supuesto del demo, existe un hogar por productor y se asigna a cada hogar el 50 % de cada margen positivo, redondeado hacia abajo al centavo. El panel muestra el agregado a partir de tres hogares y lo omite en escala productor. Esta regla de presentación no proporciona control de acceso. Antes de cargar registros sensibles se necesita autorización de servidor, revisión de riesgo de reidentificación y reglas de exportación. El CSV actual exporta únicamente filas económicas sintéticas.
- El cálculo agrícola sigue el método de la [FAO, *Economics for farm management extension*, pág. 30](https://www.fao.org/4/i3228e/i3228e.pdf#page=30). El [MAG de El Salvador](https://www.mag.gob.sv/servicios/estadisticas-agropecuarias/) publica estadísticas agrícolas y levantamientos mensuales de precios mayoristas. Sus series no se incorporan al demo. Para usarlas se debe verificar la licencia de reutilización, compatibilidad geográfica y temporal, y el canal de venta. La consulta metodológica no incorpora tablas, datos ni código de las fuentes externas.
- La vista es web adaptable. No hay cartografía porque el escenario carece de geometrías autorizadas. No incluye datos reales del piloto, registro de hogares, autenticación, modo sin conexión ni instalación como PWA.

Valida el incremento con `python3 -m unittest -v`, `node --test test_engine.mjs` y `node --check docs/panel.mjs`.
