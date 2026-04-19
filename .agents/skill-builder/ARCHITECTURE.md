# Skill Builder Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│           WAT Framework + Self-Improving Skills System          │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐         ┌──────────────────┐
│  Task Queue  │────────▶│  Pattern Analysis│
│              │         │                  │
│ .agents/     │         │ - Similarity     │
│ state.json   │         │ - Frequency      │
└──────────────┘         │ - Time savings   │
       ▲                 └──────────────────┘
       │                         │
       │                         ▼
  Log tasks            ┌──────────────────┐
  + status             │  Skill Candidates│
  + completion         │                  │
                       │ .claude/skill-   │
                       │ approvals/       │
                       │ candidates.json  │
                       └──────────────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │ Skill Generation   │
                    │                    │
                    │ - Template create  │
                    │ - Docs generate    │
                    │ - Metadata track   │
                    └────────────────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │  Skill Definition  │
                    │                    │
                    │ .claude/skill-     │
                    │ definitions/       │
                    │ generated/         │
                    └────────────────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │  User Review &     │
                    │  Customization     │
                    │                    │
                    │ - Edit skill.sh    │
                    │ - Update metadata  │
                    │ - Approve/reject   │
                    └────────────────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │  Skill Registry    │
                    │                    │
                    │ .claude/skill-     │
                    │ registry.json      │
                    │                    │
                    │ [Status: ACTIVE]   │
                    └────────────────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │   Live Usage       │
                    │                    │
                    │   /{skill-name}    │
                    │                    │
                    │ Track metrics:     │
                    │ - Executions       │
                    │ - Time saved       │
                    │ - Success rate     │
                    │ - User rating      │
                    └────────────────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │ Feedback Loop      │
                    │                    │
                    │ - Collect usage    │
                    │ - Measure impact   │
                    │ - Gather feedback  │
                    │ - Suggest improve- │
                    │   ments            │
                    └────────────────────┘
                               │
                               └──────────────────┐
                                                  │
                                    ┌─────────────▼──┐
                                    │ Skill Learning │
                                    │ Cycle          │
                                    │                │
                                    │ - Better       │
                                    │   templates    │
                                    │ - Auto-update  │
                                    │ - Refinement   │
                                    └────────────────┘
```

## Component Details

### 1. Task Queue (`.agents/state.json`)

**Input Layer** — Where work begins

```typescript
interface Task {
  id: string
  instruction: string              // What needs to be done
  created_at: string              // ISO timestamp
  status: "COMPLETED" | "FAILED"  // Task result
  duration_seconds?: number        // For optimization
  category?: string               // Optional hint
  tags?: string[]                 // For grouping
}
```

**Tasks flow in from**:
- Agent watcher completions
- Manual CLI submissions
- External job queues
- API endpoints

### 2. Pattern Analyzer (`analyzer.ts`)

**Intelligence Layer** — Detects repetitive patterns

```typescript
analyzePatterns(tasksPath, configPath)
  ├─ Load recent tasks (30 days)
  ├─ Filter completed only
  ├─ Group by similarity (>70%)
  ├─ Count occurrences (≥3)
  ├─ Estimate time savings
  ├─ Calculate skill score
  └─ Return candidates (Score > 5)
```

**Algorithm**:
```
Similarity(taskA, taskB) = EditDistance(taskA, taskB) / Max(length)
Score = Occurrences × Similarity × TimeSaved / GenerationCost
```

### 3. Skill Generator (`generator.ts`)

**Creation Layer** — Builds skill templates

```typescript
generateSkillsFromCandidates(candidatesPath)
  └─ For each candidate:
     ├─ Create directory structure
     ├─ Generate skill.sh template
     ├─ Create metadata.json
     ├─ Write README.md docs
     └─ Return created skills
