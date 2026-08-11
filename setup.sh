#!/bin/bash
# ResumeIQ - Complete setup script
# Run: bash setup.sh

echo "Setting up ResumeIQ..."

# 1. Install dependencies
yarn install

# 2. Create .env from example
if [ ! -f .env ]; then
  cp .env.example .env
  echo ".env created — add your GROQ_API_KEY inside"
fi

echo "Done! Now:"
echo "1. Open .env and add: GROQ_API_KEY=your_key_here"
echo "2. Run: yarn dev"
echo "3. Open: http://localhost:3000"
