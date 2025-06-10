FROM node:23-alpine AS builder

WORKDIR /app

# Accept build argument for backend host
ARG VITE_BACKEND_HOST=localhost

# Set as environment variable for Vite
ENV VITE_BACKEND_HOST=$VITE_BACKEND_HOST

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"] 