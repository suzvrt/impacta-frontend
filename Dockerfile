FROM node:23-alpine AS builder

WORKDIR /app

# Accept build argument for backend host
ARG VITE_BACKEND_HOST=localhost

# Set as environment variable for Vite
ENV VITE_BACKEND_HOST=$VITE_BACKEND_HOST

# Copy main React app files
COPY package*.json ./
RUN npm install
COPY . .

# Build React app
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy React app to main nginx location
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy updated nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Add proper permissions
RUN chmod -R 755 /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"] 