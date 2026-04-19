# Skill Builder — Live Example

Complete walkthrough showing how the self-improving skills system works in practice.

## Scenario

You're building a data pipeline that frequently processes CSV files. Over a month, you complete these tasks:

### Week 1: Initial Tasks

**2026-02-01** — Task 1
```
Instruction: "Process customer CSV file with date normalization and export to JSON"
Status: COMPLETED
Duration: 22 minutes
```

**2026-02-05** — Task 2
```
Instruction: "Convert raw CSV data format to standard structure with date validation"
Status: COMPLETED
Duration: 18 minutes
```

### Week 2: More Similar Work

**2026-02-12** — Task 3
```
Instruction: "Process sales CSV with date normalization"
Status: COMPLETED
Duration: 20 minutes
```

**2026-02-16** — Task 4
```
Instruction: "CSV data processing with date field normalization"
Status: COMPLETED
Duration: 19 minutes
```

### Week 4: Pattern Emerges

**2026-02-27** — Task 5
```
Instruction: "Parse and normalize CSV dates for export"
Status: COMPLETED
Duration: 21 minutes
```

## Skill Builder Detects Pattern

### Step 1: Analysis

```bash
$ bun .agents/skill-builder/orchestrator.ts analyze

🔍 Starting Pattern Analysis...

✅ Analysis complete
   Found 2 skill candidates
```

### System Analysis

```
Analyzing 5 tasks from last 30 days...

Group 1: CSV + Date Processing
├─ Task 1: "Process customer CSV file with date normalization..."
├─ Task 2: "Convert raw CSV data format to standard..."
├─ Task 3: "Process sales CSV with date normalization"
├─ Task 4: "CSV data processing with date field..."
└─ Task 5: "Parse and normalize CSV dates for export"

Statistics:
├─ Occurrences: 5 ✅ (threshold: 3)
├─ Similarity: 81.2% ✅ (threshold: 70%)
├─ Time per task: ~20 min
├─ Total time spent: 100 min
├─ Generation cost: 30 min
├─ Time saved: 70 min
├─ Score: 18.5 ✅ (threshold: 5)
└─ Status: STRONG CANDIDATE
```

### Candidate Generated

**File**: `.claude/skill-approvals/candidates.json`
```json
[
  {
    "name": "process-csv",
    "category": "data-processing",
    "description": "Process customer CSV file with date normalization and export to JSON",
    "similarity": 0.812,
    "occurrences": 5,
    "firstSeen": "2026-02-01T10:00:00Z",
    "lastSeen": "2026-02-27T14:30:00Z",
    "tasks": ["task-1", "task-2", "task-3", "task-4", "task-5"],
    "estimatedTimeSaved": 1.167,
    "score": 18.5
  }
]
```

## Step 2: Generate Skill Template

```bash
$ bun .agents/skill-builder/orchestrator.ts generate

🛠️  Generating Skills from Candidates...

✅ Skills generated
   Created: 1
   Failed: 0
```

### Generated Files

**`.claude/skill-definitions/generated/process-csv/skill.sh`**
```bash
#!/bin/bash
# /process-csv — Process customer CSV file with date normalization and export to JSON
#
# Category: data-processing
# Auto-generated from 5 similar tasks
# Generated: 2026-02-27

set -e

echo "🔧 process csv"
echo "========================================"

# Add your implementation here
# This skill was auto-generated from repetitive task patterns

echo "✅ Task completed"
```

**`.claude/skill-definitions/generated/process-csv/metadata.json`**
```json
{
  "id": "skill-process-csv-1740654000000",
  "name": "process-csv",
  "category": "data-processing",
  "description": "Process customer CSV file with date normalization and export to JSON",
  "occurrences": 5,
  "generatedAt": "2026-02-27T15:00:00Z",
  "approvalStatus": "pending",
  "estimatedTimeSaved": 1.167,
  "content": "#!/bin/bash\n# /process-csv — Process customer CSV..."
}
```

**`.claude/skill-definitions/generated/process-csv/README.md`**
```markdown
# Skill: process-csv

## Overview
Process customer CSV file with date normalization and export to JSON

**Category**: `data-processing`
**Generated From**: 5 similar tasks
**Estimated Time Saved**: ~1.17 hours

## Usage

```bash
/process-csv
```

## How It Works

This skill was automatically generated from a pattern in your task history. It consolidates the following common steps:

1. Analyze requirements
2. Execute main logic
3. Validate results

## Customization

Edit `.claude/skill-definitions/generated/process-csv/skill.sh` to customize behavior.
```

## Step 3: User Reviews and Customizes

```bash
$ bun .agents/skill-builder/orchestrator.ts approvals

📋 Pending Skill Approvals

   1 skills awaiting review

   • process-csv
     Category: data-processing
     Time Saved: ~1.17h
     Occurrences: 5

💡 To review: cat .claude/skill-definitions/generated/process-csv/README.md
✅ To approve: bun ./orchestrator.ts approve process-csv
```

### User Customizes

Edit `.claude/skill-definitions/generated/process-csv/skill.sh`:

