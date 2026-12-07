# DeltaX-AgroEconomy
Mapa del valor económico agrícola por cultivo y territorio. Registra producción, precios, ventas observadas y valor bruto estimado, con fuente, fecha y cobertura. Piloto inicial en El Salvador

## Aplicación

Ejecuta `python3 -m http.server 8150` en el repositorio y abre `http://localhost:8150`. Selecciona el país e importa un CSV UTF-8 con encabezados `territorio,cultivo,fecha,produccion_kg,precio_kg,ventas_registradas,fuente`. Registra lotes sin duplicados. Moneda local y kg. Conserva fecha y fuente por registro. El procesamiento y la exportación son locales al navegador.
