# Self-Improving Skills System

Your WAT template has a **self-improving skills architecture** that automatically detects repetitive tasks and converts them into reusable skills — plus a comprehensive library of **~125 pre-built skills** across 10+ categories.

---

## Overview

The WAT skills ecosystem provides two types of skills:

| Type | Count | Source | Setup |
|------|-------|--------|-------|
| **Independent Skills** | ~47 | Local MCP tools | No extra setup |
| **Enterprise Integrations** | ~78 | WAT API | `WAT_API_KEY` + OAuth |
| **Generated Skills** | ∞ | Auto-detected patterns | User approval |

### Token Tier Reference

| Tier | Tokens | Access Level |
|------|--------|-------------|
| **Free** | 50 | Basic skills — document processing, simple dev tools |
| **Pro** | 100 | Intermediate — data analysis, business tools, creative |
| **Enterprise** | 200 | SaaS integrations, advanced features, priority execution |

---

## Quick Start

### 1️⃣ Log Tasks

Add tasks to `.agents/state.json`:
```json
{
  "task_id": "task-001",
  "instruction": "Process CSV file with date normalization",
  "status": "COMPLETED",
  "created_at": "2026-02-27T10:00:00Z"
}
```

### 2️⃣ Analyze Patterns

```bash
bun .agents/skill-builder/orchestrator.ts analyze
```

System will:
- Scan recent completed tasks
- Find similar instructions
- Calculate repetitiveness score
- Suggest new skills

### 3️⃣ Review Candidates

```bash
bun .agents/skill-builder/orchestrator.ts approvals
```

Check candidate skills and their estimated time savings.

### 4️⃣ Generate Skills

```bash
bun .agents/skill-builder/orchestrator.ts generate
```

Creates:
- Executable skill templates
- Documentation
- Metadata for tracking

### 5️⃣ Approve & Activate

```bash
bun .agents/skill-builder/orchestrator.ts approve process-csv
```

Once approved, use immediately:
```bash
/process-csv
```

---

## Independent Skills Categories

### Document Processing (5 skills)

| Skill | Description |
|-------|------------|
| `/docx` | Generate and manipulate Word documents |
| `/pdf` | Create, merge, split, and annotate PDFs |
| `/pptx` | Generate PowerPoint presentations from content |
| `/xlsx` | Create and process Excel spreadsheets |
| `/markdown-to-epub` | Convert Markdown files to EPUB ebook format |

### Development (13 skills)

| Skill | Description |
|-------|------------|
| `/setup-mcp` | Create a new MCP tool from template |
| `/check-types` | Run TypeScript type checking |
| `/sync-state` | View and update agent watcher state |
| `/scaffold-api` | Generate API route with auth and validation |
| `/scaffold-component` | Create React component with TypeScript props |
| `/db-migrate` | Generate and run database migrations |
| `/seed-data` | Generate seed data for development |
| `/env-validate` | Validate environment variables against .env.example |
| `/generate-types` | Generate TypeScript types from schema |
| `/api-test` | Generate API endpoint tests |
| `/lint-fix` | Run linter and auto-fix issues |
| `/bundle-analyze` | Analyze bundle size and dependencies |
| `/perf-audit` | Run performance audit on routes |

### Data Analysis (4 skills)

| Skill | Description |
|-------|------------|
| `/csv-transform` | Parse, clean, normalize, and export CSV data |
| `/json-transform` | Transform and restructure JSON data |
| `/data-visualize` | Generate charts and visualizations from datasets |
| `/sql-query` | Build and execute SQL queries with safety checks |

### Business & Marketing (5 skills)

| Skill | Description |
|-------|------------|
| `/invoice-generate` | Create professional invoices from templates |
| `/proposal-draft` | Generate business proposals from briefs |
| `/seo-audit` | Analyze pages for SEO improvements |
| `/competitor-analysis` | Research and compare competitor features |
| `/landing-page` | Generate landing page copy and structure |

### Communication & Writing (5 skills)