```bash
#!/bin/bash
# /process-csv — Process CSV with date normalization

set -e

CSV_FILE="${1:?CSV file path required}"
OUTPUT_FILE="${2:-output.json}"

echo "🔧 Processing CSV: $CSV_FILE"

# Validate file exists
if [ ! -f "$CSV_FILE" ]; then
    echo "❌ File not found: $CSV_FILE"
    exit 1
fi

# Process CSV with date normalization
echo "📊 Normalizing dates..."
npx tsx scripts/normalize-csv.ts "$CSV_FILE" --format ISO

# Convert to JSON
echo "📝 Converting to JSON..."
npx csv-to-json "$CSV_FILE" -o "$OUTPUT_FILE"

# Validate output
if [ ! -f "$OUTPUT_FILE" ]; then
    echo "❌ Output file not created"
    exit 1
fi

echo "✅ Successfully processed: $OUTPUT_FILE"
echo "   Rows: $(wc -l < "$OUTPUT_FILE")"
```

## Step 4: Approve Skill

```bash
$ bun .agents/skill-builder/orchestrator.ts approve process-csv

✅ Skill approved: process-csv
   Use with: /process-csv
```

### Skill Registered

**`.claude/skill-registry.json`** updated:
```json
{
  "version": "1.0",
  "skills": [
    // ... existing skills ...
    {
      "id": "skill-process-csv-1740654000000",
      "name": "process-csv",
      "type": "generated",
      "category": "data-processing",
      "description": "Process customer CSV file with date normalization and export to JSON",
      "status": "active",
      "path": ".claude/skill-definitions/generated/process-csv/skill.sh",
      "createdAt": "2026-02-27",
      "usageCount": 0,
      "rating": null,
      "estimatedTimeSaved": 1.167,
      "occurrences": 5
    }
  ]
}
```

## Step 5: Use the Skill

### Next Day: Task 6 Arrives

**2026-02-28** — Task 6
```
Instruction: "Process vendor CSV with date normalization"
```

**User runs**:
```bash
$ /process-csv vendor-data.csv output.json

🔧 Processing CSV: vendor-data.csv
📊 Normalizing dates...
📝 Converting to JSON...
✅ Successfully processed: output.json
   Rows: 1,250
```

**Time taken**: 5 minutes (vs. 20 minutes before)
**Time saved**: 15 minutes! ⏱️

### Usage Tracked Automatically

Metadata updated:
```json
{
  "id": "skill-process-csv-1740654000000",
  "name": "process-csv",
  "usageCount": 1,
  "lastUsedAt": "2026-02-28T09:15:00Z",
  "executionTime": 5,
  "actualTimeSaved": 15,
  "successRate": 100
}
```

## Step 6: Feedback Loop

### User Rates the Skill

After using successfully:
```json
{
  "rating": 4.5,
  "feedback": "Works great! Suggestion: add XLS support"
}
```

### System Learns

- ✅ Usage count increased
- ✅ Success rate tracked
- ⭐ Rating recorded
- 💡 Feedback noted
- 📈 Effectiveness metrics updated

### Next Analysis Cycle

When skill builder runs again:
```
Analyzing skill effectiveness...

Skill: process-csv
├─ Usages: 3 in last week
├─ Success Rate: 95%
├─ Actual Time Saved: 42 min
├─ User Rating: 4.5/5 ⭐
└─ Suggested Enhancement: "Add XLS support"
```

## Continuous Improvement

### Week 5+: Usage Patterns

As you continue using the skill:

```
Task 7: Process CSV (/process-csv) — 5 min ✅
Task 8: Process CSV (/process-csv) — 5 min ✅
Task 9: Process CSV (/process-csv) — 4 min ✅ (improved!)
Task 10: Process CSV (variant) → New pattern detected!
```

### New Pattern: Excel Files

System notices you're also processing XLS files:
```
Pattern: "Process XLS with normalization"
Occurrences: 3
Score: 12.1

Suggestion: Generate /process-spreadsheet skill?
```

## Complete Timeline

```
Feb 1   ├─ Task: Process CSV
Feb 5   ├─ Task: Process CSV (similar)
Feb 12  ├─ Task: Process CSV (similar)
Feb 16  ├─ Task: Process CSV (similar)
Feb 27  ├─ Task: Process CSV (similar)
        │
        ├─ [Skill Builder Analyzes]
        ├─ [Generates process-csv candidate]
        ├─ [User reviews & customizes]
        │
Feb 28  ├─ Task: Process CSV (/process-csv) — 5 min ✅
Mar 1   ├─ Task: Process CSV (/process-csv) — 5 min ✅
Mar 3   ├─ Task: Process CSV (/process-csv) — 4 min ✅
Mar 5   ├─ [User rates skill: 4.5/5]
        │
        └─ Dashboard shows: 75 min saved in 1 week!
```

## Key Metrics

### Before Skill
- Average task time: 20 minutes
- Tasks per week: 1-2
- Manual process: Error-prone

### After Skill
- Average task time: 5 minutes
- Task completion: Automated
- Consistency: 95% success rate

### ROI
- **Generated in**: 30 minutes
- **Time saved**: 75+ minutes/week
- **ROI**: ~15 times (2.5x payoff in first week!)

---

## Real-World Notes

This example shows:
1. ✅ **Pattern Detection** working in practice
2. ✅ **Customization** for your specific needs
3. ✅ **Feedback Loop** improving the system
4. ✅ **Continuous Learning** finding new patterns
5. ✅ **Measurable Impact** on productivity

Your self-improving skills system is now live and learning! 🚀
