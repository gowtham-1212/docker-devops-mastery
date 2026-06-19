# Lab 04: Hot Reload & Compose Watch

This lab demonstrates how to use the new `docker compose watch` feature to synchronize code changes from your host directly into the container without rebuilding the image.

## Learning Objectives
- Real-time development inside containers.
- Difference between Bind Mounts and `compose watch`.
- Optimizing DX (Developer Experience) with Docker.

## Configuration
The `docker-compose.yml` includes a `develop` section:
```yaml
x-develop:
  watch:
    - path: ./next-app
      action: sync
      target: /app
      ignore:
        - node_modules
```

## Commands
```bash
# 1. Start the environment with watch mode
docker compose up --watch

# 2. Modify code
# Open next-app/pages/index.tsx and change some text.
# Observe the container logs and browser refresh instantly.
```
