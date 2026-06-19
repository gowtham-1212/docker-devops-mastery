# ==============================================================================
# STAGE 1: THE BUILDER
# ==============================================================================
# We start with a standard, lightweight Node.js OS (node:20-slim).
# We name this stage "builder" using the 'AS' keyword so we can reference it later.
# This stage contains all the tools needed to build the app (like npm).
FROM node:20-slim AS builder

WORKDIR /app

# Copy the package files and install ONLY production dependencies.
# We don't need development tools (like nodemon or jest) in production.
COPY package*.json ./
RUN npm install --omit=dev

# Copy the rest of your application code (server.js, etc.) into the builder.
COPY . .


# ==============================================================================
# STAGE 2: THE RUNTIME (DISTROLESS)
# ==============================================================================
# This is the magic step. We start over with a brand new, completely different image.
# "Distroless" images (made by Google) contain exactly enough to run Node.js 
# and absolutely nothing else. 
# There is NO package manager (npm), NO shell (bash/sh), and NO basic tools (ls, cd).
FROM gcr.io/distroless/nodejs20-debian12

WORKDIR /app

# We reach back into the "builder" stage and copy the finished /app directory 
# (which now has node_modules and your code) into this new, empty distroless container.
# All the bloat from Stage 1 (like npm) is left behind and deleted!
COPY --from=builder /app /app

# Document that this container will listen on port 3000
EXPOSE 3000

# Because there is no shell (sh/bash) inside a distroless container, 
# you CANNOT run commands like "npm start" or "node server.js" as a string.
# Distroless automatically runs the Node binary, so you just pass the file name 
# you want Node to execute in an array format.
CMD ["server.js"]