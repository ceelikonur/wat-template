#!/bin/bash
# /check-types — Run TypeScript type checking

set -e

echo "🔍 TypeScript Type Check"
echo "========================"

if ! command -v npx &> /dev/null; then
    echo "❌ npm not found"
    exit 1
fi

npx tsc --noEmit

echo ""
echo "✅ Type check passed"
