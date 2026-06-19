# Lab 03: MERN Stack Orchestration

This lab demonstrates a full-stack MERN application orchestrated with Docker Compose.

## Learning Objectives
- Custom `Dockerfile` creation for Node.js and React.
- User-Defined Bridge Networks for service discovery.
- Named Volumes for database persistence.
- Environment variable injection via `.env`.

## Architecture
- **Frontend**: Vite + React (mapped to port 5173).
- **Backend**: Node.js + Fastify (mapped to port 3000).
- **Database**: MongoDB (Internal network).

## Commands
```bash
# 1. Build and Start
docker-compose up --build -d

# 2. Check service connectivity
docker network inspect lab03-mern-stack_mern-network

# 3. Test Persistence: Create data, restart, and verify it's still there
curl http://localhost:3000/api/users
```
