# DeltaX — principio estratégico y sistema de diseño

**Bloomberg mueve Wall Street. DeltaX aspira a mover el mundo.**

DeltaX busca transformar datos de agricultura, clima, recursos naturales, economía y bienestar humano en conocimiento y decisiones. No es una imitación estética ni una colección de tableros. Las 21 aplicaciones forman un ecosistema de inteligencia: observar → comprender → anticipar → priorizar → actuar → medir resultados.

## Reglas comunes
- Una pantalla de trabajo con paneles sincronizados; expansión voluntaria, comandos directos, navegación por teclado y búsqueda para catálogos extensos.
- Encabezado compacto con logo aprobado; sin contadores técnicos rutinarios ni texto redundante.
- Foco por excepción: rojo para deterioro material o umbral de acción; ámbar para revisión; verde para mejora demostrada; gris para normalidad o ausencia identificada. Ninguna alerta sin evidencia, fecha, regla, gravedad, confianza y acción posible.
- Mapas temáticos en panal a escala de la información disponible; selección de territorio y período, zoom, leyenda, cobertura y procedencia. Nunca fingir detalle local si la fuente es nacional. En Leaf y otros módulos, la evidencia visual tiene primacía cuando corresponde.
- Gráficos y tablas que expliquen el cambio: comparaciones homogéneas, tendencias, anomalías, incertidumbre cuando esté calculada, magnitud, contexto. No interpolar huecos ni inventar probabilidades.
- Separar datos observados, modelados, pronósticos, escenarios y ausencia; almacenar unidades, fuente, versión, fecha, resolución, método y calidad.
- Contexto común: territorio_id, versión de geometría, período, indicador, unidad, fuente, calidad, nivel de acceso. Alertas enlazan a evidencia y acción; registrar cierre y resultado. No sumar poblaciones superpuestas ni exponer datos sensibles.
- Países iniciales: El Salvador, Perú, República Dominicana y Panamá; arquitectura extensible. Los módulos de sala, fotografía o parcela no requieren un mapa nacional decorativo.
- Conservar versiones existentes. Validación: prueba de motor, prueba de fuente real, prueba de interacción en navegador, publicación y verificación. No declarar listo solo por publicar HTML.

## Diseños específicos
### 01 — DeltaX-CO2
**Decisión:** Decidir cuándo ventilar y verificar si la medida reduce la concentración.

**Indicadores:** Concentración ppm · Tendencia 15 min · Exceso acumulado · Lectura válida

- **Sensor en tiempo real:** ppm y límites configurados; detección de picos y respuesta a ventilación.
- **Panal de sala:** zonas con sensores; sin interpolar una sola lectura.
- **Exposición acumulada:** minutos sobre umbral por intervalo.
- **Episodios y medidas:** inicio, duración, máxima, acción y recuperación.
- **Calidad del sensor:** estado, calibración, pérdida de señal y latencia.

**Señales:** Exceso sostenido sobre umbral contextual, sensor desconectado, recuperación tras ventilación.

**Fuentes previstas:** Sensor NDIR; metadatos de sala y ventilación; norma aplicable.

**Límite:** No confundir concentración ambiental con emisiones o créditos.

### 02 — DeltaX-AgroEconomy
**Decisión:** Detectar territorios y cultivos donde cambian los ingresos, productividad y márgenes.

**Indicadores:** Valor producido · Margen bruto · Rendimiento · Cambio real

- **Mercados y valor:** producción, valor y precios; base 100 y variación real.
- **Panal económico:** valor o margen por territorio según resolución de fuente.
- **Descomposición de margen:** precio × volumen menos costos variables; separar moneda y período.
- **Comparativo y señales:** rankings, cambios interanuales y brecha de productividad.
- **Relación rendimiento-precio:** dispersión por cultivo con observaciones comparables.

**Señales:** Contracción real, caída de rendimiento, margen negativo o mejora material; umbrales ajustables.

**Fuentes previstas:** WDI/FAOSTAT; registros de producción, precios y costos; unidades y monedas.

**Límite:** Indicadores nacionales no equivalen a márgenes de cooperativas.

### 03 — DeltaX-Climate
**Decisión:** Comprender cambios históricos y exposición climática antes de planificar.

**Indicadores:** Lluvia acumulada · Anomalía térmica · Meses secos · Cobertura

