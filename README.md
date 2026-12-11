# DeltaX-AgroEconomy
Mapa del valor económico agrícola por cultivo y territorio. Registra producción, precios, ventas observadas y valor bruto estimado, con fuente, fecha y cobertura. Cobertura objetivo: El Salvador, Perú, República Dominicana y Panamá

## Aplicación

Ejecuta `python3 -m http.server 8150` en el repositorio y abre `http://localhost:8150`. Selecciona el país e importa un CSV UTF-8 con encabezados `territorio,cultivo,fecha,produccion_kg,precio_kg,ventas_registradas,fuente`. Registra lotes sin duplicados. Moneda local y kg. Conserva fecha y fuente por registro. El procesamiento y la exportación son locales al navegador.

## Indicadores nacionales mediante API

La interfaz consulta series anuales WDI del Banco Mundial para El Salvador, Perú, República Dominicana y Panamá, sin carga de archivos. Conserva años sin datos, unidades, fecha de consulta y procedencia. El valor agregado de agricultura, silvicultura y pesca no es el monto de ventas ni un mapa monetario por productor. No extrapolar a parcelas. Documentación: https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures. Pruebas controladas: `node --test tests/national-series.test.mjs`. Pendiente validar conectividad real y resultados de la API.


## Terminal económica
Estética de terminal financiera inspirada en Bloomberg; se conservan las versiones anteriores y los recursos de marca existentes.
