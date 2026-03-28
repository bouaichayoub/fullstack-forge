# ── Stage 1: Build Angular ───────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Cache node_modules (only re-installs if package.json changes)
COPY package*.json ./
RUN npm ci --silent

# Build production bundle
COPY . .
RUN npm run build:prod

# ── Stage 2: Serve with Nginx ────────────────────
FROM nginx:alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Add our custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built Angular app
COPY --from=builder /app/dist/fullstack-forge-frontend/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
