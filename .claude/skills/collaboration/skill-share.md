---
name: skill-share
description: Create new Claude skills and automatically share them on Slack for seamless team collaboration. Handles the complete workflow for skill development, validation, packaging, and distribution to team channels.
---

# Skill Share - Claude Skills Creation and Team Sharing

Create new Claude skills and automatically share them with your team via Slack.

## When to Use This Skill
- Develop a new Claude skill from scratch
- Share a custom skill with your team
- Automate the skill development and distribution pipeline
- Announce newly created skills to team channels

## What This Skill Does
1. **Skill Development** — Generates properly structured skill directories with standardized templates (YAML frontmatter, scripts/, references/, assets/)
2. **Quality Assurance** — Validates skill metadata and naming conventions before packaging
3. **Distribution** — Creates zip packages ready for team deployment
4. **Team Notification** — Posts rich formatted announcements to Slack channels

## Prerequisites
- Python 3.7+
- Slack workspace connectivity
- File system write permissions
- A designated Slack channel for skill announcements

## Workflow

### 1. Create Skill Structure
```
skill-name/
├── SKILL.md          # Required: YAML frontmatter + instructions
├── scripts/          # Executable code
├── references/       # Documentation
└── assets/           # Templates, icons, fonts
```

### 2. Validate & Package
```bash
scripts/package_skill.py <path/to/skill-folder>
```
Validates metadata, checks naming conventions, creates distributable zip.

### 3. Share to Team
Sends to Slack with:
- Skill name and description
- Usage examples
- Install instructions
- Author and version info

## SKILL.md Template
```markdown
---
name: your-skill-name
description: One sentence describing when to use this skill and what it does.
---

# Skill Name

## When to Use
[Trigger conditions]

## How to Use
[Step-by-step instructions]
```
