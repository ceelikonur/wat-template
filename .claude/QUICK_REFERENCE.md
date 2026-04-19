# Self-Improving Skills — Quick Reference

## ⚡ TL;DR

Your template now has a **self-improving skills system** that:
1. **Watches** your completed tasks
2. **Detects** repetitive patterns (3+ similar tasks)
3. **Generates** skill templates automatically
4. **Learns** from usage feedback
5. **Improves** over time

## 🚀 Quick Start (5 minutes)

### 1. Log a Task
Add to `.agents/state.json`:
```json
{
  "id": "task-001",
  "instruction": "Your task description here",
  "status": "COMPLETED"
}
```

### 2. Analyze for Patterns
```bash
bun .agents/skill-builder/orchestrator.ts analyze
```

### 3. Generate Skills
```bash
bun .agents/skill-builder/orchestrator.ts generate
```

### 4. Review
```bash
cat .claude/skill-definitions/generated/{skill-name}/README.md
```

### 5. Approve
```bash
bun .agents/skill-builder/orchestrator.ts approve {skill-name}
```

### 6. Use
```bash
/{skill-name}
```

## 📊 Commands Cheat Sheet

```bash
# Detect patterns in your task history
bun .agents/skill-builder/orchestrator.ts analyze

# Generate skill templates from patterns
bun .agents/skill-builder/orchestrator.ts generate

# Show pending skill approvals
bun .agents/skill-builder/orchestrator.ts approvals

# Activate a skill
bun .agents/skill-builder/orchestrator.ts approve {skill-name}

# System statistics
bun .agents/skill-builder/orchestrator.ts stats

# Show complete workflow
bun .agents/skill-builder/orchestrator.ts workflow

# View all skills
cat .claude/skill-registry.json | jq '.skills'

# View skill effectiveness
cat .claude/skill-registry.json | jq '.statistics'
```

## 📁 Directory Structure

```
.agents/
├── skill-builder/                 # The system
│   ├── analyzer.ts               # Pattern detection
│   ├── generator.ts              # Template creation
│   ├── orchestrator.ts           # CLI coordinator
│   ├── workflow.md               # Detailed docs
│   ├── EXAMPLE.md                # Real example
│   └── ARCHITECTURE.md           # Technical docs
│
├── state.json                    # Task queue (input)
└── task-queue.schema.json        # Task validation

.claude/
├── SKILLS.md                     # Full documentation
├── QUICK_REFERENCE.md            # This file
├── skill-registry.json           # All skills + stats
├── skill-definitions/
│   ├── manual/                   # Your hand-written skills
│   │   └── *.sh
│   └── generated/                # Auto-created skills
│       ├── skill-1/
│       │   ├── skill.sh          # Executable
│       │   ├── metadata.json     # Stats
│       │   └── README.md         # Docs
│       └── skill-2/
│
├── skill-approvals/
│   ├── candidates.json           # Waiting review
│   └── pending.json              # In progress
│
└── memory/
    └── MEMORY.md                 # Project notes
```

## 🎯 How to Use

### Scenario: Repetitive Data Processing

**You notice** you keep doing similar CSV tasks:
```
Feb 1:  "Process CSV with date normalization"
Feb 5:  "Convert CSV format to standard"
Feb 12: "Parse and validate CSV data"
```

**The system detects** this pattern:
```
✅ 3+ similar tasks found
✅ 81% text similarity
✅ Would save ~1 hour
→ Create "process-csv" skill?
```

**You customize** the generated skill:
```bash
# Edit .claude/skill-definitions/generated/process-csv/skill.sh
nano .claude/skill-definitions/generated/process-csv/skill.sh
```

**Then approve**:
```bash
bun .agents/skill-builder/orchestrator.ts approve process-csv
```

**Now next time**:
```bash
/process-csv vendors.csv output.json
# Takes 5 minutes instead of 20!
```

## ⚙️ Configuration

**File**: `.agents/skill-builder/skill-builder.config.json`

