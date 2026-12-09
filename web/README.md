# Web de la empresa (Astro + GrapesJS + Coolify)

Nuestra propia web: página principal, las plantillas de los tres planes, una página por plan,
el panel de control de la Boutique y el editor visual. Sustituye al prototipo de un solo archivo
de `webdewebs/`.

## Arrancar en tu ordenador

```bash
cd web
npm install
npm run dev        # http://localhost:4321
npm run build      # genera la web estática en dist/
```

Necesita Node 22.12 o más nuevo.

## Qué hay

| Ruta | Qué es |
|---|---|
| `/` | Página principal: globo animado, demo en directo, comparativa del mismo negocio con los tres planes, planes, sección Boutique con la decoración por fechas, preguntas |
| `/planes/basica`, `/planes/recomendada`, `/planes/boutique` | Una página por plan con su plantilla en directo y la comparativa |
| `/crear` | Asistente «Crear mi web» en 5 pasos (negocio, datos, colores, plan, enviar) con la web al lado cambiando en directo. En castellano, català e inglés |
| `/en-persona` | La parte física: pedir que vayamos al negocio a hacer fotos y dejar la web hecha |
| `/plantillas/basica.html` · `recomendada.html` · `boutique.html` | Las plantillas. Aceptan `?tipo=...&color=teja\|verde\|azul\|lila\|negro&nombre=...&tag=&tel=&dir=&mail=`. 24 tipos: los 6 de `datos.js` y 18 de `negocios-extra.js` |
| `/panel` | Panel de control de la Boutique (demo con datos de ejemplo) |
| `/editor` | Editor visual con GrapesJS: arrastrar bloques, cambiar textos y fotos, ver en móvil, guardar y descargar. Con `?plan=&tipo=&nombre=` arranca con la web de ese negocio |
| `/legal/*` | Aviso legal, privacidad, cookies y condiciones de contratación (borrador; faltan los datos fiscales de `empresa` en `marca.ts`) |
| `/404` | Página de error (nginx la usa con `error_page`) |

Todo lo que es de la empresa (nombre, dominio, correo, teléfono, precios, qué incluye cada plan
y la tabla comparativa) está en **`src/config/marca.ts`**. Se cambia ahí y se actualiza toda la web.

## Los tres planes

- **Básica**: carta de presentación con movimiento (portada animada, carrusel, mapa, WhatsApp).
- **Recomendada**: tienda online con el mismo nivel visual que la Boutique: escaparate 3D con reflejo,
  cifras que cuentan solas, tarjetas con relieve 3D y brillo, botones magnéticos, barra de lectura,
  luz que sigue al ratón, oferta con cuenta atrás y parallax.
- **Boutique**: lo que la diferencia no es el aspecto sino el cuidado:
  - **Decoración por fechas** (`public/plantillas/temporadas.js`): Navidad, Reyes, rebajas, San Valentín,
    Sant Jordi, Día de la Madre, verano, Halloween y Black Friday. Cambia el color de la marca, pone una
    guirnalda, una lluvia suave (copos, rosas, corazones…) y un aviso con la oferta. Se elige sola por
    la fecha (hora de España); se puede forzar con `?temporada=santjordi` o apagar desde el panel.
  - **Atención personalizada**: persona de contacto con nombre y WhatsApp (en el panel).
  - **SEO y estadísticas de Google**: en el panel, con datos de ejemplo. Para la versión real:
    Google Analytics 4 (visitas, llamadas, WhatsApp), Search Console (búsquedas y posición) y
    Google Business Profile (nota y reseñas; la API solo da 5 reseñas por negocio).
  - **Panel de control** (`/panel`): resumen, Google y SEO, fechas señaladas, editar mi web y persona de contacto.

## SEO de nuestra propia web

Título y descripción por página, URL canónica, Open Graph, datos estructurados (`ProfessionalService`
con los tres planes), `sitemap-index.xml` y `robots.txt` automáticos. El panel y el editor no se indexan.
Define `SITE_URL` con el dominio definitivo.

## Publicar con Coolify

Coolify no se instala en este repositorio: se instala una vez en un servidor (VPS) y desde ahí se
publican nuestra web y, más adelante, las de los clientes.

1. Contrata un VPS (2 GB de RAM basta para empezar; p. ej. Hetzner o similar) con Ubuntu.
2. Instala Coolify con el script oficial (ver https://coolify.io/docs).
3. En Coolify: *New Resource* → este repositorio de GitHub → *Build Pack: Dockerfile*,
   *Base Directory*: `/web`, puerto `80`.
4. Variable de entorno (build): `SITE_URL=https://<nuestro-dominio>`.
5. Añade el dominio en Coolify y apunta su DNS (registro A) a la IP del VPS. Coolify pone el candado (HTTPS) solo.
6. Activa *Auto Deploy*: cada cambio que se fusione en la rama principal se publica solo.

El `Dockerfile` construye con Node y sirve con nginx (`nginx.conf`: compresión, caché y cabeceras de seguridad).

## Nombre y dominio (pendiente)

- `webdewebs.com` ya está en uso (una web hecha con Base44 llamada "Impacto Kinetico").
- **"La web de webs"** (`lawebdewebs.com`) es una agencia española que hace exactamente esto: webs
  baratas en 48–72 h. Usar "Web de Webs" puede confundir y dar problemas de marca.
- `webdewebs.es`, `webdewebs.cat` no tienen web activa, pero hay que confirmar en un registrador si están libres.
- Antes de registrar nada, buscar el nombre elegido en la OEPM (marcas) y en Google.

## Formularios

El asistente y «En persona» envían los datos con `public/js/enviar.js`. Pon en Coolify la variable
`PUBLIC_FORM_ENDPOINT` con la URL de un servicio de formularios (Formspree, Getform o el tuyo) que acepte
JSON por POST. Sin ella, se abre el correo del visitante con todo rellenado hacia `marca.correo`.

## Idiomas

`public/js/idioma.js` traduce el asistente, «En persona» y la 404 a català e inglés (elige solo según el
navegador, o con el selector). Para traducir otra página, carga el script y añade la frase al diccionario.
Las webs de ejemplo de las plantillas siguen en castellano.

## Privacidad

Las fuentes (Archivo e Inter, licencia OFL) se sirven desde `public/fonts`: la web no pide nada a Google
y no usa cookies, solo almacenamiento local para lo que el visitante elige (ver `/legal/cookies`).

## Vista previa en Claude

`scripts/relativize.py` convierte el `dist/` en rutas relativas para verlo fuera de un servidor.
`scripts/og.html` es la imagen para redes (`public/og.jpg`): se saca con una captura de 1200×630.

## Pendiente

- Confirmar nombre, dominio, correo y teléfono (`src/config/marca.ts`).
- Rellenar los datos fiscales (`empresa` en `marca.ts`) y que un asesor revise los textos legales.
- Dar de alta el servicio de formularios y poner `PUBLIC_FORM_ENDPOINT`.
- Traducir la portada y las plantillas de ejemplo a català e inglés.
- Fuentes propias también en las plantillas y en el editor (hoy piden Google Fonts).
- Conectar el panel a Google (Analytics, Search Console, Business Profile) y el editor a un guardado en servidor.
- Las fotos de las plantillas son de Unsplash (ver `public/plantillas/fotos/CREDITOS.md`).
