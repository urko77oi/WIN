# Web de la empresa: se construye con Astro y se sirve con nginx.
# Coolify: "New resource" > repositorio > Build Pack "Dockerfile", Base Directory "/web", puerto 80.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG SITE_URL=https://webdewebs.es
ENV SITE_URL=$SITE_URL
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK CMD wget -qO- http://localhost/ >/dev/null || exit 1
