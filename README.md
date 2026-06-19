# Docker DevOps Mastery: From Zero to Orchestration

This repository is a production-grade Proof of Concept (POC) designed to teach Docker and Container Orchestration from absolute beginner to advanced enterprise levels.

## Architectural Map

```mermaid
graph TD
    subgraph "03 - Advanced (Enterprise)"
        L6[Lab 06: Swarm Cluster - Overlay Networks & Secrets]
        L5[Lab 05: Multi-Stage Build - Production Hardening]
    end

    subgraph "02 - Intermediate (Orchestration)"
        L4[Lab 04: Hot Reload - Compose Watch]
        L3[Lab 03: MERN Stack - Multi-service & Volumes]
    end

    subgraph "01 - Beginner (Foundations)"
        L2[Lab 02: Instant DB - Seeding & Compose]
        L1[Lab 01: NGINX Static - Single Container & Ports]
    end

    L1 --> L3
    L2 --> L3
    L3 --> L4
    L4 --> L5
    L5 --> L6
```

## Lab Index

### [01-beginner-labs](./01-beginner-labs/)
- **[Lab 01: NGINX Static](./01-beginner-labs/lab01-nginx-static/)**: Deploying a React static build on NGINX. Focus: Port forwarding & `docker exec`.
- **[Lab 01-B: React CRUD](./01-beginner-labs/lab01-react-crud/)**: Vite + Tailwind CRUD app. Focus: Docker Volumes & HMR.
- **[Lab 02: Instant DB](./01-beginner-labs/lab02-instant-db/)**: Automated Mongo/Postgres sandbox. Focus: `/docker-entrypoint-initdb.d` seeding.

### [02-intermediate-labs](./02-intermediate-labs/)
- **[Lab 03: MERN Stack](./02-intermediate-labs/lab03-mern-stack/)**: Full MERN application. Focus: User-defined Bridge Networks & Named Volumes.
- **[Lab 03-B: Hardened Backend](./02-intermediate-labs/lab03-hardened-backend/)**: Distroless Node/Fastify API. Focus: Security hardening & Health monitoring.
- **[Lab 04: Hot Reload](./02-intermediate-labs/lab04-hot-reload/)**: Next.js development environment. Focus: Docker Compose Watch for live sync.

### [03-advanced-labs](./03-advanced-labs/)
- **[Lab 05: Multi-Stage Build](./03-advanced-labs/lab05-multi-stage/)**: Production-hardened Next.js. Focus: Alpine base, non-root USER, and size optimization.
- **[Lab 06: Swarm Cluster](./03-advanced-labs/lab06-swarm-cluster/)**: Enterprise Microservices. Focus: Overlay Networks, Docker Secrets, and Swarm/K8s specs.
- **[Lab 07: Enterprise Microservices Swarm](./03-advanced-labs/lab07-microservices-swarm/)**: Full-stack multi-service microservices. Focus: Inter-service discovery, scaling, and health checks.
- **[Lab 08: Observability Stack](./03-advanced-labs/lab08-observability/)**: Centralized logging with Grafana, Loki, and Promtail. Focus: Structured logging and log aggregation.

---
Created by Gemini CLI - Principal DevOps Architect.
