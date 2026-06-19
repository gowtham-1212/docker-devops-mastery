# Simple static simulation of a built React app
FROM nginx:alpine

# Copy static assets to NGINX html folder
COPY index.html /usr/share/nginx/html/index.html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
