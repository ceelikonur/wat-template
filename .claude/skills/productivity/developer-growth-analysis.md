---
name: developer-growth-analysis
description: Analyzes your recent Claude Code chat history to identify coding patterns, development gaps, and areas for improvement, curates relevant learning resources from HackerNews, and automatically sends a personalized growth report to your Slack DMs.
---

# Developer Growth Analysis

This skill provides personalized feedback on your recent coding work by analyzing your Claude Code chat interactions and identifying patterns that reveal strengths and areas for growth.

## When to Use This Skill
- Understand development patterns and habits from recent work
- Identify specific technical gaps or recurring challenges
- Discover which topics would benefit from deeper study
- Get curated learning resources tailored to actual work patterns
- Track improvement areas across recent projects

## What This Skill Does (Six Steps)
1. **Reads Chat History** from `~/.claude/history.jsonl` (past 24-48 hours)
2. **Identifies Development Patterns** (problem types, technologies, challenges, approach)
3. **Detects Improvement Areas** (3-5 specific, evidence-based, actionable areas)
4. **Generates a Personalized Report** (work summary, improvement areas, recommendations)
5. **Finds Learning Resources** via HackerNews (2-3 articles per improvement area)
6. **Sends to Slack DMs** via the `slack_send_dm` MCP tool

## How to Use
```
Analyze my developer growth from my recent chats
Analyze my work from today and suggest areas for improvement
```

## Report Structure
```markdown
# Your Developer Growth Report
**Report Period**: [Date Range]
**Last Updated**: [Timestamp]

## Work Summary
[2-3 paragraphs on projects, technologies, focus areas]

## Improvement Areas (Prioritized)
### 1. [Area Name]
**Why This Matters**: ...
**What I Observed**: [Evidence from chat history]
**Recommendation**: [Concrete steps]
**Time to Skill Up**: [Estimate]

## Strengths Observed
[2-3 bullet points]

## Action Items
[Priority-ordered list]

## Curated Learning Resources
[HackerNews articles per improvement area]
```

## Chat History Format (`~/.claude/history.jsonl`)
Each line contains:
- `display`: The user's message/request
- `project`: The project being worked on
- `timestamp`: Unix timestamp (milliseconds)
- `pastedContents`: Any code or content pasted

## Tips
- Run weekly to track improvement trajectory over time
- Focus on one improvement area at a time for a few days
- Use learning resources as a study guide for actual work patterns
- Revisit the report after a week to see how work patterns change
