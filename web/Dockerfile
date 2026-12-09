# Web de la empresa: se construye con Astro y se sirve con nginx.
# Coolify: "New resource" > repositorio > Build Pack "Dockerfile", Base Directory "/web", puerto 80.
# Variables de build: SITE_URL (https://tudominio) y PUBLIC_FORM_ENDPOINT.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_URL=https://webdewebs.es
ENV SITE_URL=$SITE_URL
# URL del servicio de formularios (Formspree, Getform...). Vacía: se abre el correo del visitante.
ARG PUBLIC_FORM_ENDPOINT=
ENV PUBLIC_FORM_ENDPOINT=$PUBLIC_FORM_ENDPOINT
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK CMD wget -qO- http://localhost/ >/dev/null || exit 1
