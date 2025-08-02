#!/bin/bash

# Build script for videoprompt project

echo "Building videoprompt..."

# Build frontend
echo "Building frontend..."
cd frontend-src
npm run build
cd ..

# Copy built files to appropriate location
echo "Copying build files..."
mkdir -p dist
cp -r frontend-src/dist/* dist/

echo "Build completed successfully!"