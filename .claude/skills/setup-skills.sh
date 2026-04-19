#!/bin/bash
# /setup-skills — Interactive Skills System Setup Wizard
#
# Interactive configuration for self-improving skills system
# Asks about workflow preferences and generates optimized config

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║     Skills System Interactive Setup Wizard 🧙‍♂️              ║${NC}"
echo -e "${BLUE}╚═══════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if running from project root
if [ ! -f "CLAUDE.md" ]; then
    echo -e "${RED}❌ Error: Run this from project root${NC}"
    echo -e "${RED}   (directory with CLAUDE.md)${NC}"
    exit 1
fi

# Check if Bun is installed
if ! command -v bun &> /dev/null; then
    echo -e "${RED}❌ Error: Bun not found${NC}"
    echo -e "${RED}   Install from: https://bun.sh${NC}"
    exit 1
fi

echo -e "${YELLOW}ℹ️  This wizard will configure your Skills System${NC}"
echo -e "${YELLOW}All settings can be changed later${NC}"
echo ""

# Run the TypeScript setup wizard
echo -e "${GREEN}Starting interactive setup...${NC}"
echo ""

bun scripts/setup-skills.ts

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ Setup Complete!${NC}"
    echo ""
    echo -e "${BLUE}📚 Next Steps:${NC}"
    echo "   1. Read: ${YELLOW}.claude/QUICK_REFERENCE.md${NC}"
    echo "   2. Read: ${YELLOW}.claude/COMMANDS_REFERENCE.md${NC}"
    echo "   3. Start logging tasks in: ${YELLOW}.agents/state.json${NC}"
    echo "   4. Run: ${YELLOW}bun .agents/skill-builder/orchestrator.ts analyze${NC}"
    echo ""
else
    echo -e "${RED}❌ Setup failed${NC}"
    exit 1
fi
