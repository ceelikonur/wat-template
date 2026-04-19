---
name: skill-creator
description: Guide for creating effective skills. This skill should be used when users want to create a new skill (or update an existing skill) that extends Claude's capabilities with specialized knowledge, workflows, or tool integrations.
---

# Skill Creator

This skill provides guidance for creating effective skills.

## About Skills

Skills are modular, self-contained packages that extend Claude's capabilities by providing specialized knowledge, workflows, and tools.

### What Skills Provide
1. Specialized workflows
2. Tool integrations
3. Domain expertise
4. Bundled resources

### Anatomy of a Skill
```
skill-name/
├── SKILL.md (required)
│   ├── YAML frontmatter (name, description)
│   └── Markdown instructions
└── Bundled Resources (optional)
    ├── scripts/       - Executable code
    ├── references/    - Documentation loaded into context as needed
    └── assets/        - Files used in output (templates, icons, fonts, etc.)
```

### Progressive Disclosure Design Principle
1. **Metadata** — Always in context (~100 words)
2. **SKILL.md body** — When skill triggers (<5k words)
3. **Bundled resources** — As needed by Claude (Unlimited)

## Skill Creation Process

### Step 1: Understanding the Skill with Concrete Examples
Gather concrete usage examples. Ask clarifying questions like:
- "What functionality should the skill support?"
- "Can you give examples of how this skill would be used?"
- "What would a user say that should trigger this skill?"

### Step 2: Planning the Reusable Skill Contents
For each example, identify what scripts, references, and assets would be helpful when executing workflows repeatedly.

### Step 3: Initializing the Skill
```bash
scripts/init_skill.py <skill-name> --path <output-directory>
```

### Step 4: Edit the Skill
- Start with reusable resources (scripts/, references/, assets/)
- Write SKILL.md using **imperative/infinitive form** (verb-first, objective language)
- Answer: purpose, when to use, how Claude should use it

### Step 5: Packaging
```bash
scripts/package_skill.py <path/to/skill-folder>
# Optional output dir:
scripts/package_skill.py <path/to/skill-folder> ./dist
```
The script validates then packages the skill into a distributable zip.

### Step 6: Iterate
1. Use the skill on real tasks
2. Notice struggles or inefficiencies
3. Update SKILL.md or bundled resources
4. Test again