| Skill | Description |
|-------|------------|
| `/email-draft` | Draft professional emails with templates |
| `/blog-post` | Generate blog posts with SEO optimization |
| `/changelog` | Generate changelogs from git history |
| `/docs-generate` | Auto-generate documentation from code |
| `/translate` | Translate content between languages |

### Creative & Media (7 skills)

| Skill | Description |
|-------|------------|
| `/image-optimize` | Compress and resize images for web |
| `/og-image` | Generate Open Graph social preview images |
| `/favicon-generate` | Create favicon set from source image |
| `/color-palette` | Generate color palettes from brand colors |
| `/icon-search` | Search and download icons from libraries |
| `/placeholder-content` | Generate realistic placeholder content |
| `/svg-optimize` | Optimize and clean SVG files |

### Productivity (6 skills)

| Skill | Description |
|-------|------------|
| `/setup-skills` | Interactive setup wizard for skills system |
| `/task-breakdown` | Break complex tasks into subtasks |
| `/time-estimate` | Estimate effort for development tasks |
| `/standup-report` | Generate standup reports from recent activity |
| `/retrospective` | Create sprint retrospective summaries |
| `/dependency-check` | Check for outdated or vulnerable dependencies |

### Collaboration (3 skills)

| Skill | Description |
|-------|------------|
| `/pr-description` | Generate pull request descriptions from diffs |
| `/code-review` | Perform automated code review with suggestions |
| `/onboarding-guide` | Generate project onboarding docs for new devs |

### Security (4 skills)

| Skill | Description |
|-------|------------|
| `/secret-scan` | Scan codebase for accidentally committed secrets |
| `/rls-audit` | Audit Supabase Row Level Security policies |
| `/auth-check` | Verify authentication flow coverage |
| `/vulnerability-scan` | Check dependencies for known vulnerabilities |

---

## Enterprise Integrations (78+ skills)

Enterprise integrations connect your WAT agent to external SaaS platforms. Each integration provides multiple actions (list, create, update, search, etc.).

> **Setup**: Requires `WAT_API_KEY` in `.env.local` and OAuth connections via `/dashboard/integrations`.

### CRM Integrations

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Salesforce** | 5 | List leads, create opportunities, update contacts, run reports, sync accounts |
| **HubSpot** | 5 | Manage contacts, create deals, track pipelines, log activities, list companies |
| **Pipedrive** | 4 | Manage deals, contacts, activities, pipelines |
| **Close** | 3 | Manage leads, log calls, track sequences |
| **Zoho CRM** | 4 | Manage records, workflows, reports, dashboards |

### Project Management

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Jira** | 5 | Create/update issues, manage sprints, track boards, bulk operations |
| **Linear** | 4 | Create issues, manage cycles, track projects, triage |
| **Asana** | 4 | Manage tasks, projects, sections, track progress |
| **ClickUp** | 4 | Manage tasks, spaces, lists, time tracking |
| **Notion** | 4 | Create/update pages, manage databases, search content |
| **Trello** | 3 | Manage cards, boards, lists |
| **Monday.com** | 3 | Manage items, boards, automations |
| **Basecamp** | 3 | Manage projects, to-dos, message boards |

### Communication Platforms

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Slack** | 4 | Send messages, manage channels, search, reactions |
| **Discord** | 3 | Send messages, manage channels, roles |
| **Microsoft Teams** | 3 | Send messages, manage channels, schedule meetings |
| **Telegram** | 2 | Send messages, manage groups |
| **WhatsApp** | 2 | Send messages via Business API, manage templates |

### Email Services

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Gmail** | 3 | Send/read emails, manage labels, search |
| **Outlook** | 3 | Send/read emails, manage folders, calendar |
| **SendGrid** | 2 | Send transactional emails, manage templates |

### DevOps & Infrastructure

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **GitHub** | 5 | Manage repos, PRs, issues, actions, releases |
| **GitLab** | 4 | Manage repos, merge requests, pipelines, issues |
| **Sentry** | 3 | Track errors, manage releases, resolve issues |
| **Vercel** | 3 | Manage deployments, domains, environment variables |
| **Supabase** | 3 | Manage databases, auth, storage |
| **AWS** | 4 | S3 operations, Lambda management, CloudWatch logs, SES |

