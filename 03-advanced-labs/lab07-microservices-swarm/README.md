# Lab 07: Enterprise Microservices Swarm (Scaling & High Availability)

This lab is the "Capstone" of the course. It teaches you how to manage a real microservices stack in two different environments: **Development** and **Production (Swarm)**.

## 🏗️ Choosing Your Environment

### 1. Development (Local Machine)
Use this when you are writing code and want to see changes immediately.
- **File**: `docker-compose.yml`
- **Command**: `docker-compose up --build`
- **Features**: Single replicas, shared bridge network, builds from source code.

### 2. Production Simulation (Docker Swarm)
Use this to test high availability, scaling, and secrets.
- **File**: `docker-compose.prod.yml`
- **Command**: `docker stack deploy -c docker-compose.prod.yml micro-stack`
- **Features**: Multiple replicas (High Availability), Overlay Network, Secrets management, Health checks.

---

## 🚦 Testing Instructions (Swarm Mode)

To properly test the "Advanced" features, you MUST use Swarm mode.

### Step 1: Initialize Swarm & Build Images
Before deploying the stack, we need to prepare the images and the cluster.
```bash
# 1. Start Swarm Mode
docker swarm init

# 2. Build the images locally
docker-compose build

# 3. Create the required secret for PostgreSQL
echo "my-secure-password" | docker secret create pg_password -
```

### Step 2: Deploy the Stack
```bash
docker stack deploy -c docker-compose.prod.yml micro-stack
```

### Step 3: Verify & Monitor
Check if all replicas are running (this may take 30s to download/start):
```bash
docker service ls
```

### Step 4: Run the Advanced Drills
1. **Load Test**: Run `./load-test.sh` to simulate traffic.
2. **Auto-Scale**: Run `./swarm-autoscaler.sh` in a separate window to watch it add replicas automatically.
3. **Failover**: Kill a container with `docker rm -f <ID>` and watch Swarm recreate it instantly.

---

## Architecture & Traffic Flow
```mermaid
graph TD
    User((User/Client)) -->|Port 80| AG[Visualizer/Proxy]
    
    subgraph "Routing Mesh"
        AG -->|Round Robin| F1[Frontend Replica 1]
        AG -->|Round Robin| F2[Frontend Replica 2]
    end

    subgraph "Internal Overlay Network"
        F1 & F2 -->|Service DNS| OS[Order Service - 3+ Replicas]
        F1 & F2 -->|Service DNS| IS[Inventory Service - 3+ Replicas]
    end

    subgraph "Self-Healing & Updates"
        OS --- OS_R1[Replica 1]
        OS --- OS_R2[Replica 2]
        OS --- OS_R3[Replica 3]
    end
```

## Key Use Cases
- **Rolling Updates**: Change a version and redeploy.
- **Health Checks**: Containers restart if the API fails.
- **Secrets**: DB password is NOT in the environment variables (check `/run/secrets/`).

 Congratulations! Now that your Enterprise Swarm Cluster is 100% healthy, here is the complete guide to testing every production feature we implemented.

  ---

  1. View the Dashboard (Load Balancing)
  Open your browser and go to: http://localhost:80
   * Observe: You will see data from both the Order and Inventory services.
   * Verification: Look at the "Container ID" at the bottom. Refresh the page several times. You will see the ID change—this proves that the Swarm Routing Mesh is load balancing your requests across the 2 Frontend
     replicas.

  ---

  2. Test Self-Healing (Failover)
  Let’s simulate a crash to see Swarm's "Desired State" logic in action.

   1. Find the ID of one order-service container:

   1     docker ps | grep order-service
   2. Kill it manually:

   1     docker rm -f <CONTAINER_ID>
   3. Watch the recovery: Immediately run docker service ls.
       * You will see the count drop to 2/3 and then jump back to 3/3 almost instantly. Swarm detected the "drift" from the desired state and fixed it.

  ---

  3. Test CPU Autoscaling (Simulated)
  This is the most advanced drill. We will simulate a traffic spike.

   1. Terminal A (The Brain): Start the autoscaler:

   1     ./swarm-autoscaler.sh
   2. Terminal B (The Load): Flood the system with requests:
   1     ./load-test.sh
   3. Observe: Watch Terminal A. You will see "🔥 High Load Detected!" as the average CPU rises. In a few seconds, run docker service ls and you will see the order-service replicas increase from 3 to 4, 5... up to
      10.

  ---

  4. Test Zero-Downtime Rolling Updates
  Let’s update the service without stopping the app.

   1. Open docker-compose.prod.yml and change the order-service replicas from 3 to 5 (or change any environment variable).
   2. Redeploy the stack:

   1     docker stack deploy -c docker-compose.prod.yml micro-stack
   3. Watch the magic: Run docker service ps micro-stack_order-service.
       * Because we set order: start-first, you will see Swarm starting new containers before it shuts down the old ones. Your users on the dashboard will never see an error.

  ---

  5. Verify Secrets Security
  Prove that your database password is safe and not in the "Environment Variables."

   1. Enter one of the order-service containers:

   1     docker exec -it <CONTAINER_ID> sh
   2. Try to find the password:

   1     # It's NOT here (Secure!)
   2     env | grep pg_password
   3     
   4     # It IS here (Secure in-memory mount)
   5     cat /run/secrets/pg_password

  ---
