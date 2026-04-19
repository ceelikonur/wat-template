import Bun from "bun";
import * as fs from "fs";

interface PatternCandidate {
  name: string;
  category: string;
  description: string;
  similarity: number;
  occurrences: number;
  firstSeen: string;
  lastSeen: string;
  tasks: string[];
  estimatedTimeSaved: number;
  score: number;
}

interface GeneratedSkill {
  id: string;
  name: string;
  category: string;
  description: string;
  occurrences: number;
  generatedAt: string;
  approvalStatus: "pending" | "approved" | "rejected";
  estimatedTimeSaved: number;
  content: string;
}

/**
 * Generate a bash skill template from pattern candidate
 */
function generateSkillTemplate(candidate: PatternCandidate): string {
  const formattedName = candidate.name.replace(/-/g, " ");
  const usage = `/${candidate.name}`;

  return `#!/bin/bash
# ${usage} — ${candidate.description}
#
# Category: ${candidate.category}
# Auto-generated from ${candidate.occurrences} similar tasks
# Generated: $(date)

set -e

echo "🔧 ${formattedName}"
echo "${"=".repeat(40)}"

# Add your implementation here
# This skill was auto-generated from repetitive task patterns

echo "✅ Task completed"
`;
}

/**
 * Generate skill metadata
 */
function generateSkillMetadata(
  candidate: PatternCandidate,
  content: string
): GeneratedSkill {
  return {
    id: `skill-${candidate.name}-${Date.now()}`,
    name: candidate.name,
    category: candidate.category,
    description: candidate.description,
    occurrences: candidate.occurrences,
    generatedAt: new Date().toISOString(),
    approvalStatus: "pending",
    estimatedTimeSaved: candidate.estimatedTimeSaved,
    content,
  };
}

/**
 * Create skill definition
 */
async function createSkillDefinition(
  candidate: PatternCandidate
): Promise<string> {
  const skillContent = generateSkillTemplate(candidate);
  const skillMeta = generateSkillMetadata(candidate, skillContent);

  // Create directory for generated skills
  const skillDir = `.claude/skill-definitions/generated/${candidate.name}`;
  await Bun.write(`${skillDir}/skill.sh`, skillContent);
  await Bun.write(`${skillDir}/metadata.json`, JSON.stringify(skillMeta, null, 2));

  return skillDir;
}

/**
 * Generate documentation for skill
 */
function generateSkillDocs(candidate: PatternCandidate): string {
  return `# Skill: ${candidate.name}

## Overview
${candidate.description}

**Category**: \`${candidate.category}\`
**Generated From**: ${candidate.occurrences} similar tasks
**Estimated Time Saved**: ~${candidate.estimatedTimeSaved.toFixed(1)} hours

## Usage

\`\`\`bash
/${candidate.name}
\`\`\`

## How It Works

This skill was automatically generated from a pattern in your task history. It consolidates the following common steps:

1. Analyze requirements
2. Execute main logic
3. Validate results

## Customization

Edit \`.claude/skill-definitions/generated/${candidate.name}/skill.sh\` to customize behavior.

## Feedback

If you find this skill useful, approve it in the skill registry. If it doesn't fit your workflow, you can reject and regenerate.
`;
}

/**
 * Main generation function
 */
export async function generateSkillsFromCandidates(
  candidatesPath: string
): Promise<{ created: string[]; failed: string[] }> {
  const candidates: PatternCandidate[] = JSON.parse(
    await Bun.file(candidatesPath).text()
  );
  const created: string[] = [];
  const failed: string[] = [];

  for (const candidate of candidates) {
    try {
      const skillDir = await createSkillDefinition(candidate);
      const docsPath = `${skillDir}/README.md`;
      const docs = generateSkillDocs(candidate);

      await Bun.write(docsPath, docs);

      created.push(candidate.name);
      console.log(`✅ Created skill: ${candidate.name}`);
    } catch (error) {
      failed.push(candidate.name);
      console.error(`❌ Failed to create skill: ${candidate.name}`, error);
    }
  }

  return { created, failed };
}

// Main execution
if (import.meta.main) {
  const candidatesPath = ".claude/skill-approvals/candidates.json";

  try {
    const result = await generateSkillsFromCandidates(candidatesPath);
    console.log(`\n📊 Generation Summary`);
    console.log(`Created: ${result.created.length}`);
    console.log(`Failed: ${result.failed.length}`);
  } catch (error) {
    console.error("Generation failed:", error);
    process.exit(1);
  }
}
