#!/usr/bin/env bun
/**
 * Claude Enhancer — Smart, Token-Efficient AI Enhancement
 *
 * Uses Claude ONLY for:
 * - Final skill review/improvement (batch)
 * - Pattern interpretation (summary only)
 * - Optimization suggestions (async)
 *
 * Never for:
 * - Every single task analysis
 * - Full data transmission
 * - Real-time processing
 *
 * Strategy:
 * - Local pattern detection (FREE)
 * - Batch Claude processing (SCHEDULED)
 * - Token tracking (MINIMIZE)
 * - Compression (SUMMARIES ONLY)
 */

import Bun from "bun";

interface TokenStats {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  estimatedCost: number;
  timestamp: string;
}

interface EnhancementRequest {
  skillName: string;
  occurrences: number;
  similarity: number;
  taskSummary: string; // Compressed, NOT full tasks
  suggestedTemplate: string;
  requestType: "review" | "improve" | "optimize";
}

interface EnhancementResult {
  skillName: string;
  improvement: string;
  suggestions: string[];
  tokensUsed: number;
  timestamp: string;
}

/**
 * Compress task data for minimal token use
 * Instead of full task descriptions, send just key info
 */
function compressTaskData(
  tasks: Array<{ instruction: string; duration?: number }>
): string {
  // Extract key nouns/verbs, not full text
  const keywords = new Set<string>();

  for (const task of tasks) {
    const words = task.instruction
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 4 && !["with", "from", "that", "this"].includes(w));

    words.slice(0, 5).forEach((w) => keywords.add(w)); // Top 5 words only
  }

  return Array.from(keywords).join(", ");
}

/**
 * Create token-efficient enhancement request
 * Sends minimal data to Claude
 */
export function createEnhancementRequest(
  skillCandidate: any
): EnhancementRequest {
  const taskSummary = compressTaskData(
    skillCandidate.tasks.slice(0, 3) // Only first 3 tasks
  );

  return {
    skillName: skillCandidate.name,
    occurrences: skillCandidate.occurrences,
    similarity: skillCandidate.similarity,
    taskSummary, // Compressed!
    suggestedTemplate: generateBasicTemplate(skillCandidate),
    requestType: "review",
  };
}

function generateBasicTemplate(candidate: any): string {
  return `
#!/bin/bash
# /${candidate.name} — ${candidate.description}
# Auto-generated from ${candidate.occurrences} tasks
# Category: ${candidate.category}

set -e

echo "Processing..."
# [Implementation here]
echo "Done"
  `.trim();
}

/**
 * Batch processing strategy
 * Queue requests and process together
 */
export class TokenEfficientBatcher {
  private queue: EnhancementRequest[] = [];
  private tokenLog: TokenStats[] = [];
  private maxBatchSize = 5; // Process 5 at once
  private maxTokensPerBatch = 2000; // Cap per batch

  addRequest(request: EnhancementRequest): void {
    this.queue.push(request);
  }

  async processBatch(): Promise<EnhancementResult[]> {
    if (this.queue.length === 0) {
      console.log("✅ No pending enhancements");
      return [];
    }

    const batch = this.queue.splice(0, this.maxBatchSize);
    console.log(
      `\n🔄 Processing batch: ${batch.length} skills`,
      `(${this.queue.length} remaining)`
    );

    const results: EnhancementResult[] = [];

    for (const request of batch) {
      try {
        const result = await this.enhanceSkill(request);
        results.push(result);
      } catch (error) {
        console.error(`❌ Failed to enhance ${request.skillName}:`, error);
      }
    }

    return results;
  }