Key settings:
```json
{
  "minOccurrences": 3,           // Need 3+ tasks
  "similarityThreshold": 0.7,    // 70% text match
  "timeWindowDays": 30,          // Last month
  "costBenefitMultiplier": 5,    // Save 5x cost
  "autoApprove": false           // Manual review
}
```

### Quick Tuning

**Too many false positives?**
```json
{
  "minOccurrences": 5,
  "similarityThreshold": 0.85
}
```

**Missing patterns?**
```json
{
  "minOccurrences": 2,
  "similarityThreshold": 0.6
}
```

## 💡 Best Practices

### ✅ DO

```
✅ Use clear, descriptive task instructions
   "Process CSV with date normalization"

✅ Tag similar tasks
   { "tags": ["csv", "data-processing"] }

✅ Provide feedback after using a skill
   "rating": 4.5, "feedback": "Add XLS support"

✅ Review generated skills before approval
```

### ❌ DON'T

```
❌ Use vague descriptions
   "do the thing"

❌ Skip skill reviews
   Just auto-approve everything

❌ Force patterns on unique work
   Not everything needs to be a skill

❌ Ignore low ratings
   < 3 stars means something's wrong
```

## 📈 Metrics

### For Each Skill

```json
{
  "usageCount": 5,              // Times executed
  "successRate": 0.95,          // % successful
  "estimatedTimeSaved": 1.5,    // Hours saved
  "rating": 4.5,                // User feedback (1-5)
  "occurrences": 7              // Tasks it replaced
}
```

### System-Wide

```bash
bun .agents/skill-builder/orchestrator.ts stats

# Shows:
# - Total skills
# - Active vs pending
# - Total time saved
# - Average rating
```

## 🔍 Troubleshooting

### Q: Pattern not detected?
**A**: Check the 3 criteria:
- At least 3 similar tasks in last 30 days
- 70%+ text similarity
- Clear, descriptive instructions

**Fix**: Adjust config or improve task descriptions

### Q: Generated skill unhelpful?
**A**:
1. Edit the skill template
2. Rate it low (< 3 stars)
3. Add feedback comment
4. System learns for next time

### Q: Want to prevent a pattern?
**A**: Add to excludePatterns:
```json
{
  "excludePatterns": ["one-time", "unique"]
}
```

## 📚 Documentation

| File | Purpose |
|------|---------|
| `.claude/SKILLS.md` | Complete feature guide |
| `.agents/skill-builder/workflow.md` | Detailed workflow |
| `.agents/skill-builder/EXAMPLE.md` | Real working example |
| `.agents/skill-builder/ARCHITECTURE.md` | Technical design |
| `.claude/memory/MEMORY.md` | Project notes |

## 🎬 Complete Example

```bash
# Day 1: Task completed
cat > .agents/state.json << 'EOF'
{
  "id": "task-001",
  "instruction": "Process customer CSV with date normalization",
  "status": "COMPLETED"
}
EOF

# Day 30: More similar tasks
# ... (repeat 4 more times) ...

# Analysis run
bun .agents/skill-builder/orchestrator.ts analyze
# → Found 1 candidate: process-csv

# Generate
bun .agents/skill-builder/orchestrator.ts generate

# Review
cat .claude/skill-definitions/generated/process-csv/README.md

# Customize (optional)
nano .claude/skill-definitions/generated/process-csv/skill.sh

# Approve
bun .agents/skill-builder/orchestrator.ts approve process-csv

# Use
/process-csv vendors.csv output.json
# ✅ Complete in 5 minutes!
```

## 🚀 Next Steps

1. **Start logging tasks** with clear descriptions
2. **Run analysis** weekly: `bun ... analyze`
3. **Review candidates** as they appear
4. **Customize** generated skills for your workflow
5. **Provide feedback** to improve the system

## 🎯 Key Insight

**The system gets better as you use it:**
- More tasks → Better patterns
- More feedback → Smarter generation
- More usage → Learning data
- Self-improving over time

Your skills system learns from your work! 🧠

---

**Need details?** Read `.claude/SKILLS.md`
**Need examples?** See `.agents/skill-builder/EXAMPLE.md`
**Need architecture?** Check `.agents/skill-builder/ARCHITECTURE.md`
