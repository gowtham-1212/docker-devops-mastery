#!/bin/bash

# Target API (Directly hitting the Order Service for better scaling visibility)
# In Swarm, we exposed port 3001 in docker-compose.prod.yml
URL="http://localhost:3001/api/orders"
CONCURRENT_REQUESTS=10
TOTAL_REQUESTS=200

echo "🚀 Starting High-Intensity Load Test on $URL"
echo "Targeting Order Service DIRECTLY to trigger Autoscaling..."
echo "Simulating $TOTAL_REQUESTS requests with $CONCURRENT_REQUESTS concurrent workers..."

# Function to make a request
make_request() {
    curl -s -o /dev/null -w "%{http_code}" "$URL"
}

# Loop to simulate load
count=0
while [ $count -lt $TOTAL_REQUESTS ]; do
    for i in $(seq 1 $CONCURRENT_REQUESTS); do
        make_request &
        count=$((count + 1))
    done
    wait
    echo -n "."
    if [ $((count % 20)) -eq 0 ]; then echo " [$count/$TOTAL_REQUESTS]"; fi
done

echo -e "\n✅ Load Test Complete."
