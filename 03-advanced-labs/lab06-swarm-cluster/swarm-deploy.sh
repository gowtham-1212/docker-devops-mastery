#!/bin/bash

# Ensure Swarm is active
docker swarm init 2>/dev/null || true

# Create required secrets if they don't exist
if ! docker secret ls | grep -q db_password; then
  echo "Generating DB Secret..."
  echo "$(openssl rand -base64 24)" | docker secret create db_password -
fi

# Create Overlay Network
docker network create --driver overlay --attachable private-overlay 2>/dev/null || true

# Deploy Stack
echo "Deploying Swarm Stack..."
docker stack deploy -c docker-compose.prod.yml enterprise-stack

echo "Stack Deployed. Run 'docker service ls' to check status."
