# --- Etapa 1: build ---
FROM node:22-slim AS build
WORKDIR /app

# Instala dependencias con la lockfile para builds reproducibles.
COPY package*.json ./
RUN npm ci

# Copia el resto del código y genera la build SSR (dist/server + dist/client).
COPY . .
RUN npm run build

# --- Etapa 2: runtime ---
FROM node:22-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production

# Solo dependencias de producción para una imagen más ligera.
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copia la salida de la build de la etapa anterior.
COPY --from=build /app/dist ./dist

# El adaptador Node standalone lee HOST y PORT del entorno.
# Cloud Run inyecta PORT (por defecto 8080); escuchamos en 0.0.0.0.
ENV HOST=0.0.0.0
ENV PORT=8080
EXPOSE 8080

CMD ["node", "./dist/server/entry.mjs"]
