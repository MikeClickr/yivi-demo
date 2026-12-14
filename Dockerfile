# --- build: website bouwen ---
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

# --- runtime ---
FROM node:22-slim
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
COPY server ./server
COPY scripts ./scripts
# Yivi-server (irmago) downloaden en checksum controleren
RUN mkdir -p bin && bash scripts/install-yivi.sh && chown -R node:node /app
USER node
ENV NODE_ENV=production PORT=10000
EXPOSE 10000
CMD ["sh", "scripts/start-container.sh"]
