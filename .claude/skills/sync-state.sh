#!/bin/bash
# /sync-state — View and update agent watcher state

set -e

echo "🔄 Agent State Manager"
echo "======================"

STATE_FILE=".agents/state.json"

# Check if file exists
if [ ! -f "$STATE_FILE" ]; then
    echo "❌ State file not found: $STATE_FILE"
    exit 1
fi

# Show current state
echo "📊 Current state:"
cat "$STATE_FILE" | jq '.' 2>/dev/null || cat "$STATE_FILE"

echo ""
echo "💡 To update state:"
echo "   nano $STATE_FILE"
echo ""
echo "⚠️  Remember: status must be \"PENDING_CLAUDE\" for watcher to process"
