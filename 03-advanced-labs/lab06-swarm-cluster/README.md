# Lab 06: Swarm Cluster & Microservices

This lab covers enterprise-level orchestration using Docker Swarm (compatible with K8s concepts).

## Learning Objectives
- Implementing **Overlay Networks** for cross-host communication.
- Managing sensitive data with **Docker Secrets**.
- Declarative deployment with `docker stack deploy`.
- Health checks and Rolling Updates.

## Infrastructure Components
- **API Gateway (Nginx)**: Public-facing router.
- **Orders Service**: Internal Node.js logic (3 replicas).
- **Inventory Service**: Internal Node.js logic (2 replicas).
- **Secrets**: Encrypted DB credentials mounted at runtime.

Key Swarm Terms Summary:
┌───────────────────┬────────────────────────────────────────────────────────────────────────────────┐
│ Command           │ Purpose                                                                        │
├───────────────────┼────────────────────────────────────────────────────────────────────────────────┤
│ docker stack      │ Manages a collection of services (the whole app).                              │
│ docker service    │ Manages a single component (like the API or DB).                               │
│ docker service ps │ Shows the Tasks (individual containers) for a service.                         │
│ Overlay Network   │ The "virtual bridge" that lets containers talk across different host machines. │
└───────────────────┴────────────────────────────────────────────────────────────────────────────────┘


## Architectural Flow
```mermaid
graph TD
    User((User/Client)) -->|Port 80| AG[API Gateway - Nginx]
    
    subgraph "Public Overlay Network"
        AG
    end

    AG -->|Internal DNS| OS[Orders Service]
    AG -->|Internal DNS| IS[Inventory Service]

    subgraph "Private Overlay Network"
        OS
        IS
        SEC{{Docker Secret: db_password}}
        SEC -.->|In-memory Mount| OS
    end

    OS --- OS1[Replica 1]
    OS --- OS2[Replica 2]
    OS --- OS3[Replica 3]
    
    IS --- IS1[Replica 1]
    IS --- IS2[Replica 2]
```

## Deployment Steps

### 1. Initialize Swarm
```bash
docker swarm init
```

### 2. Create Secrets
```bash
echo "db-password-12345" | docker secret create db_password -
```

### 3. Deploy the Stack
```bash
docker stack deploy -c docker-compose.prod.yml my-enterprise-stack
```

### 4. Verify Services
```bash
docker service ls
docker service ps my-enterprise-stack_api-gateway
```
    Here is a step-by-step guide to testing the flow, load balancing, and failover in Lab 06.

    ---

    Step 1: Deploy the Cluster
    Run the provided deployment script.

    1 cd 03-advanced-labs/lab06-swarm-cluster
    2 bash swarm-deploy.sh

    Command Breakdown:
    - docker swarm init: Turns your single machine into a Cluster Manager.
    - docker secret create: Securely stores sensitive data in the Swarm database (not on disk).
    - docker stack deploy: Reads your YAML and "declares" the desired state (e.g., "I want 3 orders services").

    ---

    Step 2: Verify the "Desired State"
    Swarm works by constantly checking if reality matches your request.

    1 docker service ls

    Syntax Explanation:
    - REPLICAS 3/3: This is the most important part. It means you asked for 3, and 3 are currently running.
    - If it says 0/3, Swarm is still downloading images or starting the containers.

    ---

    Step 3: Test Internal Load Balancing
    Swarm has a built-in VIP (Virtual IP) for every service. When the api-gateway talks to orders-service, Swarm automatically rotates the request between all 3 replicas.

    To see this in action, we "look" at the logs of all replicas simultaneously:

    1 docker service logs -f enterprise-stack_orders-service

    What to look for:
    You will see logs coming from different Task IDs (e.g., orders-service.1, orders-service.2). Even though you hit one service name, the traffic is distributed.

    ---

    Step 4: Test Failover (The "Self-Healing" Drill)
    This is where Swarm shines. We will manually "kill" one of the 3 order services to see how Swarm reacts.

    1. Find the specific container IDs:
    1 docker ps | grep orders-service

    2. Kill one container manually:

    1 # Replace <ID> with one of the IDs from the previous command
    2 docker rm -f <ID>

    3. Watch Swarm fix itself immediately:

    1 docker service ps enterprise-stack_orders-service

    Detailed Syntax Breakdown of the Output:
    - You will see a task marked as Shutdown or Failed.
    - Within seconds, a new row will appear with Desired State: Running.
    - The Magic: Swarm noticed a container went missing, compared it to your replicas: 3 requirement, and immediately started a new one to replace it.

    ---

    Step 5: Test Scaling (Load Increase)
    If your app is getting too much traffic, you can scale it up without stopping the cluster.

    1 docker service scale enterprise-stack_orders-service=10

    Bash Syntax:
    - scale: Changes the replicas value in the live cluster memory.
    - service=10: Tells Swarm to provision 7 more containers immediately to reach the total of 10.

    ---
  -> docker service ls  
  How to debug if they still show 0:
  If they don't reach 2/2 or 3/3 within 30 seconds, run these diagnostic commands:

   1. Check the Task History (Most Important):
      This will show you the exact error (e.g., "No such secret" or "Insufficient resources").

   1     docker service ps enterprise-stack_orders-service --no-trunc
