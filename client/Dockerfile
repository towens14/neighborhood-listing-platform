# Stage 1: Build static bundle
FROM node:20-alpine AS builder
WORKDIR /app/client

COPY client/package*.json ./
RUN npm ci

COPY client/ ./
COPY shared/ ../shared/
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runner
COPY --from=builder /app/client/dist /usr/share/nginx/html

COPY client/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]