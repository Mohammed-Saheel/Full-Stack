#!/bin/bash

# Color codes for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}Starting servers...${NC}\n"

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo -e "${YELLOW}MongoDB is not running. Starting MongoDB...${NC}"
    # You may need to adjust this command based on your MongoDB installation
    # For Homebrew on macOS:
    brew services start mongodb-community || echo "Please start MongoDB manually"
    echo ""
fi

# Start backend server
echo -e "${GREEN}Starting Backend Server on port 5001...${NC}"
cd backend && npm start &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend server
echo -e "${GREEN}Starting Frontend Server on port 3000...${NC}"
cd frontend && npm start &
FRONTEND_PID=$!

echo ""
echo -e "${BLUE}Both servers are starting!${NC}"
echo -e "Backend: ${GREEN}http://localhost:5001${NC}"
echo -e "Frontend: ${GREEN}http://localhost:3000${NC}"
echo ""
echo -e "To stop servers, press Ctrl+C or run: kill $BACKEND_PID $FRONTEND_PID"

# Handle shutdown
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
