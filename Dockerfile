# Docker image for serving Flutter Web with nginx
FROM nginx:alpine

# Remove default nginx static content
RUN rm -rf /usr/share/nginx/html/*

# Copy web build assets into nginx html directory
COPY . /usr/share/nginx/html/

# Expose port used by nginx
EXPOSE 80

# Start nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
