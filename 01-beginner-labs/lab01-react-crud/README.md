# Lab 01-B: React CRUD with Tailwind & Volumes

This lab focuses on a modern React development environment using Vite, Tailwind CSS, and Docker Volumes.

## Learning Objectives
- Containerizing a modern Vite + Tailwind app.
- **Docker Volumes**: Persisting changes and enabling Hot Module Replacement (HMR) within a container.
- **Docker Networking**: Connecting the frontend to future backends.
- **Advanced CLI Commands**: Inspecting, tagging, and managing images.

## Features
- Clean CRUD UI with Tailwind CSS.
- Local State Management (Simulating a database).
- Dockerized development workflow.

## Docker Workflow & CLI Drills

### 1. Development with Volumes (Hot Reload)
To see your code changes reflect instantly inside the container, we mount the local folder as a volume:
```bash
docker run -d \
  --name react-crud-dev \
  -p 5173:5173 \
  -v $(pwd):/app \
  -v /app/node_modules \
  react-crud-app
```
*Note: The second volume `-v /app/node_modules` is an "anonymous volume" to prevent our local node_modules from being overwritten or missing.*

### 2. Management Commands
- **Inspect**: See internal metadata (IP address, mounts, etc.)
  ```bash
  docker inspect react-crud-dev
  ```
- **Stats**: Monitor CPU and Memory usage
  ```bash
  docker stats react-crud-dev
  ```
- **Prune**: Clean up unused images/containers
  ```bash
  docker system prune
  ```
- **Commit**: (Not recommended for prod) Save container state to a new image
  ```bash
  docker 
  ```

## CRUD Operations
- **CREATE**: Add a new item via the Tailwind form.
- **READ**: View the reactive list.
- **UPDATE**: Toggle completion status.
- **DELETE**: Remove items from the state.
