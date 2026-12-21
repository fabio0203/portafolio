# Web de Almanac en el VPS (Dokploy).
# Paso 1: compila la web con Node 22 (Vite 8 pide Node 20.19+ o 22.12+).
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Paso 2: NGINX sirve la carpeta dist por el puerto 80.
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
