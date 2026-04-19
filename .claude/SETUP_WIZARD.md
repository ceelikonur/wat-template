# Skills System Setup Wizard

Interactive setup for optimal configuration based on your workflow.

## 🚀 Quick Start

```bash
bun scripts/setup-skills.ts
```

That's it! The wizard will:
1. Ask your preferences
2. Generate optimized configuration
3. Show next steps

## 📋 What It Asks

### 1. Token Strategy

Choose how you want Claude API usage:

**Option 1: Local Only** ($0/month)
- Pure algorithm, no API calls
- Good for: Testing, budget-conscious

**Option 2: Smart + Token-Efficient** ⭐ RECOMMENDED ($0.03-0.06/month)
- Local analysis + optional Claude enhancement
- Good for: Production with cost control

**Option 3: Full Intelligence** ($0.50-1.00/month)
- Claude helps with everything
- Good for: Maximum quality

### 2. Task Frequency

How often do you log tasks?

**Low**: 1-3 tasks/week → More conservative detection
**Medium**: 5-10 tasks/week → Balanced (typical)
**High**: 20+ tasks/week → More aggressive detection

### 3. Environment

Where will it run?

**Development**: Learning, testing, experimentation
**Production**: Real work, automated workflows

## ⚙️ What Gets Generated

After setup, you'll have:

```
.agents/skill-builder/skill-builder.config.json
├─ Pattern detection settings (minOccurrences, similarity, etc.)
├─ Claude enhancement config (if enabled)
├─ Token budget limits
└─ Environment-specific tuning
```

## 📊 Example Configurations

### Scenario 1: Budget-Conscious Developer

```
Token Strategy: Local Only
Task Frequency: Medium
Environment: Development

→ Generated Config:
  - minOccurrences: 3
  - similarityThreshold: 0.7
  - Claude enhancement: DISABLED
  - Cost: $0.00/month
```

### Scenario 2: Production System (Recommended)

```
Token Strategy: Smart + Token-Efficient
Task Frequency: High
Environment: Production

→ Generated Config:
  - minOccurrences: 4
  - similarityThreshold: 0.7
  - Claude enhancement: ENABLED (batch, compressed)
  - minScoreForEnhancement: 8
  - batchSize: 5
  - Cost: ~$0.05/month
```

### Scenario 3: Premium Quality

```
Token Strategy: Full Intelligence
Task Frequency: Medium
Environment: Production

→ Generated Config:
  - minOccurrences: 3
  - similarityThreshold: 0.7
  - Claude enhancement: ENABLED (comprehensive)
  - minScoreForEnhancement: 5
  - batchSize: 10
  - Cost: ~$0.75/month
```

## 🔄 Changing Configuration Later

Setup wizard just initializes. You can change anytime:

```bash
# Edit directly
nano .agents/skill-builder/skill-builder.config.json

# Run setup wizard again
bun scripts/setup-skills.ts

# View current config
cat .agents/skill-builder/skill-builder.config.json | jq '.'
```

## 📝 Configuration Explained

### Core Settings

```json
{
  "minOccurrences": 3,
  // Need at least N similar tasks to generate skill
  // Lower = catch patterns faster (risky: false positives)
  // Higher = only clear patterns (miss some patterns)

  "similarityThreshold": 0.7,
  // Text similarity needed (0-1, 70% recommended)
  // Lower = broader patterns
  // Higher = exact duplicates only

  "timeWindowDays": 30,
  // Look back N days for patterns
  // Lower = faster adaptation
  // Higher = historical perspective

  "costBenefitMultiplier": 5,
  // Skill must save N×generation cost
  // Lower = generate more skills
  // Higher = only super valuable skills
}
```

### Claude Enhancement

