
# Stage 1: Build React frontend
FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


# Stage 2: Serve frontend using Nginx
FROM nginxinc/nginx-unprivileged:alpine AS production

# Replace default Nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy production frontend files
COPY --from=build /app/dist /usr/share/nginx/html

# Nginx runs as a non-root user on port 8080
EXPOSE 8080

# Check frontend health
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/health || exit 1
