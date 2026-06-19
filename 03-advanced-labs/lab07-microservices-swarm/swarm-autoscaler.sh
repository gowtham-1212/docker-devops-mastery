#!/bin/bash

# ==============================================================================
# SWARM CPU AUTOSCALER (Simulated HPA) - LAB VERSION
# ==============================================================================
# This script monitors the CPU usage of a service and scales it up or down.

SERVICE_NAME="micro-stack_order-service"
MIN_REPLICAS=3
MAX_REPLICAS=10

# ------------------------------------------------------------------------------
# LAB TUNING: We lower these thresholds so that simple 'curl' requests
# can trigger the scaling logic on a powerful modern laptop.
# ------------------------------------------------------------------------------
UPPER_CPU_THRESHOLD=5   # Scale UP if CPU goes above 5%
LOWER_CPU_THRESHOLD=1   # Scale DOWN if CPU goes below 1%
CHECK_INTERVAL=5        # Check every 5 seconds for faster feedback

echo "📈 Starting Swarm Autoscaler for $SERVICE_NAME..."
echo "Range: $MIN_REPLICAS to $MAX_REPLICAS | Target CPU: $LOWER_CPU_THRESHOLD% - $UPPER_CPU_THRESHOLD%"

while true; do
    # 1. Get current replica count
    CURRENT_REPLICAS=$(docker service inspect $SERVICE_NAME --format '{{.Spec.Mode.Replicated.Replicas}}')
    
    # 2. Get average CPU usage of all containers in the service
    CONTAINER_IDS=$(docker ps -q --filter "label=com.docker.swarm.service.name=$SERVICE_NAME")
    
    if [ -z "$CONTAINER_IDS" ]; then
        echo "⚠️ No containers found for $SERVICE_NAME. Ensure the stack is deployed."
        sleep $CHECK_INTERVAL
        continue
    fi

    # Calculate average CPU across all replicas
    # We use 'bc' for floating point math if available, otherwise fallback to awk
    AVG_CPU=$(docker stats $CONTAINER_IDS --no-stream --format "{{.CPUPerc}}" | sed 's/%//' | awk '{ sum += $1; n++ } END { if (n > 0) print sum / n; else print 0 }')
    
    # Extract integer part for comparison
    AVG_CPU_INT=$(echo "$AVG_CPU" | cut -d. -f1)
    if [ -z "$AVG_CPU_INT" ]; then AVG_CPU_INT=0; fi

    echo "[$(date +%T)] Current Avg CPU: $AVG_CPU% | Threshold: $UPPER_CPU_THRESHOLD% | Replicas: $CURRENT_REPLICAS"

    # 3. Scaling Logic
    if [ "$AVG_CPU_INT" -ge "$UPPER_CPU_THRESHOLD" ] && [ "$CURRENT_REPLICAS" -lt "$MAX_REPLICAS" ]; then
        NEW_COUNT=$((CURRENT_REPLICAS + 1))
        echo "🔥 High Load Detected ($AVG_CPU%)! Scaling UP to $NEW_COUNT..."
        docker service scale $SERVICE_NAME=$NEW_COUNT
    
    elif [ "$AVG_CPU_INT" -lt "$LOWER_CPU_THRESHOLD" ] && [ "$CURRENT_REPLICAS" -gt "$MIN_REPLICAS" ]; then
        NEW_COUNT=$((CURRENT_REPLICAS - 1))
        echo "❄️ Low Load Detected ($AVG_CPU%)! Scaling DOWN to $NEW_COUNT..."
        docker service scale $SERVICE_NAME=$NEW_COUNT
    fi

    sleep $CHECK_INTERVAL
done
