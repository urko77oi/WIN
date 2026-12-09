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
| `/plantillas/basica.html` · `recomendada.html` · `boutique.html` | Las plantillas. Aceptan `?tipo=pan\|pelu\|taller\|ropa\|rest\|foto&color=teja\|verde\|azul\|lila\|negro&nombre=...` |
| `/panel` | Panel de control de la Boutique (demo con datos de ejemplo) |
| `/editor` | Editor visual con GrapesJS: arrastrar bloques, cambiar textos y fotos, ver en móvil, guardar y descargar |
| `/legal/*` | Aviso legal, privacidad y cookies (pendientes de redactar) |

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

## Pendiente

- Confirmar nombre, dominio, correo, teléfono y precios (`src/config/marca.ts`).
- Textos legales con los datos fiscales.
- Conectar el panel a Google (Analytics, Search Console, Business Profile) y el editor a un guardado en servidor.
- Las fotos de las plantillas son de Unsplash (ver `public/plantillas/fotos/CREDITOS.md`).
