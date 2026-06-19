# Lab 03-B: Hardened Backend & Observability

This lab demonstrates how to build a production-grade, minimal-footprint backend using **Google Distroless** images and implement robust health monitoring.

## Learning Objectives
1.  **Distroless Images**: Using `gcr.io/distroless/nodejs20-debian12` to reduce attack surface and image size.
2.  **Health Checks**: Implementing native Docker health checks to monitor service "liveness".
3.  **Observability**: A secondary service that pings the API at 30-second intervals to verify uptime.
4.  **Multi-Stage Hardening**: Building in a full environment and running in a restricted one.

## Features
- **Fastify API**: Connected to PostgreSQL.
- **Distroless Runtime**: No shell, no package manager, just the binary.
- **Auto-Monitor**: A small shell-based service that "pulses" the API every 30s.

## Commands
```bash
# 1. Build and Start
docker-compose up --build

# 2. Monitor Logs
# Watch the 'monitor' service hit the API every 30s
docker-compose logs -f monitor

# 3. Check Health Status
docker inspect --format='{{json .State.Health}}' hardened-api
```
