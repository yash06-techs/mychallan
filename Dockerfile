FROM node:20-alpine AS builder

WORKDIR /app

ARG VITE_PUBLIC_RAZORPAY_KEY_ID
ARG VITE_PUBLIC_RAZORPAY_KEY_SECRET
ARG VITE_PUBLIC_BASE_API_URL
ARG NODE_OPTIONS="--max-old-space-size=4096"

ENV VITE_PUBLIC_RAZORPAY_KEY_ID=$VITE_PUBLIC_RAZORPAY_KEY_ID
ENV VITE_PUBLIC_RAZORPAY_KEY_SECRET=$VITE_PUBLIC_RAZORPAY_KEY_SECRET
ENV VITE_PUBLIC_BASE_API_URL=$VITE_PUBLIC_BASE_API_URL
ENV NODE_OPTIONS=$NODE_OPTIONS

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/build /usr/share/nginx/html

RUN printf 'server {\n\
    listen 80;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / { try_files $uri $uri/ /index.html; }\n\
    location /health { return 200 "ok"; add_header Content-Type text/plain; }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
