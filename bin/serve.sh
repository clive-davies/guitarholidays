#!/usr/bin/env bash
# Serve the site locally. Usage: bin/serve.sh [port]
port="${1:-8000}"
echo "Open http://localhost:${port}"
exec python3 -m http.server "$port" -d "$(dirname "$0")/../docs"
