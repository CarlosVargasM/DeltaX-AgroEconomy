"""Cálculo de margen bruto agrícola con valor de producción estimado."""

from decimal import Decimal


def calcular_margen_bruto(
    produccion: Decimal,
    precio_unitario: Decimal,
    costos_variables: Decimal,
) -> Decimal:
    """Resta los costos variables totales del valor bruto estimado.

    Las entradas deben corresponder al mismo cultivo, territorio y período.
    El precio debe usar la unidad de la producción y la moneda de los costos.
    """
    for nombre, valor in (
        ("produccion", produccion),
        ("precio_unitario", precio_unitario),
        ("costos_variables", costos_variables),
    ):
        if not isinstance(valor, Decimal):
            raise TypeError(f"{nombre} debe ser Decimal")
        if not valor.is_finite() or valor < 0:
            raise ValueError(f"{nombre} debe ser finito y no negativo")

    return produccion * precio_unitario - costos_variables
