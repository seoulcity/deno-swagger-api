#!/bin/bash

# Deno TypeScript API Startup Script

# Add Deno to PATH
export PATH="$HOME/.deno/bin:$PATH"

# Check if Deno is installed
if ! command -v deno &> /dev/null; then
    echo "❌ Deno is not installed or not in PATH"
    echo "Please install Deno: curl -fsSL https://deno.land/install.sh | sh"
    exit 1
fi

echo "✅ Deno found: $(deno --version | head -n 1)"
echo ""

# Run the server
echo "🚀 Starting Deno API Server..."
echo ""

deno run --allow-net --allow-read main.ts