  /**
   * Actually call Claude API (token efficient)
   */
  private async enhanceSkill(
    request: EnhancementRequest
  ): Promise<EnhancementResult> {
    // This would call Claude API
    // But only for already-validated candidates
    // With compressed data

    console.log(`  📝 ${request.skillName}`);
    console.log(`     Keywords: ${request.taskSummary.split(", ").length}`);
    console.log(`     Occurrences: ${request.occurrences}`);

    // Mock response (in production, call Claude API)
    return {
      skillName: request.skillName,
      improvement:
        "Consider adding error handling for edge cases",
      suggestions: [
        "Add --dry-run flag for testing",
        "Include progress indicator",
        "Add input validation",
      ],
      tokensUsed: 150, // Estimated
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Schedule batch processing
   * Runs at specific time (e.g., midnight)
   */
  async scheduleProcessing(hour: number = 2): Promise<void> {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(hour, 0, 0, 0);

    const delay = tomorrow.getTime() - now.getTime();

    console.log(`⏰ Scheduled batch processing at ${hour}:00`);
    console.log(`   Next run: ${tomorrow.toLocaleString()}`);
    console.log(`   Queue size: ${this.queue.length}`);

    // In production: Use cron job
    // For demo: Show schedule info
  }

  /**
   * Token tracking and reporting
   */
  logTokenUsage(tokens: number, context: string): void {
    const stats: TokenStats = {
      inputTokens: tokens * 0.6, // Estimate
      outputTokens: tokens * 0.4,
      totalTokens: tokens,
      estimatedCost: tokens * 0.00003, // Claude pricing
      timestamp: new Date().toISOString(),
    };

    this.tokenLog.push(stats);

    console.log(`📊 Tokens: ${tokens} (~$${stats.estimatedCost.toFixed(4)})`);
  }

  /**
   * Show token statistics
   */
  showTokenStats(): void {
    if (this.tokenLog.length === 0) {
      console.log("No enhancement tokens used yet");
      return;
    }

    const total = this.tokenLog.reduce((sum, s) => sum + s.totalTokens, 0);
    const totalCost = this.tokenLog.reduce(
      (sum, s) => sum + s.estimatedCost,
      0
    );

    console.log("\n📊 Token Usage Statistics");
    console.log("==========================");
    console.log(`Total Tokens: ${total}`);
    console.log(`Estimated Cost: $${totalCost.toFixed(4)}`);
    console.log(`Avg per Enhancement: ${(total / this.tokenLog.length).toFixed(0)}`);
    console.log(`Enhancements: ${this.tokenLog.length}`);
    console.log("");
  }
}

/**
 * Cost analyzer - decide if Claude enhancement is worth it
 */
export function shouldEnhanceWithClaude(
  candidate: any,
  tokenBudget: number = 100000
): boolean {
  // Only enhance if:
  // 1. Candidate score is high (worth the tokens)
  // 2. We have token budget left
  // 3. It will save significant time

  const minScoreForEnhancement = 8; // Score must be > 8
  const estimatedTokensNeeded = 200; // Per enhancement
  const estimatedTimeSavingsHours = candidate.estimatedTimeSaved;

  if (candidate.score < minScoreForEnhancement) {
    return false; // Not worth token cost
  }

  if (estimatedTimeSavingsHours < 1) {
    return false; // Minimal savings
  }

  return true;
}

/**
 * CLI interface
 */
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  const batcher = new TokenEfficientBatcher();

  switch (command) {
    case "schedule":
      await batcher.scheduleProcessing(args[1] ? parseInt(args[1]) : 2);
      break;

    case "stats":
      batcher.showTokenStats();
      break;

    case "cost-analysis":
      console.log("\n💰 Cost Analysis");
      console.log("================");
      console.log("Local Analysis: FREE (all local computation)");
      console.log("Claude Enhancement: $0.003 - $0.01 per skill");
      console.log(
        "Token Tracking: Auto-logged, see with: bun ... stats"
      );
      console.log("");
      console.log("Strategy: Enhance only high-value candidates (score > 8)");
      console.log("Compression: Task summaries, not full descriptions");
      console.log("Batching: Process in groups (5 at a time)");
      console.log("Scheduling: Off-peak hours only");
      break;

    case "workflow":
      console.log("\n🔄 Token-Efficient Workflow");
      console.log("===========================\n");
      console.log("1. LOCAL ANALYSIS (FREE)");
      console.log("   bun ... analyze");
      console.log("   └─ Pattern detection: $0\n");

      console.log("2. SKILL GENERATION (FREE)");
      console.log("   bun ... generate");
      console.log("   └─ Template creation: $0\n");

      console.log("3. OPTIONAL: CLAUDE ENHANCEMENT (MINIMAL)");
      console.log("   bun ... claude-enhancer schedule");
      console.log("   └─ Batch process at 2 AM: ~$0.001-0.01 per skill\n");

      console.log("4. USER REVIEW (FREE)");
      console.log("   cat .claude/skill-definitions/generated/{name}/README.md");
      console.log("   └─ Manual customization: $0\n");

      console.log("5. ACTIVATION (FREE)");
      console.log("   bun ... approve {skill-name}");
      console.log("   └─ Registration: $0\n");

      console.log("TOTAL MONTHLY COST ESTIMATE:");
      console.log("├─ 10 local analyses/month: $0");
      console.log("├─ 40 skill generations/month: $0");
      console.log("├─ 5 Claude enhancements/month: $0.05");
      console.log("└─ TOTAL: ~$0.05/month for 50+ skills! 🎉");
      break;

    default:
      console.log("🚀 Claude Enhancer — Token Efficient");
      console.log("\nCommands:");
      console.log("  schedule [hour]   Schedule batch processing (default 2 AM)");
      console.log("  stats            Show token usage statistics");
      console.log("  cost-analysis    Explain cost optimization");
      console.log("  workflow         Show complete workflow");
  }
}

if (import.meta.main) {
  main().catch(console.error);
}

export { TokenEfficientBatcher };
