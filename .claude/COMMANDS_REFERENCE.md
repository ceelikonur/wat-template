# Commands Reference

Quick lookup for all skills system commands.

## 🚀 Setup (One-Time)

### Via Slash Command (Easiest)
```bash
/setup-skills
```
Keyboard shortcut: `Ctrl+K Shift+S`

Interactive wizard with full guide.

### Via Terminal
```bash
# Interactive setup wizard (3 questions, 2 minutes)
bun scripts/setup-skills.ts

# Pre-built templates
bun scripts/setup-skills.ts --preset learning      # Local only, free
bun scripts/setup-skills.ts --preset smart         # Smart + Efficient
bun scripts/setup-skills.ts --preset enterprise    # Full features
```

## 📊 Daily Workflow

```bash
# Step 1: Detect patterns
bun .agents/skill-builder/orchestrator.ts analyze
# └─ Finds repetitive tasks (local, free)

# Step 2: Generate skills
bun .agents/skill-builder/orchestrator.ts generate
# └─ Creates skill templates (local, free)

# Step 3: Review pending
bun .agents/skill-builder/orchestrator.ts approvals
# └─ Show skills awaiting approval

# Step 4: Approve skill
bun .agents/skill-builder/orchestrator.ts approve {skill-name}
# └─ Activate skill for use

# Step 5: Use skill
/{skill-name}
# └─ Execute the skill
```

## 🔍 Inspection Commands

```bash
# View all skills
cat .claude/skill-registry.json | jq '.skills'

# View statistics
cat .claude/skill-registry.json | jq '.statistics'

# View generated skills
ls -la .claude/skill-definitions/generated/

# View configuration
cat .agents/skill-builder/skill-builder.config.json | jq '.'

# View pending approvals
bun .agents/skill-builder/orchestrator.ts approvals

# Show system status
bun .agents/skill-builder/orchestrator.ts stats
```

## ⚙️ Configuration

```bash
# Edit configuration
nano .agents/skill-builder/skill-builder.config.json

# View specific settings
cat .agents/skill-builder/skill-builder.config.json | jq '.claudeEnhancement'

# Check token budget
cat .agents/skill-builder/skill-builder.config.json | jq '.tokenBudget'
```

## 🧠 Claude Enhancement (Optional)

```bash
# Schedule batch processing (off-peak)
bun .agents/skill-builder/claude-enhancer.ts schedule

# View token usage statistics
bun .agents/skill-builder/claude-enhancer.ts stats

# Cost analysis
bun .agents/skill-builder/claude-enhancer.ts cost-analysis

# Show enhancement workflow
bun .agents/skill-builder/claude-enhancer.ts workflow
```

## 📚 Manual Skills

```bash
# Setup MCP tool
/setup-mcp

# Type checking
/check-types

# Sync agent state
/sync-state
```

## 🎯 Quick Reference

### Most Used Commands

| Task | Command |
|------|---------|
| One-time setup | `bun scripts/setup-skills.ts` |
| Detect patterns | `bun ... analyze` |
| Generate skills | `bun ... generate` |
| Review pending | `bun ... approvals` |
| Approve skill | `bun ... approve {name}` |
| View stats | `bun ... stats` |
| Track tokens | `bun ... claude-enhancer.ts stats` |

### File Locations

| Purpose | Location |
|---------|----------|
| Main config | `.agents/skill-builder/skill-builder.config.json` |
| Skill registry | `.claude/skill-registry.json` |
| Generated skills | `.claude/skill-definitions/generated/` |
| Task queue | `.agents/state.json` |
| Token tracking | (auto-logged by orchestrator) |

### Documentation

| Topic | File |
|-------|------|
| Quick start | `.claude/QUICK_REFERENCE.md` |
| Setup guide | `.claude/SETUP_WIZARD.md` |
| Setup automation | `.claude/SETUP_AUTOMATION.md` |
| Full features | `.claude/SKILLS.md` |
| Token costs | `.claude/TOKEN_OPTIMIZATION.md` |
| Architecture | `.agents/skill-builder/ARCHITECTURE.md` |
| Real example | `.agents/skill-builder/EXAMPLE.md` |
| Commands | This file |

## 🔄 Workflow Examples

### Complete Flow (First Time)

