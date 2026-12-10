
# Stage 1: Build the application and generate Prisma Client
FROM node:22-alpine AS build

WORKDIR /app

RUN apk add --no-cache openssl

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
RUN npx prisma generate

COPY src ./src

# Remove development dependencies
RUN npm prune --omit=dev


# Stage 2: Production runtime
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

RUN apk add --no-cache openssl

# Copy production dependencies and generated Prisma Client
COPY --from=build --chown=node:node /app/node_modules ./node_modules

# Copy backend source code
COPY --from=build --chown=node:node /app/src ./src
COPY --chown=node:node package.json ./

# Run as a non-root user
USER node

EXPOSE 5000

# API health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:5000/api/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "src/server.js"]
