import Bun from "bun";
import * as fs from "fs";
import * as path from "path";

interface Task {
  id: string;
  instruction: string;
  created_at: string;
  status: "COMPLETED" | "FAILED" | "PENDING";
  result?: string;
}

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

interface Config {
  minOccurrences: number;
  similarityThreshold: number;
  timeWindowDays: number;
  costBenefitMultiplier: number;
  excludePatterns: string[];
}

// Levenshtein distance for string similarity
function similarity(str1: string, str2: string): number {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
  if (longer.length === 0) return 1;
  const editDistance = getEditDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
}

function getEditDistance(longer: string, shorter: string): number {
  const costs: number[] = [];
  for (let i = 0; i <= longer.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= shorter.length; j++) {
      if (i === 0) {
        costs[j] = j;
      } else if (j > 0) {
        let newValue = costs[j - 1];
        if (longer.charAt(i - 1) !== shorter.charAt(j - 1)) {
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
        }
        costs[j - 1] = lastValue;
        lastValue = newValue;
      }
    }
    if (i > 0) costs[shorter.length] = lastValue;
  }
  return costs[shorter.length];
}

// Extract keywords from task
function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 3);
  return [...new Set(words)];
}

// Group similar tasks
function groupSimilarTasks(
  tasks: Task[],
  threshold: number
): Task[][] {
  const groups: Task[][] = [];
  const used = new Set<string>();

  for (const task of tasks) {
    if (used.has(task.id)) continue;

    const group = [task];
    used.add(task.id);

    for (const other of tasks) {
      if (!used.has(other.id)) {
        const sim = similarity(task.instruction, other.instruction);
        if (sim >= threshold) {
          group.push(other);
          used.add(other.id);
        }
      }
    }

    if (group.length >= 2) {
      groups.push(group);
    }
  }

  return groups;
}

// Analyze tasks and detect patterns
export async function analyzePatterns(
  tasksPath: string,
  configPath: string
): Promise<PatternCandidate[]> {
  const config: Config = JSON.parse(await Bun.file(configPath).text());

  // Load task queue
  let tasks: Task[] = [];
  try {
    const taskData = JSON.parse(await Bun.file(tasksPath).text());
    tasks = Array.isArray(taskData) ? taskData : [taskData];
  } catch {
    console.warn("No tasks found");
    return [];
  }

  // Filter recent and completed tasks
  const now = new Date();
  const recentTasks = tasks.filter((t) => {
    const taskDate = new Date(t.created_at);
    const daysDiff = (now.getTime() - taskDate.getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= config.timeWindowDays && t.status === "COMPLETED";
  });

  if (recentTasks.length < config.minOccurrences) {
    return [];
  }

  // Group similar tasks
  const groups = groupSimilarTasks(recentTasks, config.similarityThreshold);

  // Create candidates from groups
  const candidates: PatternCandidate[] = groups
    .filter((group) => group.length >= config.minOccurrences)
    .map((group) => {
      const avgSimilarity =
        group.reduce((sum, _, i) => {
          if (i === 0) return 0;
          return sum + similarity(group[0].instruction, group[i].instruction);
        }, 0) / Math.max(group.length - 1, 1);

      const firstTask = group.sort(
        (a, b) =>
          new Date(a.created_at).getTime() -
          new Date(b.created_at).getTime()
      )[0];
      const lastTask = group[group.length - 1];

      const skillName = generateSkillName(group[0].instruction);
      const estimatedMinutesPerTask = 15; // assume each task takes ~15 min without skill
      const generationCostMinutes = 30; // assume generating skill takes 30 min

      const timeSaved =
        ((group.length * estimatedMinutesPerTask - generationCostMinutes) / 60) *
        config.costBenefitMultiplier;

      const score =
        group.length *
        avgSimilarity *
        Math.max(timeSaved, 0) *
        (1 - config.timeWindowDays / 30);

      return {
        name: skillName,
        category: categorizeTask(group[0].instruction),
        description: generateDescription(group[0].instruction, group.length),
        similarity: avgSimilarity,
        occurrences: group.length,
        firstSeen: firstTask.created_at,
        lastSeen: lastTask.created_at,
        tasks: group.map((t) => t.id),
        estimatedTimeSaved: timeSaved,
        score,
      };
    })
    .filter((c) => {
      // Exclude false positives
      const excludeMatch = config.excludePatterns.some((p) =>
        c.description.toLowerCase().includes(p.toLowerCase())
      );
      return !excludeMatch && c.score > 5; // Arbitrary minimum score
    });

  return candidates.sort((a, b) => b.score - a.score);
}

function generateSkillName(taskInstruction: string): string {
  const words = taskInstruction
    .split(/\s+/)
    .slice(0, 3)
    .map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""));
  return words.join("-");
}

function categorizeTask(instruction: string): string {
  const lower = instruction.toLowerCase();

  if (lower.includes("database") || lower.includes("sql")) return "database";
  if (lower.includes("test") || lower.includes("test")) return "testing";
  if (lower.includes("deploy") || lower.includes("build")) return "deployment";
  if (lower.includes("api")) return "api";
  if (
    lower.includes("csv") ||
    lower.includes("json") ||
    lower.includes("data")
  )
    return "data-processing";
  if (
    lower.includes("document") ||
    lower.includes("markdown") ||
    lower.includes("readme")
  )
    return "documentation";
  if (lower.includes("code") || lower.includes("function")) return "code-generation";
  if (lower.includes("file") || lower.includes("format")) return "file-handling";
  if (lower.includes("security") || lower.includes("encrypt"))
    return "security";
  if (lower.includes("performance") || lower.includes("optimize"))
    return "optimization";

  return "general";
}

function generateDescription(
  instruction: string,
  occurrences: number
): string {
  // Extract first 100 chars and clean up
  let desc = instruction.substring(0, 100).split("\n")[0];
  if (!desc.endsWith(".")) desc += ".";
  return desc;
}

// Main execution
if (import.meta.main) {
  const tasksPath = ".agents/state.json";
  const configPath = ".agents/skill-builder/skill-builder.config.json";

  const candidates = await analyzePatterns(tasksPath, configPath);

  console.log("📊 Pattern Analysis Results");
  console.log("==========================\n");

  if (candidates.length === 0) {
    console.log("✅ No repetitive patterns detected yet.");
  } else {
    candidates.forEach((c, i) => {
      console.log(`${i + 1}. ${c.name}`);
      console.log(`   Category: ${c.category}`);
      console.log(`   Occurrences: ${c.occurrences}`);
      console.log(`   Similarity: ${(c.similarity * 100).toFixed(1)}%`);
      console.log(`   Time Saved: ~${c.estimatedTimeSaved.toFixed(1)}h`);
      console.log(`   Score: ${c.score.toFixed(2)}`);
      console.log("");
    });
  }

  // Save results for review
  const outputPath = ".claude/skill-approvals/candidates.json";
  await Bun.write(outputPath, JSON.stringify(candidates, null, 2));
  console.log(`\n💾 Candidates saved to: ${outputPath}`);
}

export { PatternCandidate };
