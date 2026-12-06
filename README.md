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
