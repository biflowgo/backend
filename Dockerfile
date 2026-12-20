FROM node:24-alpine AS base
RUN npm install -g pnpm@11.10.0
WORKDIR /app
RUN chown node:node /app
USER node
COPY --chown=node:node package.json pnpm-lock.yaml pnpm-workspace.yaml ./

FROM base AS deps
RUN pnpm install --frozen-lockfile

# Local: hot reload, with src/ mounted as a volume
FROM deps AS development
COPY --chown=node:node . .
EXPOSE 3000
CMD ["pnpm", "run", "start:dev"]

FROM deps AS build
COPY --chown=node:node . .
RUN pnpm run build

FROM base AS prod-deps
RUN pnpm install --prod --frozen-lockfile

FROM node:24-alpine AS production
ENV NODE_ENV=production
WORKDIR /app
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=15s --start-interval=2s \
  CMD wget -q -O /dev/null "http://127.0.0.1:${PORT:-3000}/" || exit 1
CMD ["node", "dist/main"]
