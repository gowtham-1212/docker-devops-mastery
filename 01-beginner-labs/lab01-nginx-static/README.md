# Lab 01: NGINX Static React Build

This lab demonstrates how to containerize a static React application using NGINX and manage it via the Docker CLI.

## Learning Objectives
- Understanding `Dockerfile` for static assets.
- Port mapping (`-p`).
- Container lifecycle (run, stop, rm).
- Interactive debugging with `docker exec`.

## Source Code
The "application" is a simple `index.html` (simulating a build artifact).

## Docker Workflow Drills

### 1. Build the Image
```bash
docker build -t nginx-static-react .
```

### 2. Run the Container
Map host port 8080 to container port 80:
```bash
docker run -d --name my-react-app -p 8080:80 nginx-static-react
```
Visit `http://localhost:8080` in your browser.

### 3. Check Logs
```bash
docker logs my-react-app
```

### 4. Execute commands inside the container
```bash
docker exec -it my-react-app /bin/sh
# Inside: ls /usr/share/nginx/html
# Exit: exit
```

### 5. Stop and Remove
```bash
docker stop my-react-app
docker rm my-react-app
```
