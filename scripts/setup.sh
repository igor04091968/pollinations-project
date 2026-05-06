#!/bin/bash
# ATS Pollinations Project Setup Script
# Using registered account: igor04091968

echo "Setting up ATS Pollinations Project..."
echo "API Key: sk_1stk...GsoVXM6j"
echo "Pollen Balance: 500"

# Install dependencies
cd /home/igor/SNB/ATS/workspace/pollinations-project
npm install

# Verify Pollinations CLI
export POLLINATIONS_API_KEY="sk_1stkYk10HRAK7KIvlXKFsXGmGsoVXM6j"
npx polli auth status

echo "Setup complete!"
echo "Try: npm run gen:image"