```bash
# 1. Setup
bun scripts/setup-skills.ts

# 2. Add sample tasks to .agents/state.json

# 3. Analyze
bun .agents/skill-builder/orchestrator.ts analyze

# 4. Generate
bun .agents/skill-builder/orchestrator.ts generate

# 5. Review
cat .claude/skill-definitions/generated/{name}/README.md

# 6. Approve
bun .agents/skill-builder/orchestrator.ts approve {name}

# 7. Use
/{name}
```

### Weekly Usage

```bash
# Monday
bun .agents/skill-builder/orchestrator.ts analyze

# Wednesday
bun .agents/skill-builder/orchestrator.ts generate

# Friday
bun .agents/skill-builder/orchestrator.ts approvals
bun .agents/skill-builder/orchestrator.ts approve {top-skill}

# Anytime
/{skill-name}
```

### Monthly Maintenance

```bash
# Check overall health
bun .agents/skill-builder/orchestrator.ts stats

# Review token usage
bun .agents/skill-builder/claude-enhancer.ts stats

# View effectiveness
cat .claude/skill-registry.json | jq '.skills[] | {name, usageCount, rating}'

# Tune if needed
nano .agents/skill-builder/skill-builder.config.json
```

## 💡 Pro Tips

### Batch Analyze & Generate

```bash
# Run both at once
bun .agents/skill-builder/orchestrator.ts analyze && \
bun .agents/skill-builder/orchestrator.ts generate
```

### View All Skills with Ratings

```bash
cat .claude/skill-registry.json | jq '.skills[] | "\(.name): ⭐\(.rating)"'
```

### Monitor Token Budget

```bash
# Check remaining budget
cat .agents/skill-builder/skill-builder.config.json | \
  jq '.tokenBudget.monthlyLimit'
```

### Auto-Approve High-Quality Skills

```bash
# View high-scoring candidates (manual review first!)
cat .claude/skill-approvals/candidates.json | \
  jq '.[] | select(.score > 15)'
```

## 🎨 Customization

### Adjust Detection Sensitivity

```bash
# Edit config
nano .agents/skill-builder/skill-builder.config.json

# Key settings:
# minOccurrences: More = stricter detection
# similarityThreshold: Higher = exact matches only
# costBenefitMultiplier: Higher = only valuable skills
```

### Change Claude Enhancement Settings

```json
{
  "claudeEnhancement": {
    "enabled": true,
    "minScoreForEnhancement": 8,    // Only enhance top skills
    "batchSize": 5,                  // Balance efficiency
    "scheduleHour": 2,              // Off-peak timing
    "compressionLevel": "high"      // Minimize tokens
  }
}
```

### Set Token Budget Limits

```json
{
  "tokenBudget": {
    "monthlyLimit": 10000,          // Hard cap
    "alertAt": 8000,                // Warning threshold
    "autoDisable": true             // Stop if limit hit
  }
}
```

## 🚨 Troubleshooting

### Pattern Not Detected?

```bash
# Check recent tasks
cat .agents/state.json | jq '.[].instruction'

# Check config thresholds
cat .agents/skill-builder/skill-builder.config.json | \
  jq '{minOccurrences, similarityThreshold}'

# Adjust if needed
nano .agents/skill-builder/skill-builder.config.json
```

### Skills Not Generating?

```bash
# Check candidates exist
cat .claude/skill-approvals/candidates.json

# Verify config is valid
bun .agents/skill-builder/orchestrator.ts stats

# Check for errors
ls -la .claude/skill-definitions/generated/
```

### Token Budget Exceeded?

```bash
# Check current usage
bun .agents/skill-builder/claude-enhancer.ts stats

# Disable Claude enhancement
nano .agents/skill-builder/skill-builder.config.json
# Set: "enabled": false

# Resume next month
# Config auto-resets on resetDay
```

## 📖 Getting Help

```bash
# Show workflow
bun .agents/skill-builder/orchestrator.ts workflow

# Cost analysis
bun .agents/skill-builder/claude-enhancer.ts cost-analysis

# View this reference
cat .claude/COMMANDS_REFERENCE.md

# Read full guide
cat .claude/SKILLS.md

# See real example
cat .agents/skill-builder/EXAMPLE.md
```

---

**Bookmark this for quick access!** 📌