```

**Generated Files**:
```
.claude/skill-definitions/generated/{skill-name}/
├── skill.sh          # #!/bin/bash executable
├── metadata.json     # Tracking & stats
└── README.md         # User documentation
```

### 4. Skill Registry (`.claude/skill-registry.json`)

**Tracking Layer** — Central inventory

```json
{
  "skills": [
    {
      "id": "skill-process-csv-...",
      "name": "process-csv",
      "type": "generated",
      "status": "active",
      "usageCount": 5,
      "rating": 4.5,
      "successRate": 95,
      "createdAt": "2026-02-27",
      "estimatedTimeSaved": 1.167
    }
  ],
  "statistics": {
    "totalSkills": 10,
    "activeSkills": 8,
    "generatedSkills": 5,
    "totalUsage": 47
  }
}
```

**Transitions**:
```
[Generated] ──▶ [Pending] ──(user approval)──▶ [Active] ──▶ [Retired]
```

### 5. Orchestrator (`orchestrator.ts`)

**Coordinator** — CLI interface

```bash
analyze    # Run pattern detection
generate   # Create skill templates
approvals  # Show pending reviews
approve    # Activate a skill
stats      # Show system health
workflow   # Display complete workflow
```

### 6. Configuration (`skill-builder.config.json`)

**Settings** — Tune detection sensitivity

```json
{
  "minOccurrences": 3,           // Minimum task count
  "similarityThreshold": 0.7,    // Text match ≥70%
  "timeWindowDays": 30,          // Look-back period
  "costBenefitMultiplier": 5,    // Must save 5x cost
  "autoApprove": false           // Manual review required
}
```

**Tuning guide**:
- **More aggressive**: Lower thresholds, shorter window
- **More conservative**: Higher thresholds, longer window

## Data Flow

### Input: Task Completion

```
Task completes in agent watcher
       │
       ▼
Task written to .agents/state.json
  {
    "id": "task-001",
    "instruction": "Process CSV with date normalization",
    "status": "COMPLETED",
    "duration_seconds": 1200
  }
       │
       ▼
[Ready for analysis on next cycle]
```

### Processing: Pattern Detection

```
Analyzer reads .agents/state.json
       │
       ├─ Load tasks from last 30 days
       ├─ Filter: status == COMPLETED
       ├─ Group by similarity (Levenshtein distance)
       ├─ Count: Must have ≥3 occurrences
       ├─ Score: Must be > 5
       │
       ▼
Generate candidates.json
  [
    {
      "name": "process-csv",
      "occurrences": 5,
      "similarity": 0.81,
      "score": 18.5
    }
  ]
```

### Output: Skill Creation

```
Generator reads candidates.json
       │
       ├─ Create directory
       ├─ Generate skill.sh template
       ├─ Create metadata.json
       ├─ Write README.md
       │
       ▼
Ready for user review:
.claude/skill-definitions/generated/process-csv/
├── skill.sh (executable)
├── metadata.json (tracking)
└── README.md (docs)
```

### Activation: User Approval

```
User reviews skill
       │
       ├─ Read README.md
       ├─ Optionally edit skill.sh
       ├─ Run approval command
       │
       ▼
Skill registered and active
       │
       ├─ Added to .claude/skill-registry.json
       ├─ Status: "active"
       ├─ Becomes available: /process-csv
       │
       ▼
Ready for use!
```

### Feedback: Usage Tracking

```
User executes skill: /process-csv
       │
       ├─ Execution begins
       ├─ Time stamp start
       │
       ▼
Skill completes
       │
       ├─ Calculate execution time
       ├─ Compare to original task time
       ├─ Determine time saved
       ├─ Update usageCount
       ├─ Track success/failure
       │
       ▼
User provides feedback
       │
       ├─ Rating (1-5 stars)
       ├─ Comments/suggestions
       ├─ Feature requests
       │
       ▼
Metrics updated in registry
       │
       ├─ "usageCount": 6
       ├─ "rating": 4.5
       ├─ "successRate": 95
       ├─ "actualTimeSaved": 75
       │
       ▼
