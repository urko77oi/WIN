> **Sustituido por `web/`** (Astro). Este prototipo de un solo archivo se mantiene como referencia.

# Web de Webs: página principal

Diseño de la web pública de Web de Webs (carta de presentación). Un solo archivo, `index.html`, sin dependencias salvo Google Fonts (Archivo e Inter).

Secciones: portada con globo animado y webs de ejemplo, cómo funciona, demo interactiva (escribes el nombre del negocio y ves la web en directo), plantillas destacadas, planes y comparativa, Premium, preguntas frecuentes, llamada final y pie.

Pendiente de confirmar: precios (9, 24 y 59 €/mes son orientativos), condiciones (sin permanencia), dominio, correo y teléfono de contacto.

## Plantillas (carpeta `plantillas/`)

- `basica.html`: carta de presentación de una sola página. Portada a pantalla completa con fotos que se funden y acercan, titular que sube palabra a palabra, cinta de servicios en movimiento, carrusel de fotos automático, horario, mapa y contacto.
- `recomendada.html`: tienda online. Avisos que rotan, portada en carrusel de tres diapositivas, categorías con foto, carrusel de lo más vendido, tienda con filtros y cesta, oferta con cuenta atrás hasta medianoche y foto con parallax, servicios y cinta doble de fotos.
- `premium.html`: el máximo nivel. Portada de cine con fotos de fondo, tarjeta 3D que sigue al ratón con su propio carrusel, cifras que cuentan solas, colección en carrusel 3D con reflejo, tienda con buscador, favoritos y vista rápida, servicios que avanzan solos, reservas por día y hora, galería infinita en dos sentidos, compra en pasos, barra de lectura y menú que se esconde al bajar.
- `fx.js`: el movimiento común (apariciones al bajar, titulares palabra a palabra, carruseles, cintas, contadores, relieve 3D y carrusel 3D). Respeta la opción del sistema de reducir movimiento.
- `datos.js`: textos, productos y fotos de ejemplo para seis oficios, compartidos por las tres.

Cada plantilla acepta `?tipo=pan|pelu|taller|ropa|rest|foto&color=teja|verde|azul|lila|negro&nombre=...`, y también un mensaje `{wdw:{nombre,tipo,color}}` desde la página principal, que la muestra como esbozo en la sección "Así quedaría tu web" (vista de ordenador o de móvil).

Fotos: `plantillas/fotos/`, de Unsplash con su licencia libre (lista en `plantillas/fotos/CREDITOS.md`).