- **Clima histórico:** serie mensual con referencia y banda de variabilidad.
- **Panal de anomalías:** celdas observadas con resolución y fecha.
- **Estacionalidad:** mes × año; lluvia, temperatura y anomalía.
- **Distribución climática:** percentiles mensuales y extremos históricos.
- **Eventos relevantes:** magnitud, período, localidad, referencia y cobertura.

**Señales:** Anomalías persistentes; extremos frente a referencia documentada.

**Fuentes previstas:** NASA POWER, estaciones, modelos comparables; climatología y resolución.

**Límite:** Distinguir observación, reanálisis y modelo.

### 04 — DeltaX-Forecast
**Decisión:** Elegir decisiones de siembra, cosecha, riego y comercialización bajo incertidumbre.

**Indicadores:** Producción P50 · Rendimiento P10–P90 · Ingreso esperado · Ventana de acción

- **Pronóstico productivo:** horizonte de cosecha y cuantiles P10/P50/P90 calibrados.
- **Panal predictivo:** riesgo o rendimiento proyectado por parcela y horizonte.
- **Escenarios de producción:** seco, central y húmedo; costos e ingresos bajo supuestos.
- **Calendario de decisiones:** siembra, riego y cosecha; ventana y acción sugerida.
- **Comparación de modelos:** error, habilidad, actualización y supuestos.

**Señales:** Probabilidad de incumplir umbral productivo, ventana adversa, incertidumbre elevada.

**Fuentes previstas:** Pronósticos meteorológicos, historial de cosechas, fenología, precios y modelos de cultivo.

**Límite:** No emitir probabilidades sin calibración y validación retrospectiva.

### 05 — DeltaX-FoodSecurity
**Decisión:** Priorizar comunidades con deterioro de acceso, disponibilidad y nutrición.

**Indicadores:** Acceso · Disponibilidad · Asequibilidad · Nutrición

- **Evolución de inseguridad:** prevalencias comparables, con intervalo de confianza si existe.
- **Panal de vulnerabilidad:** unidad territorial real; supresión de celdas pequeñas.
- **Balance de alimentos:** producción + entradas − salidas − pérdidas frente a necesidad.
- **Asequibilidad y acceso:** costo de canasta frente a presupuesto; hogares ponderados si procede.
- **Prioridad territorial:** señal, población expuesta, cobertura, fuente y acción.

**Señales:** Deterioro material de acceso o disponibilidad; evitar clasificación IPC no autorizada.

**Fuentes previstas:** FAO/FIES, WFP/HDX, encuestas y balances autorizados.

**Límite:** No exponer microdatos ni confundir FIES con asequibilidad.

### 06 — DeltaX-Risk
**Decisión:** Priorizar mitigación según amenaza, exposición y vulnerabilidad.

**Indicadores:** Amenaza · Exposición · Pérdida esperada · Confianza

- **Matriz de riesgo:** probabilidad × impacto según metodología documentada.
- **Panal multiamenaza:** amenazas por unidad, activos expuestos y vulnerabilidad.
- **Escenarios de pérdidas:** distribución de pérdidas solo si existe modelo calibrado.
- **Contribución al riesgo:** descomponer amenazas, exposición y sensibilidad.
- **Registro de decisiones:** riesgo, responsable, tratamiento, fecha y riesgo residual.

**Señales:** Riesgo que supera tolerancia; pérdida de control; incertidumbre insuficiente.

**Fuentes previstas:** Clima, población, cultivos, amenazas, infraestructura y evaluación de campo.

**Límite:** No convertir indicadores estructurales en probabilidad automática.

### 07 — DeltaX-Insurance
**Decisión:** Evaluar pérdidas y brechas de protección sin sustituir la póliza.

**Indicadores:** Pérdida física · Pérdida económica · Pago estimado · Brecha sin cubrir

- **Curva de indemnización:** merma frente a pérdida, deducible, límite y pago.
- **Panal de daños:** geometría verificada y evidencia vinculada.
- **Descomposición de cobertura:** pérdida, deducible, límites y saldo no cubierto.
- **Escenarios de cobertura:** sensibilidad a merma y términos contractuales.
- **Expediente y trazabilidad:** parcela, póliza, evidencia y estado pericial.

**Señales:** Daño verificado, brecha de cobertura o evidencia insuficiente.

**Fuentes previstas:** Rendimientos, precios, términos de póliza, evidencias de campo/MRV.

**Límite:** Simulación no vinculante; privacidad contractual.

### 08 — DeltaX-MarketAccess
**Decisión:** Identificar mercados, precios netos y oportunidades de venta.

**Indicadores:** Precio comparable · Variación mensual · Margen de entrega · Mercados

