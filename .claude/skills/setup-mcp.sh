#!/bin/bash
# /setup-mcp — Create a new MCP tool from template

set -e

echo "🔨 MCP Tool Builder"
echo "===================="

# Prompt for tool name
read -p "Tool name (e.g., 'email-sender'): " TOOL_NAME

if [ -z "$TOOL_NAME" ]; then
    echo "❌ Tool name required"
    exit 1
fi

# Convert to filename
FILE_NAME="${TOOL_NAME}-mcp.ts"
SCRIPT_PATH="scripts/$FILE_NAME"

# Check if already exists
if [ -f "$SCRIPT_PATH" ]; then
    echo "❌ Tool already exists: $SCRIPT_PATH"
    exit 1
fi

# Copy from template
if [ ! -f "scripts/example-mcp.ts" ]; then
    echo "❌ Template not found: scripts/example-mcp.ts"
    exit 1
fi

cp scripts/example-mcp.ts "$SCRIPT_PATH"

echo "✅ Created: $SCRIPT_PATH"
echo ""
echo "📝 Next steps:"
echo "1. Edit $SCRIPT_PATH to implement your tools"
echo "2. Register in src/app/api/chat/route.ts:"
echo "   \"$TOOL_NAME\": { command: \"npx\", args: [\"tsx\", \"$SCRIPT_PATH\"] }"
echo "3. Restart the dev server"
