# Lab 05: Production-Grade Multi-Stage Builds

This lab demonstrates how to create a highly optimized and hardened Docker image for a Next.js application.

## Learning Objectives
- Multi-stage builds to separate build-time and run-time dependencies.
- Using `distroless` or minimal Alpine images.
- Hardening with `USER node` (Non-root execution).
- Reducing image footprint by copying only necessary artifacts.

## Hardening Checklist
- [x] **Non-Root**: Running as `USER node` to prevent container escape exploits.
- [x] **Minimal Base**: Using `node:20-alpine` for the final stage.
- [x] **Lean Context**: Removing `devDependencies` and build tools from the final image.
- [x] **Resource Limits**: Configured in Docker Compose (CPU/Memory).

## Commands
```bash
# 1. Build the production image
docker build -t next-prod-app .

# 2. Compare sizes (Compare with Lab 04 if built)
docker images | grep next

# 3. Run and verify non-root user
docker run --rm next-prod-app whoami
# Output should be 'node', not 'root'
```