- **Precios comparables:** series por producto, unidad, moneda, mercado y tipo de precio.
- **Panal comercial:** ubicación de mercados o zonas con datos; sin ubicaciones inventadas.
- **Dispersión de precios:** rango y percentiles entre mercados comparables.
- **Precio neto:** oferta menos costos logísticos para mismo volumen.
- **Oportunidades:** comprador, demanda, volumen, precio neto y evidencia.

**Señales:** Brecha de precio neto positiva, caída material o ruptura de abastecimiento.

**Fuentes previstas:** WFP/HDX, precios oficiales, ofertas y costos de transporte autorizados.

**Límite:** Precio publicado no es oferta garantizada; no mezclar unidades.

### 09 — DeltaX-WFP
**Decisión:** Priorizar intervención y medir resultados en productores, hogares y comunidades.

**Indicadores:** Hogares en riesgo · Necesidad priorizada · Cobertura · Resultados

- **Evolución de vulnerabilidad:** indicadores de acceso, clima y producción; línea base.
- **Panal de intervención:** cobertura y necesidades a escala segura.
- **Brechas de atención:** necesidad frente a cobertura de intervención.
- **Ruta de impacto:** alerta, acción, seguimiento, resultado.
- **Cartera territorial:** prioridad, evidencia, intervención, responsable, costo y resultado.

**Señales:** Necesidad alta sin cobertura o deterioro; seguimiento de acciones.

**Fuentes previstas:** FoodSecurity, EarlyWarning, Risk, Field, Financial Passport y registros autorizados.

**Límite:** No sumar hogares duplicados; no implica aval del PMA.

### 10 — DeltaX-EarlyWarning
**Decisión:** Actuar antes de que una amenaza se materialice.

**Indicadores:** Alertas activas · Ventana disponible · Población expuesta · Acciones pendientes

- **Horizonte de amenazas:** fecha probable, anticipación, vigencia y confianza.
- **Panal de alerta:** zonas afectadas con regla y resolución.
- **Severidad y exposición:** magnitud × exposición; prioridades justificadas.
- **Evolución y umbral:** observaciones, pronósticos y línea de activación.
- **Cola de acción:** alerta, fuente, responsable, medida, plazo y cierre.

**Señales:** Umbral de acción superado, agravamiento o datos críticos ausentes.

**Fuentes previstas:** Forecast, Climate, Risk y observaciones verificadas; protocolos locales.

**Límite:** Alertas exploratorias no son avisos oficiales.

### 11 — DeltaX-Soil
**Decisión:** Elegir prácticas de manejo según limitaciones y degradación.

**Indicadores:** Humedad · Carbono orgánico · Erosión · Capacidad productiva

- **Perfil del suelo:** profundidad, textura, carbono y humedad; unidades e incertidumbre.
- **Panal edáfico:** celdas por resolución original y profundidad seleccionada.
- **Restricciones productivas:** limitantes respecto a cultivo y suelo.
- **Cambios de humedad:** historial observado o modelado y umbral agronómico.
- **Plan de manejo:** limitación, evidencia, medida y seguimiento.

**Señales:** Déficit o exceso de humedad, erosión, degradación o muestreo insuficiente.

**Fuentes previstas:** SoilGrids, cartografía, muestras de laboratorio y humedad remota.

**Límite:** Un modelo de suelo no sustituye muestreo de parcela.

### 12 — DeltaX-Water
**Decisión:** Planificar riego y recursos ante déficit y estrés hídrico.

**Indicadores:** Balance hídrico · Necesidad de riego · Estrés · Disponibilidad

- **Balance y demanda:** precipitación, ET₀, demanda y disponibilidad en unidades compatibles.
- **Panal hídrico:** cuencas, celdas o pozos con ubicación verificada.
- **Presupuesto de agua:** entradas, extracciones, pérdidas y almacenamiento.
- **Riesgo estacional:** mes × territorio; disponibilidad frente a demanda.
- **Fuentes y decisiones:** pozo, lluvia, confiabilidad, prioridad, medida.

**Señales:** Déficit persistente, demanda no cubierta o extracción por encima de autorización.

**Fuentes previstas:** AQUASTAT, lluvia, inventarios de pozos, caudal y datos de riego.

**Límite:** Lluvia−ET₀ no equivale a balance completo del suelo o acuífero.

### 13 — DeltaX-TerritorialImpact
**Decisión:** Medir cómo se distribuye el valor agrícola y quién se beneficia.

