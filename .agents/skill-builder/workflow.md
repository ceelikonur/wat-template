# Skill Builder Workflow

## Overview
Automated system that detects repetitive tasks and converts them into reusable skills.

## Workflow Stages

### Stage 1: Task Collection
**Input**: Tasks in `.agents/state.json`
**Duration**: Continuous (background)

Tasks are automatically logged when:
- Status changes to `COMPLETED`
- Execution completes successfully
- Task description is descriptive enough

```
Task Queue → Analysis Pipeline → Pattern Detection
```

### Stage 2: Pattern Analysis (Daily)

**Triggers**:
- Daily scheduled run at midnight
- Manual trigger via `/analyze-skills`

**Process**:
1. Load recent tasks (last 30 days)
2. Group similar tasks by instruction text
3. Calculate similarity scores (70%+ threshold)
4. Count occurrences (3+ required)
5. Estimate time savings
6. Score each candidate

**Output**: `candidates.json` in `.claude/skill-approvals/`

### Stage 3: Skill Generation

For each approved candidate:
1. Create skill directory: `.claude/skill-definitions/generated/{skill-name}/`
2. Generate skill template (`skill.sh`)
3. Generate metadata (`metadata.json`)
4. Generate documentation (`README.md`)

**Skill contains**:
- Bash/TypeScript implementation
- Parameter extraction from task instructions
- Error handling
- Usage documentation

### Stage 4: User Review & Approval

Skills are in `pending` status until approved.

**User can**:
- ✅ Approve → moves to `active`
- ❌ Reject → marked as `archived`
- 🔄 Modify → edit template and re-approve
- 📊 Preview → see estimated time savings

**Approval file**: `.claude/skill-approvals/pending.json`

### Stage 5: Live Skill Registration

Once approved:
1. Skill is registered in `.claude/skill-registry.json`
2. Becomes invocable as `/{skill-name}`
3. Usage tracking begins
4. Feedback loop starts

## Skill Scoring Formula

```
Score = (Occurrences × Similarity × Time_Saved) / Generation_Cost
```

Where:
- **Occurrences**: Number of times pattern detected
- **Similarity**: Text similarity score (0-1)
- **Time_Saved**: Estimated hours saved
- **Generation_Cost**: Effort to create skill (fixed ~30 min)

**Minimum threshold**: Score > 5 before candidate considered

## Example: CSV Processing Skill

### Pattern Detection
```
Task 1: "Process CSV file with date normalization"
Task 2: "Convert CSV to normalized format"
Task 3: "Parse and validate CSV data"
```

**Similarity**: 82%
**Occurrences**: 3
**Time per task**: 20 min
**Total time**: 60 min
**Generation cost**: 30 min
**Score**: ~15 (Strong candidate!)

### Generated Skill
```bash
/process-csv
  - Validate CSV format
  - Extract columns based on pattern
  - Output normalized file
```

## Feedback Loop

Each time skill is used:
1. Track execution
2. Log success/failure
3. Measure actual time saved
4. Gather user feedback
5. Adjust effectiveness rating

**Dashboard**:
```
Skill: process-csv
├─ Usages: 12
├─ Success Rate: 95%
├─ Avg Time Saved: 18 min
├─ User Rating: 4.5/5
└─ Auto-improve suggestions: "Add XLS support"
```

## Improvement Cycle

System continuously improves by:
1. Analyzing skill effectiveness
2. Detecting failures and root causes
3. Collecting usage patterns
4. Suggesting enhancements
5. Auto-updating skill templates

## Configuration Tuning

Adjust detection sensitivity in `.agents/skill-builder/skill-builder.config.json`:

```json
{
  "minOccurrences": 3,           // Increase for stricter filtering
  "similarityThreshold": 0.7,    // Lower = broader patterns
  "timeWindowDays": 30,          // Shorter = faster adaptation
  "costBenefitMultiplier": 5     // Higher = skip marginal skills
}
```

## Integration with WAT Framework

### Task Queue → `.agents/state.json`
```json
{
  "status": "PENDING_CLAUDE",
  "task_id": "task-001",
  "instruction": "Process CSV file with date normalization"
}
```

### Generated Skill → `.claude/skill-definitions/generated/process-csv/`
```
skill.sh          # Executable implementation
metadata.json     # Tracking and stats
README.md        # Documentation
```

### Skill Registry → `.claude/skill-registry.json`
```json
{
  "id": "skill-process-csv",
  "name": "process-csv",
  "type": "generated",
  "status": "active",
  "usageCount": 12,
  "rating": 4.5
}
```

## Best Practices

✅ **Do**:
- Be descriptive in task instructions
- Tag similar tasks consistently
- Rate skills after use
- Review generated skills before approval

❌ **Don't**:
- Use one-time task descriptions for complex operations
- Skip skill reviews
- Ignore effectiveness metrics
- Force pattern detection on unique tasks

## Commands

```bash
# Analyze for new patterns
bun .agents/skill-builder/analyzer.ts

# Generate skills from candidates
bun .agents/skill-builder/generator.ts

# View pending approvals
cat .claude/skill-approvals/pending.json

# Check registry stats
cat .claude/skill-registry.json | jq '.statistics'
```
