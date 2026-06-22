#!/bin/bash

# ==============================================================================
# API LOAD TESTER
# Run this script using: bash load_test.sh
# ==============================================================================

echo "🚀 Starting Load Test..."
echo "Sending traffic to User Service (5004) and Order Service (5005)..."
echo "Press Ctrl+C to stop."

# Loop infinitely until you stop it
while true; do
  
  # ---------------------------------------------------------
  # 1. Hit the Order Service
  # ---------------------------------------------------------
  # Send a GET request (Silent output using -s, throwing away the response body to /dev/null)
  curl -s -X GET http://localhost:5005/orders > /dev/null
  
  # Send a POST request (Your Fastify code randomly throws 500 errors for POSTs, 
  # which will look great on the Grafana error graph!)
  curl -s -X POST http://localhost:5005/orders > /dev/null

  # ---------------------------------------------------------
  # 2. Hit the User Service
  # ---------------------------------------------------------
  curl -s -X GET http://localhost:5004/users > /dev/null
  curl -s -X POST http://localhost:5004/users > /dev/null

  # ---------------------------------------------------------
  # RANDOMIZED DELAY
  # ---------------------------------------------------------
  # Sleeps for a random fraction of a second (between 0.1s and 0.5s).
  # This makes the Grafana graphs look like natural, wavy human traffic 
  # rather than a robotic, perfectly flat line.
  sleep $(awk -v min=0.1 -v max=0.5 'BEGIN{srand(); print min+rand()*(max-min)}')
  
done