**Indicadores:** Valor distribuido · Productores · Hogares únicos · Cobertura

- **Distribución de valor:** ingresos, costos y distribución documentada sin doble conteo.
- **Panal de influencia:** alcance geográfico con población y cobertura verificadas.
- **Distribución de beneficios:** participación por grupos; agregación segura.
- **Evolución de impacto:** línea base y seguimiento de indicadores.
- **Beneficiarios y resultados:** unidad, resultado, método, cobertura y evidencia.

**Señales:** Concentración de beneficios, hogares sin cobertura, cambio material o doble conteo.

**Fuentes previstas:** AgroEconomy, Field, WFP, registros comunitarios y metodología de atribución.

**Límite:** Distinguir contribución, atribución y resultados estimados.

### 14 — DeltaX-Biodiversity
**Decisión:** Priorizar conservación y detectar deterioro de hábitats.

**Indicadores:** Riqueza observada · Hábitat · Conectividad · Esfuerzo de muestreo

- **Hábitats y especies:** observaciones por período, esfuerzo y cobertura.
- **Panal ecológico:** hábitat, corredores, riqueza observada con incertidumbre.
- **Composición:** grupos taxonómicos y estatus documentado.
- **Cambio ecológico:** hábitat × período; no inferir ausencia de falta de registros.
- **Acciones de conservación:** especie/hábitat, amenaza, evidencia y prioridad.

**Señales:** Pérdida de hábitat, ruptura de corredor, especie amenazada documentada.

**Fuentes previstas:** GBIF, cartografía ecológica, inventarios, MRV y observación de campo.

**Límite:** Proteger coordenadas de especies sensibles.

### 15 — DeltaX-Leaf
**Decisión:** Identificar candidatos vegetales y decidir si se requiere verificación experta.

**Indicadores:** Candidato principal · Confianza calibrada · Calidad de foto · Estado de revisión

- **Inspección visual:** foto original, segmentación y rasgos de hoja.
- **Comparación de referencias:** ejemplares candidatos y diferencias morfológicas.
- **Ranking de candidatos:** similitud o probabilidad calibrada, no intercambiables.
- **Rasgos diagnósticos:** borde, forma, nervaduras y evidencia.
- **Distribución geográfica:** registros autorizados y rango de referencia si existe.

**Señales:** Imagen deficiente, candidatos ambiguos, fuera de distribución o identificación sensible.

**Fuentes previstas:** Fotos de campo, herbarios, modelos de visión con licencia y evaluación.

**Límite:** No inferir toxicidad o comestibilidad de una predicción.

### 16 — DeltaX-Field
**Decisión:** Capturar evidencias confiables incluso sin conexión y resolver inconsistencias.

**Indicadores:** Visitas · Evidencias completas · Pendientes de sincronía · Validaciones

- **Mapa de visitas:** ubicación consentida y estado de verificación.
- **Expediente de campo:** foto, fecha, coordenada, cultivo y observación.
- **Flujo de trabajo:** captura, validación, sincronización y revisión.
- **Calidad de captura:** campos completos, evidencia faltante y errores.
- **Bandeja de casos:** registro, responsable, estado, acción y conflicto.

**Señales:** Coordenada inválida, evidencia incompleta, conflicto de sincronización.

**Fuentes previstas:** Captura local PWA, GPS, fotografías, formularios autorizados.

**Límite:** Privacidad y control de acceso; sincronización explícita.

### 17 — DeltaX-GeoVerify
**Decisión:** Determinar si una evidencia corresponde a la ubicación y fecha declaradas.

**Indicadores:** Evidencia válida · Distancia al polígono · Fecha verificable · Conflictos

- **Inspección cartográfica:** parcela, punto, zona de incertidumbre y límites.
- **Evidencia y metadatos:** original y metadatos con procedencia.
- **Pruebas de consistencia:** geometría, distancia, hora, integridad y metadatos.
- **Historial de revisión:** recepción, verificación, corrección y decisión.
- **Registro de excepciones:** criterio, resultado, soporte y resolución.

**Señales:** Punto fuera de parcela, metadatos incompatibles, evidencia alterada o ausente.

**Fuentes previstas:** GeoJSON oficial, EXIF, registros y hashes autorizados.

**Límite:** Metadatos por sí solos no garantizan autenticidad.

### 18 — DeltaX-LiDAR
**Decisión:** Entender relieve y escorrentía para decisiones de terreno.

**Indicadores:** Elevación · Pendiente · Resolución · Cobertura

