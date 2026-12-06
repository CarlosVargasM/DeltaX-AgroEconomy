import unittest
from decimal import Decimal

from margen_bruto import calcular_margen_bruto


class MargenBrutoTest(unittest.TestCase):
    def test_maiz_sintetico_con_precio_decimal(self):
        self.assertEqual(
            calcular_margen_bruto(Decimal("1250"), Decimal("0.37"), Decimal("320.25")),
            Decimal("142.25"),
        )

    def test_conserva_la_perdida_cuando_no_hay_produccion(self):
        self.assertEqual(
            calcular_margen_bruto(Decimal("0"), Decimal("0.37"), Decimal("20")),
            Decimal("-20"),
        )

    def test_punto_de_equilibrio(self):
        self.assertEqual(
            calcular_margen_bruto(Decimal("10"), Decimal("0.25"), Decimal("2.50")),
            Decimal("0"),
        )

    def test_rechaza_valores_negativos_y_no_finitos_en_cada_entrada(self):
        for posicion in range(3):
            for valor in (Decimal("-1"), Decimal("NaN"), Decimal("Infinity")):
                with self.subTest(posicion=posicion, valor=valor):
                    entradas = [Decimal("1")] * 3
                    entradas[posicion] = valor
                    with self.assertRaises(ValueError):
                        calcular_margen_bruto(*entradas)

    def test_rechaza_precios_de_punto_flotante(self):
        with self.assertRaises(TypeError):
            calcular_margen_bruto(Decimal("10"), 0.25, Decimal("1"))