### Cloud Storage

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Google Drive** | 3 | Upload/download files, manage folders, search |
| **Dropbox** | 2 | Upload/download files, manage sharing |
| **OneDrive** | 2 | Upload/download files, manage folders |

### Calendar & Scheduling

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Google Calendar** | 3 | Create/list events, manage calendars, check availability |
| **Calendly** | 2 | List event types, manage scheduled events |

### Social Media

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Twitter/X** | 3 | Post tweets, search, manage lists |
| **LinkedIn** | 2 | Post updates, manage company page |
| **Instagram** | 2 | Post content, manage stories |
| **YouTube** | 2 | Upload videos, manage playlists |

### Marketing Platforms

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Mailchimp** | 3 | Manage lists, create campaigns, track analytics |
| **Klaviyo** | 2 | Manage segments, create flows |
| **ActiveCampaign** | 2 | Manage contacts, automations |
| **Brevo** | 2 | Send campaigns, manage contacts |

### Support Platforms

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Zendesk** | 3 | Manage tickets, users, automations |
| **Freshdesk** | 2 | Manage tickets, contacts |

### E-commerce

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Shopify** | 3 | Manage products, orders, inventory |
| **Stripe** | 3 | Create charges, manage subscriptions, track payments |

### Design Tools

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **Figma** | 2 | Export assets, inspect components |
| **Canva** | 2 | Create designs, manage templates |
| **Miro** | 2 | Manage boards, create sticky notes |

### Analytics

| Platform | Skills | Example Actions |
|----------|--------|----------------|
| **PostHog** | 2 | Track events, query analytics |
| **Mixpanel** | 2 | Track events, analyze funnels |
| **Amplitude** | 2 | Track events, manage cohorts |

---

## Token Cost Reference

| Tier | Tokens/Call | Skill Types |
|------|------------|-------------|
| **Free** | 50 | Basic document processing, simple dev tools, generated skills |
| **Pro** | 100 | Data analysis, business tools, creative skills, advanced dev |
| **Enterprise** | 200 | All SaaS integrations, priority execution, bulk operations |

Token costs are deducted from `users.token_balance`. When balance is insufficient, a **402 response** is returned with upgrade actions.

---

## Setup Instructions

### Independent Skills (No Extra Setup)

Independent skills use the project's local MCP pattern and work out of the box:

1. Skills are defined in `.claude/skills/` or `.claude/skill-definitions/generated/`
2. They execute locally via MCP stdio transport
3. No API keys or external accounts needed

### Enterprise Integration Skills

Enterprise skills require external service connections:

1. **Set WAT_API_KEY** in `.env.local`:
   ```
   WAT_API_KEY=your_api_key_here
   ```

2. **Connect OAuth accounts** via `/dashboard/integrations`:
   - Click the integration you want to connect
   - Complete the OAuth flow
   - Tokens are stored encrypted in `user_integrations` table

3. **Use integration skills**:
   ```bash
   /slack-send       # Send a Slack message
   /jira-create      # Create a Jira issue
   /github-pr        # Create a GitHub PR
   ```

> Tokens are encrypted using AES-256 via `src/lib/encryption.ts` and stored per-provider in the `user_integrations` table.

---

## How Pattern Detection Works

### Detection Algorithm

```
Task Queue (30 days)
    ↓
[Group similar instructions]
    ↓
[Calculate similarity score > 70%]
    ↓
[Count occurrences >= 3]
    ↓
[Estimate time saved]
    ↓
[Generate skill score]
    ↓
[Recommend if Score > Threshold]
```

**Skill Score Formula**:
```
Score = (Occurrences × Similarity × Time_Saved) / Generation_Cost
```

### Example: CSV Processing

**Pattern Detected**:
```
Task 1: "Process CSV file with date normalization"        (Jan 20)
Task 2: "Convert CSV to normalized format"                (Jan 27)
Task 3: "Parse and validate CSV data"                     (Feb 03)
Task 4: "Process customer data from CSV"                  (Feb 15)
Task 5: "Normalize CSV dates and export"                  (Feb 25)
```

