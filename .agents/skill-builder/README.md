# Skill Builder — Self-Improving Skills System

Automatic skill generator that detects and creates skills from repetitive task patterns.

## How It Works

```
Task Queue → Pattern Analyzer → Skill Generator → User Review → Live Skill
```

### 1. Task Analysis
- Monitors `.agents/task-queue.json`
- Analyzes task descriptions for patterns
- Scores repetitiveness (0-100)

### 2. Pattern Detection
- **Minimum occurrence**: 3+ similar tasks
- **Time window**: Last 30 days
- **Similarity threshold**: >70% text match
- **Cost-benefit**: Generated skill saves >5 manual repetitions

### 3. Skill Generation
If pattern detected:
1. Extract common parameters
2. Create skill template
3. Generate documentation
4. Request user approval
5. Register in skill registry

### 4. User Review
Generated skills must be approved before going live.
Stored in: `.claude/skill-definitions/generated/`

## Configuration

### `skill-builder.config.json`
```json
{
  "minOccurrences": 3,
  "similarityThreshold": 0.7,
  "timeWindowDays": 30,
  "costBenefitMultiplier": 5,
  "autoApprove": false
}
```

### Skill Scoring Formula
```
Score = (Occurrences × Time_Decay) × Similarity × (Saved_Hours / Generation_Cost)
```

If Score > Threshold → Skill candidate ready for review

## Generated Skills Format

```yaml
name: "process-csv-files"
category: "data"
description: "Process CSV files with configurable transformations"
occurrences: 5
firstSeen: "2026-02-15"
lastSeen: "2026-02-27"
estimatedTimeSaved: 2.5  # hours
approvalStatus: "pending"
```

## Integration Points

- **Task Source**: `.agents/state.json`
- **Skill Registry**: `.claude/skill-registry.json`
- **Generated Skills**: `.claude/skill-definitions/generated/`
- **Approval Queue**: `.claude/skill-approvals/`