[System learns for next generation]
```

## Integration Points

### With WAT Framework

```
.agents/workflows/              ◀─── Manual SOPs
         │
         ├─── Executed by agent watcher
         │
.agents/state.json              ◀─── Task queue
         │
         ├─── Analyzed by skill builder
         │
.claude/skill-definitions/      ◀─── Generated skills
         │
         ├─── Registered in skill registry
         │
.claude/skills/                 ◀─── Manual skills
         │
         └─▶ User invokes: /skill-name
```

### With Claude CLI

```
Claude Code Environment
├─ .claude/config.json
├─ .claude/keybindings.json
├─ .claude/memory/MEMORY.md
│
└─ .claude/skill-definitions/
   ├─ /setup-mcp (manual)
   ├─ /check-types (manual)
   ├─ /sync-state (manual)
   └─ /process-csv (generated)
```

## Performance Characteristics

### Analysis Phase
- **Frequency**: Daily (configurable)
- **Duration**: ~100ms per 1000 tasks
- **Memory**: <100MB for typical workload
- **I/O**: Sequential file reads

### Generation Phase
- **Duration**: ~50ms per skill
- **Parallelizable**: Yes (batch generation)
- **Storage**: ~10KB per skill template

### Runtime
- **Skill execution**: Depends on implementation
- **Tracking overhead**: <1% of execution time
- **Memory per skill**: <5MB

## Extensibility

### Custom Analyzers

```typescript
// In analyzer.ts
function categorizeTask(instruction: string): string {
  // Add domain-specific categorization
  if (instruction.includes("blockchain")) return "web3"
  if (instruction.includes("graphql")) return "api"
}
```

### Custom Generators

```typescript
// In generator.ts
function generateSkillTemplate(candidate): string {
  // Language-specific or domain-specific templates
  if (candidate.category === "python") {
    return `#!/usr/bin/env python3\n...`
  }
}
```

### Custom Feedback

```json
// In metadata.json
{
  "customMetrics": {
    "accuracy": 0.95,
    "latency_ms": 250,
    "costPerExecution": 0.05
  }
}
```

## Monitoring & Observability

### Key Metrics

```javascript
{
  // Skill Builder Health
  "analysisLastRun": "2026-02-27T15:00:00Z",
  "analysisDuration_ms": 245,
  "tasksAnalyzed": 47,
  "candidatesFound": 3,

  // Registry Health
  "totalSkills": 10,
  "activeSkills": 8,
  "generatedSkills": 5,
  "pendingApprovals": 1,

  // Usage Metrics
  "totalExecutions": 47,
  "averageSuccessRate": 0.94,
  "totalTimeSaved": 235,  // minutes
  "averageRating": 4.3
}
```

### Dashboard Query

```bash
cat .claude/skill-registry.json | \
  jq '{
    stats: .statistics,
    pending: .pendingApprovals,
    topSkills: .skills | sort_by(-.usageCount) | .[0:5]
  }'
```

## Failure Modes & Recovery

### Issue: Low Detection Rate

**Problem**: Not finding expected patterns
**Cause**: Thresholds too high, descriptions too varied
**Recovery**:
```json
{
  "minOccurrences": 2,
  "similarityThreshold": 0.6
}
```

### Issue: False Positives

**Problem**: Detecting non-repetitive patterns
**Cause**: Thresholds too low
**Recovery**:
```json
{
  "minOccurrences": 5,
  "similarityThreshold": 0.85
}
```

### Issue: Skill Generation Fails

**Problem**: skill.sh not executable
**Cause**: Permissions not set
**Recovery**:
```bash
chmod +x .claude/skill-definitions/generated/{name}/skill.sh
```

## Future Enhancements

- [ ] Machine learning for pattern optimization
- [ ] Cross-project skill sharing
- [ ] Automated skill composition
- [ ] A/B testing generated variations
- [ ] Skill versioning and rollback
- [ ] Integration with CI/CD pipelines
- [ ] Web dashboard for skill management
- [ ] Slack notifications for new candidates