**Analysis**:
- Occurrences: 5 (> min 3)
- Similarity: 84% (> threshold 70%)
- Time Saved: 80 min - 30 min (generation) = **50 min**
- Score: 12.5 (> threshold 5)

**Result**: `process-csv` skill candidate created

---

## Skill Types

### Manual Skills
Created by you in `.claude/skills/`
```bash
/setup-mcp    # Create MCP tool
/check-types  # TypeScript check
/sync-state   # Update agent state
```

### Generated Skills
Auto-created from task patterns in `.claude/skill-definitions/generated/`

Generated skills:
- Start as **"pending"** status
- Require user approval
- Show time savings and usage count
- Get better with feedback

---

## Customizing Generated Skills

Generated skill structure:
```
.claude/skill-definitions/generated/process-csv/
├── skill.sh           # Implementation (edit here)
├── metadata.json      # Tracking data
└── README.md          # Documentation
```

To customize:
1. Edit `skill.sh`
2. Test the skill
3. Provide feedback in metadata
4. System learns your preferences

## Viewing Your Skills

### All Skills
```bash
cat .claude/skill-registry.json | jq '.skills'
```

### Pending Approvals
```bash
bun .agents/skill-builder/orchestrator.ts approvals
```

### Generated Skills Only
```bash
ls -la .claude/skill-definitions/generated/
```

## Statistics & Insights

```bash
bun .agents/skill-builder/orchestrator.ts stats
```

Shows:
- Total skills available
- Active vs. pending
- Usage frequency
- Average effectiveness rating
- Suggestions for improvements

## Configuration

**File**: `.agents/skill-builder/skill-builder.config.json`

Key settings:
```json
{
  "minOccurrences": 3,
  "similarityThreshold": 0.7,
  "timeWindowDays": 30,
  "costBenefitMultiplier": 5,
  "autoApprove": false
}
```

### Tuning for Your Workflow

**More aggressive** (catch minor patterns):
```json
{
  "minOccurrences": 2,
  "similarityThreshold": 0.6,
  "costBenefitMultiplier": 2
}
```

**More conservative** (only clear patterns):
```json
{
  "minOccurrences": 5,
  "similarityThreshold": 0.85,
  "costBenefitMultiplier": 10
}
```

## Feedback Loop

Each skill tracks:
- **Usage count**: How often used
- **Actual time saved**: Measured per execution
- **User rating**: 1-5 star feedback
- **Failure rate**: When it doesn't work

System uses this to:
1. Refine generated templates
2. Suggest improvements
3. Mark ineffective skills
4. Auto-update based on feedback

## Best Practices

### Do

- **Be descriptive** in task instructions
  ```
  ❌ "process data"
  ✅ "Process CSV file with date normalization and export to JSON"
  ```

- **Tag similar tasks** for grouping
  ```json
  { "instruction": "...", "tags": ["csv", "data-processing"] }
  ```

- **Review generated skills** before approval
  ```bash
  cat .claude/skill-definitions/generated/{skill}/README.md
  ```

- **Rate skills** after use
  ```bash
  # In metadata.json
  "rating": 4.5,
  "feedback": "Useful but needs XLS support"
  ```

### Don't

- Use vague descriptions
- Skip skill reviews
- Ignore metrics — low-rated skills clutter the registry
- Force patterns on one-off unique work

## Troubleshooting

### Q: Why isn't my pattern detected?
**A**: Check minimum requirements:
- At least 3 similar tasks in last 30 days
- 70%+ text similarity
- Clear, descriptive instructions

### Q: Generated skill isn't helpful?
**A**:
1. Edit the skill in `.claude/skill-definitions/generated/{name}/skill.sh`
2. Rate it in metadata: `"rating": 2`
3. Add feedback: `"feedback": "Needs XLS support"`

### Q: How do I prevent a pattern?
**A**: Add to `excludePatterns` in config:
```json
{
  "excludePatterns": ["one-time", "unique", "special case"]
}
```
