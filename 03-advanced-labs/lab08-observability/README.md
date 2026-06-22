# Lab 08: Observability Stack (Grafana, Loki, Promtail)

This lab demonstrates how to implement centralized logging for microservices using the **PLG Stack** (Promtail, Loki, Grafana).

## 🪵 The Log Pipeline Flow
This diagram shows how a log message travels from your code to your dashboard.

```mermaid
graph TD
    subgraph "Application Layer"
        APP[User/Order Service] -->|1. JSON Log| STDOUT[Stdout/Console]
    end

    subgraph "Docker Engine"
        STDOUT -->|2. Driver| JSON[Docker Log JSON File]
        JSON -->|/var/lib/docker/containers| PT
    end

    subgraph "Observability Stack"
        PT[Promtail Agent] -->|3. Read & Label| LOKI[Loki Database]
        LOKI -->|4. Query| GF[Grafana UI]
    end

    User((DevOps User)) -->|View Logs| GF
```

---

## 🛠️ How it is Configured

### 1. The Source: Structured JSON Logs
The `user-service` and `order-service` use the **Pino** logger. Instead of printing plain text (which is hard to search), it outputs **Structured JSON**.
- **Action:** When you click a button in the UI, the service runs `fastify.log.info({ event: 'USER_FETCH' })`.
- **Result:** Docker captures this JSON output.

### 2. The Collector: Promtail
Promtail is the "bridge." It is configured in `promtail-config.yml` to:
- **Discover:** Connect to `/var/run/docker.sock` to see all running containers.
- **Label:** Automatically attach labels like `container_name="user-service"`.
- **Ship:** Forward the logs to Loki at port 3100.

### 3. The Database: Loki
Loki receives the logs and indexes only the **labels** (not the text). This makes it extremely fast and lightweight compared to tools like Elasticsearch.

### 4. The UI: Grafana
Grafana connects to Loki as a "Data Source." You can then use **LogQL** (Loki Query Language) to find exactly what you need.

---

## 🚦 Step-by-Step Testing Guide

### Step 1: Start the Cluster
```bash
cd 03-advanced-labs/lab08-observability
docker-compose up --build -d
```

### Step 2: Generate Traffic
1. Open the UI at `http://localhost:5173`.
2. Click the **"Trigger User Log"** and **"Trigger Order Log"** buttons several times.

### Step 3: Connect Grafana to Loki
1. Open Grafana: `http://localhost:3000` (User: `admin`, Pass: `admin`).
2. Navigate to: **Connections -> Data Sources**.
3. Click **Add data source** and select **Loki**.
4. Set the URL to: `http://loki:3100`.
5. Click **Save & test**.

### Step 4: Explore the Logs
1. Click the **"Explore"** icon (compass) in the left sidebar.
2. Select **Loki** from the dropdown at the top.
3. In the "Label browser," select `container_name` and then `user-service`.
4. Click **Run query**.
5. **Magic:** You will see the JSON logs. Click on one to see the parsed fields (like `req.method` or `event`).

### Prometheus & Docker Compose Architecture

it works on a Pull Model. Instead of your Node.js apps sending data to Prometheus, Prometheus connects to your apps every 5-15 seconds and downloads the data from the /metrics endpoint.

#### The Flow Diagram

```mermaid
graph TD
    %% Define Nodes
    Browser[User Browser / Frontend]
    
    subgraph Docker Bridge Network [Docker app-net]
        OrderAPI[Order Service <br/> :3001]
        UserAPI[User Service <br/> :3000]
        
        Prometheus[(Prometheus <br/> Time-Series DB)]
        Grafana[Grafana <br/> Dashboard]
    end

    %% User Traffic
    Browser -- "Hits /api/orders" --> OrderAPI
    Browser -- "Hits /api/users" --> UserAPI

    %% Internal Metric Tracking
    OrderAPI -. "Increments <br> http_requests_total" .-> OrderAPI
    UserAPI -. "Increments <br> http_requests_total" .-> UserAPI

    %% Prometheus Scraping
    Prometheus == "Scrapes /metrics <br> (Every 15s)" === OrderAPI
    Prometheus == "Scrapes /metrics <br> (Every 15s)" === UserAPI

    %% Grafana Querying
    Grafana -- "Runs PromQL Queries <br> (e.g., rate(http_requests_total[5m]))" --> Prometheus
```


