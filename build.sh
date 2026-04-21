#!/bin/bash
set -e

# Fix permissions
chmod +x node_modules/.bin/react-scripts || true

# Build with CI=false to prevent warnings from failing
CI=false npm run build
