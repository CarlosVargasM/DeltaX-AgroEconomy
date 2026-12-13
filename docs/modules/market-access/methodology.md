# MarketAccess — referencias institucionales

- [WFP Market Analysis Guidelines](https://www.wfp.org/publications/market-analysis-guidelines): vigilancia de mercados y colección de precios.
- [WFP Market Functionality Index](https://www.wfp.org/publications/market-functionality-index-mfi): nueve dimensiones, referencia pendiente de implementación; no se calcula MFI desde precios solamente.
- [WFP Food Price Forecasting and Alert for Price Spikes](https://vamresources.manuals.wfp.org/docs/food-price-forecasting-and-alert-for-price-spikes): metodología ALPS pendiente de reproducir y validar; el cambio mensual mostrado no equivale a ALPS.
- [HDX WFP Food Prices](https://data.humdata.org/visualization/wfp-food-price/): fuente pública, metadatos y licencias por recurso; disponibilidad y CORS pueden variar.

Motor existente HDX: conserva producto/unidad/moneda/tipo/calificación de precio, identifica mercados por ID y divisiones, calcula mediana por mes; compara contra mes calendario inmediatamente anterior, nunca contra un mes no consecutivo. Coordenadas solo del CSV y no se dibujan si faltan o son contradictorias. Variaciones descriptivas, no pronóstico ni recomendación de compra. Se mantienen las ofertas y compradores en field.html; falta vincular ofertas y logística reales autorizadas. No implica aval del PMA.
