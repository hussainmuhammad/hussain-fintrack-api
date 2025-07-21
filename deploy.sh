#!/bin/bash

# Simple deployment script for Digital Ocean
# How to run:
# 1. Make the script executable: chmod +x deploy.sh
# 2. Run the script: ./deploy.sh

echo "🚀 Deploying Money Manager API..."

# Stop existing container if running
docker stop money-manager-api 2>/dev/null || true
docker rm money-manager-api 2>/dev/null || true

# Remove old image
docker rmi money-manager-api 2>/dev/null || true

# Build new image
echo "📦 Building Docker image..."
docker build -t money-manager-api .

# Run container
echo "🏃 Starting container..."
docker run -d \
  --name money-manager-api \
  --restart unless-stopped \
  -p 80:5000 \
  --env-file .env \
  -e PORT=5000 \
  money-manager-api

# Check if container is running
sleep 5
if docker ps | grep -q money-manager-api; then
  echo "✅ Deployment successful!"
  echo "🌐 API is running at http://localhost:80"
  echo "💚 Health check: http://localhost:80/health"
else
  echo "❌ Deployment failed!"
  echo "📋 Checking logs..."
  docker logs money-manager-api
fi 