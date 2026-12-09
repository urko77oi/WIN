# Web de Webs: página principal

Diseño de la web pública de Web de Webs (carta de presentación). Un solo archivo, `index.html`, sin dependencias salvo Google Fonts (Archivo e Inter).

Secciones: portada con globo animado y webs de ejemplo, cómo funciona, demo interactiva (escribes el nombre del negocio y ves la web en directo), plantillas destacadas, planes y comparativa, Premium, preguntas frecuentes, llamada final y pie.

Pendiente de confirmar: precios (9, 24 y 59 €/mes son orientativos), condiciones (sin permanencia), dominio, correo y teléfono de contacto.

## Plantillas (carpeta `plantillas/`)

- `basica.html`: carta de presentación de una sola página (servicios, quiénes somos, horario, mapa y contacto).
- `recomendada.html`: más elaborada, con tienda online (filtros, cesta y pago de ejemplo), servicios, ventajas y boletín.
- `premium.html`: el máximo nivel: portada a pantalla completa con relieve, pieza destacada, tienda con buscador, favoritos y vista rápida, reservas por día y hora, compra en pasos, galería y preguntas.
- `datos.js`: textos, productos y dibujos de ejemplo para seis oficios, compartidos por las tres.

Cada plantilla acepta `?tipo=pan|pelu|taller|ropa|rest|foto&color=teja|verde|azul|lila|negro&nombre=...`, y también un mensaje `{wdw:{nombre,tipo,color}}` desde la página principal, que la muestra como esbozo en la sección "Así quedaría tu web" (vista de ordenador o de móvil).

Fotos: `plantillas/fotos/`, de Unsplash con su licencia libre (lista en `plantillas/fotos/CREDITOS.md`).