```json
{
  "claudeEnhancement": {
    "enabled": true,
    // Enable Claude API integration?

    "minScoreForEnhancement": 8,
    // Only enhance high-scoring candidates
    // Reduces costs by focusing on ROI-positive skills

    "batchSize": 5,
    // Process N skills per batch
    // Larger = more efficient, less responsive
    // Smaller = more responsive, less efficient

    "maxTokensPerBatch": 2000,
    // Hard limit per batch processing
    // Safety limit to prevent runaway costs

    "scheduleHour": 2,
    // Run at 2 AM (off-peak)
    // Better performance, potential discounts

    "compressionLevel": "high"
    // "high" = keywords only (10x cheaper)
    // "medium" = summaries (5x cheaper)
    // "low" = full data (expensive)
  }
}
```

### Token Budget

```json
{
  "tokenBudget": {
    "monthlyLimit": 10000,
    // Hard cap on tokens per month

    "alertAt": 8000,
    // Warn when 80% of budget used

    "autoDisable": true,
    // Stop Claude calls if limit exceeded?

    "resetDay": 1
    // Reset budget on 1st of month
  }
}
```

## 🎯 Decision Tree

```
START
  ↓
"What's your token budget?"
  ├─ $0 → Local Only
  ├─ ~$0.10/mo → Smart + Efficient ⭐
  └─ >$0.50/mo → Full Intelligence
  ↓
"How many tasks/week?"
  ├─ <5 → Conservative (minOccurrences: 3)
  ├─ 5-10 → Balanced (minOccurrences: 3)
  └─ >10 → Aggressive (minOccurrences: 4)
  ↓
"Production or dev?"
  ├─ Dev → autoDisable: false
  └─ Prod → autoDisable: true
  ↓
GENERATE CONFIG
  ↓
READY TO USE
```

## 💾 Pre-built Templates

Can't answer the questions? Use templates:

### Template: Startup Mode
```bash
bun scripts/setup-skills.ts --preset startup
# Aggressive detection, minimal cost
```

### Template: Enterprise Mode
```bash
bun scripts/setup-skills.ts --preset enterprise
# Conservative, high quality, moderate cost
```

### Template: Learning Mode
```bash
bun scripts/setup-skills.ts --preset learning
# Minimal cost, just testing
```

## ✅ Post-Setup Checklist

After running setup:

- [ ] Verify config was created: `cat .agents/skill-builder/skill-builder.config.json`
- [ ] Review generated settings match your expectations
- [ ] Start logging tasks: Add to `.agents/state.json`
- [ ] Run first analysis: `bun ... analyze`
- [ ] Generate first skills: `bun ... generate`
- [ ] Review and approve skills

## 🔧 Fine-tuning After Setup

### If Getting Too Many Candidates

Increase thresholds:
```json
{
  "minOccurrences": 5,
  "similarityThreshold": 0.8,
  "costBenefitMultiplier": 10
}
```

### If Missing Patterns

Decrease thresholds:
```json
{
  "minOccurrences": 2,
  "similarityThreshold": 0.6,
  "costBenefitMultiplier": 2
}
```

### If Budget Concerns

Reduce Claude usage:
```json
{
  "claudeEnhancement": {
    "minScoreForEnhancement": 10,  // Only top candidates
    "batchSize": 3  // Smaller batches
  }
}
```

## 📞 Help

**Q: Should I run setup multiple times?**
A: Only once for initial config. Edit directly after if needed.

**Q: Can I change token strategy later?**
A: Yes! Modify config, no need to re-run wizard.

**Q: What if I choose wrong?**
A: Easy to change. Just edit the config file or run wizard again.

**Q: Do I have to answer all questions?**
A: Default (⭐ RECOMMENDED) options provided. Just press Enter.

---

## Next Steps

After setup:

1. **Read documentation**
   ```bash
   cat .claude/QUICK_REFERENCE.md
   ```

2. **Start logging tasks**
   ```bash
   # Add to .agents/state.json
   ```

3. **Run analysis**
   ```bash
   bun .agents/skill-builder/orchestrator.ts analyze
   ```

4. **Generate skills**
   ```bash
   bun .agents/skill-builder/orchestrator.ts generate
   ```

5. **Review and approve**
   ```bash
   bun .agents/skill-builder/orchestrator.ts approvals
   bun .agents/skill-builder/orchestrator.ts approve {name}
   ```

Happy skill building! 🎉
