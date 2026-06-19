# Use a specific Node version
FROM node:20-alpine

# Set the working directory
WORKDIR /app

# Copy package files first (Optimization: Layer Caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Vite default port
EXPOSE 5173

# CMD for development with HMR
# --host is required for Vite to be accessible outside the container
CMD ["npm", "run", "dev", "--", "--host"]