- **Modelo 3D:** nube de puntos o DEM con órbita, escala y fuente.
- **Panal de pendiente:** resolución del modelo; pendiente y drenaje.
- **Perfil de elevación:** transecto interactivo, distancia y altitud.
- **Distribución de pendientes:** superficie por rango y unidades.
- **Calidad y uso:** resolución, fecha, vacíos y restricciones.

**Señales:** Pendiente crítica según uso, vacíos, cambio significativo o baja precisión.

**Fuentes previstas:** LiDAR autorizado, DEM públicos y metadatos.

**Límite:** DEM no equivale a levantamiento LiDAR; no inventar puntos.

### 19 — DeltaX-MRV
**Decisión:** Demostrar cambios ambientales con evidencia reproducible.

**Indicadores:** Biomasa · Stock de carbono · Cambio de CO₂e · Incertidumbre

- **Histórico ambiental:** observaciones mensuales, cobertura, biomasa y carbono con incertidumbre.
- **Panal de medición:** celdas válidas de parcela y máscara de exclusión.
- **Balance de carbono:** stock inicial, cambio medido, exclusiones y stock final.
- **Distribución de calidad:** píxeles válidos, nubes, agua, caminos y otras máscaras.
- **Auditoría de mediciones:** escena, fecha, método, área válida y confianza.

**Señales:** Datos insuficientes, exclusiones > umbral, cambio anómalo o discrepancia entre fuentes.

**Fuentes previstas:** Sentinel, GEDI, GEE, registro parcelario y metodología documentada.

**Límite:** Stock, flujo y créditos son distintos; no certifica créditos.

### 20 — DeltaX-EarthEngine
**Decisión:** Adquirir y procesar observaciones reproducibles con control de calidad.

**Indicadores:** Escenas elegibles · Área válida · Cobertura · Ejecuciones

- **Mapa de adquisición:** huellas de escenas, polígonos y máscara por fecha.
- **Comparación espectral:** bandas, composición e índices con escala.
- **Pipeline reproducible:** consulta, máscara, alineación, cálculo, exportación.
- **Calidad de escenas:** nubes, agua, sombra y cobertura válida.
- **Bitácora de procesamiento:** identificador, versión, parámetros, error y artefacto.

**Señales:** Fallo de proceso, cobertura insuficiente, máscara no válida o versión discordante.

**Fuentes previstas:** Google Earth Engine, catálogos y credenciales protegidas.

**Límite:** No presentar catálogo como medición procesada.

### 21 — DeltaX-Satellite
**Decisión:** Seleccionar escenas útiles y anticipar próximas oportunidades de observación.

**Indicadores:** Próximo sobrevuelo · Escenas útiles · Cobertura · Nubosidad

- **Globo de observación:** órbitas, huellas y trayectoria; hora y modelo de propagación.
- **Panal de cobertura:** intersección real con parcela y escena.
- **Calendario de adquisición:** sobrevuelos previstos, escenas publicadas y disponibilidad.
- **Comparación de escenas:** área cubierta, nubes y utilidad según criterio.
- **Catálogo y trazabilidad:** satélite, producto, fecha, resolución, enlace y estado.

**Señales:** Cobertura baja, exceso de nubes, retraso de publicación o falta de observación.

**Fuentes previstas:** Catálogos STAC, efemérides autorizadas, Sentinel y geometrías.

**Límite:** Sobrevuelo previsto no garantiza imagen adquirida ni útil.

## Estado
Diseños funcionales de interfaz y requisitos analíticos; no son evidencia de implementación ni de conectividad. Los umbrales específicos deben calibrarse y documentarse antes de activar decisiones operativas.

## Estándar territorial transversal (12-12-2026)

Ámbito obligatorio: El Salvador, Perú, República Dominicana y Panamá. Navegación común DeltaX: País → Región → Municipio → Distrito → Cantón → Comunidad → Parcela. Cantón es etiqueta funcional de la unidad local; no significa equivalencia legal, de superficie o población. Mostrar nombre/tipo oficial, código, padre y versión de límites; omitir niveles inexistentes. La fuente y escala de cada indicador deben permanecer visibles. Morazán, El Salvador, es ejemplo de navegación hacia municipios, distritos y cantones; no copiar cifras nacionales al territorio. Los 21 módulos comparten el contrato de datos y selección territorial. Consultar [territorial-standard.json](territorial-standard.json) para correspondencias y fuentes oficiales. Estándar documentado; implementación y verificación por módulo pendientes.
