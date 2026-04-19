#!/usr/bin/env bun
/**
 * Skill Builder Orchestrator
 *
 * Coordinates the entire self-improving skills workflow:
 * 1. Analyze task patterns
 * 2. Generate skill candidates
 * 3. Queue for user approval
 * 4. Register approved skills
 * 5. Track usage and effectiveness
 */

import Bun from "bun";
import * as fs from "fs";
import * as path from "path";

interface AnalysisReport {
  timestamp: string;
  tasksAnalyzed: number;
  candidatesFound: number;
  candidates: Array<{
    name: string;
    occurrences: number;
    score: number;
    estimatedTimeSaved: number;
  }>;
}

class SkillBuilderOrchestrator {
  private configPath = ".agents/skill-builder/skill-builder.config.json";
  private tasksPath = ".agents/state.json";
  private registryPath = ".claude/skill-registry.json";
  private approvalsDir = ".claude/skill-approvals";
  private generatedDir = ".claude/skill-definitions/generated";

  async initialize() {
    // Ensure directories exist
    const dirs = [this.approvalsDir, this.generatedDir];
    for (const dir of dirs) {
      try {
        await Bun.write(`${dir}/.keep`, "");
      } catch {
        // Directory exists
      }
    }
  }

  /**
   * Run full analysis workflow
   */
  async runAnalysis(): Promise<AnalysisReport> {
    console.log("🔍 Starting Pattern Analysis...\n");

    try {
      // Step 1: Analyze patterns
      const { analyzePatterns } = await import("./analyzer.ts");
      const candidates = await analyzePatterns(
        this.tasksPath,
        this.configPath
      );

      // Step 2: Save candidates for review
      const candidatesPath = `${this.approvalsDir}/candidates.json`;
      await Bun.write(candidatesPath, JSON.stringify(candidates, null, 2));

      const report: AnalysisReport = {
        timestamp: new Date().toISOString(),
        tasksAnalyzed: 0, // Would load from tasks
        candidatesFound: candidates.length,
        candidates: candidates.map((c) => ({
          name: c.name,
          occurrences: c.occurrences,
          score: c.score,
          estimatedTimeSaved: c.estimatedTimeSaved,
        })),
      };

      console.log(`✅ Analysis complete`);
      console.log(`   Found ${candidates.length} skill candidates\n`);

      return report;
    } catch (error) {
      console.error("❌ Analysis failed:", error);
      throw error;
    }
  }

  /**
   * Generate skills from approved candidates
   */
  async generateSkills(candidatesPath: string): Promise<void> {
    console.log("🛠️  Generating Skills from Candidates...\n");

    try {
      const { generateSkillsFromCandidates } = await import("./generator.ts");
      const result = await generateSkillsFromCandidates(candidatesPath);

      console.log(`✅ Skills generated`);
      console.log(`   Created: ${result.created.length}`);
      console.log(`   Failed: ${result.failed.length}\n`);

      // Update registry
      await this.updateRegistry(result.created);
    } catch (error) {
      console.error("❌ Generation failed:", error);
      throw error;
    }
  }

  /**
   * Update skill registry with new skills
   */
  private async updateRegistry(newSkills: string[]): Promise<void> {
    try {
      const registry = JSON.parse(await Bun.file(this.registryPath).text());

      for (const skillName of newSkills) {
        const skillDir = `${this.generatedDir}/${skillName}`;
        const metadata = JSON.parse(
          await Bun.file(`${skillDir}/metadata.json`).text()
        );

        const registryEntry = {
          id: metadata.id,
          name: skillName,
          type: "generated",
          category: metadata.category,
          description: metadata.description,
          status: "pending", // Must be approved
          path: `${skillDir}/skill.sh`,
          createdAt: new Date().toISOString().split("T")[0],
          usageCount: 0,
          rating: null,
          estimatedTimeSaved: metadata.estimatedTimeSaved,
          occurrences: metadata.occurrences,
        };

        registry.generatedSkills.push(registryEntry);
        registry.pendingApprovals.push(skillName);
      }

      registry.statistics.generatedSkills = registry.generatedSkills.length;
      registry.statistics.lastAnalyzed = new Date().toISOString();

      await Bun.write(this.registryPath, JSON.stringify(registry, null, 2));
    } catch (error) {
      console.error("Failed to update registry:", error);
    }
  }

  /**
   * Show approval queue
   */
  async showApprovals(): Promise<void> {
    try {
      const registry = JSON.parse(await Bun.file(this.registryPath).text());

      if (registry.pendingApprovals.length === 0) {
        console.log("✅ No pending skill approvals\n");
        return;
      }

      console.log("📋 Pending Skill Approvals\n");
      console.log(
        `   ${registry.pendingApprovals.length} skills awaiting review\n`
      );

      for (const skillName of registry.pendingApprovals) {
        const skill = registry.generatedSkills.find((s: any) => s.name === skillName);
        if (skill) {
          console.log(`   • ${skill.name}`);
          console.log(`     Category: ${skill.category}`);
          console.log(`     Time Saved: ~${skill.estimatedTimeSaved.toFixed(1)}h`);
          console.log(`     Occurrences: ${skill.occurrences}`);
          console.log("");
        }
      }

      console.log(`\n💡 To review: cat .claude/skill-definitions/generated/{skill-name}/README.md`);
      console.log(`✅ To approve: bun ./orchestrator.ts approve {skill-name}`);
    } catch (error) {
      console.error("Failed to show approvals:", error);
    }
  }

  /**
   * Approve a skill for activation
   */
  async approveSkill(skillName: string): Promise<void> {
    try {
      const registry = JSON.parse(await Bun.file(this.registryPath).text());

      const skillIndex = registry.generatedSkills.findIndex(
        (s: any) => s.name === skillName
      );
      if (skillIndex === -1) {
        console.error(`❌ Skill not found: ${skillName}`);
        return;
      }

      const skill = registry.generatedSkills[skillIndex];
      skill.status = "active";

      const pendingIndex = registry.pendingApprovals.indexOf(skillName);
      if (pendingIndex > -1) {
        registry.pendingApprovals.splice(pendingIndex, 1);
      }

      registry.statistics.activeSkills = registry.skills.filter(
        (s: any) => s.status === "active"
      ).length;

      await Bun.write(this.registryPath, JSON.stringify(registry, null, 2));

      console.log(`✅ Skill approved: ${skillName}`);
      console.log(`   Use with: /${skillName}`);
    } catch (error) {
      console.error("Failed to approve skill:", error);
    }
  }

  /**
   * Show system health and statistics
   */
  async showStats(): Promise<void> {
    try {
      const registry = JSON.parse(await Bun.file(this.registryPath).text());
      const stats = registry.statistics;

      console.log("📊 Skill System Statistics\n");
      console.log(`   Total Skills: ${stats.totalSkills}`);
      console.log(`   Active Skills: ${stats.activeSkills}`);
      console.log(`   Generated Skills: ${stats.generatedSkills}`);
      console.log(`   Pending Approvals: ${registry.pendingApprovals.length}`);
      console.log(`   Total Usage: ${stats.totalUsage}`);
      console.log(`   Last Analyzed: ${stats.lastAnalyzed || "Never"}`);
      console.log("");
    } catch (error) {
      console.error("Failed to show stats:", error);
    }
  }
}

// CLI Interface
const args = process.argv.slice(2);
const orchestrator = new SkillBuilderOrchestrator();

async function main() {
  await orchestrator.initialize();

  const command = args[0];

  switch (command) {
    case "analyze":
      const report = await orchestrator.runAnalysis();
      if (report.candidatesFound > 0) {
        console.log("\n🚀 Ready to generate skills!");
        console.log(`   Run: bun .agents/skill-builder/orchestrator.ts generate`);
      }
      break;

    case "generate":
      await orchestrator.generateSkills(
        ".claude/skill-approvals/candidates.json"
      );
      await orchestrator.showApprovals();
      break;

    case "approvals":
      await orchestrator.showApprovals();
      break;

    case "approve":
      if (!args[1]) {
        console.error("Usage: orchestrator.ts approve {skill-name}");
        process.exit(1);
      }
      await orchestrator.approveSkill(args[1]);
      break;

    case "stats":
      await orchestrator.showStats();
      break;

    case "workflow":
      console.log("📖 Self-Improving Skills Workflow:\n");
      console.log("1. bun .agents/skill-builder/orchestrator.ts analyze");
      console.log("   → Detect patterns in task history\n");
      console.log("2. bun .agents/skill-builder/orchestrator.ts generate");
      console.log("   → Create skill templates\n");
      console.log("3. Review generated skills:");
      console.log("   → cat .claude/skill-definitions/generated/{skill}/README.md\n");
      console.log("4. bun .agents/skill-builder/orchestrator.ts approve {skill-name}");
      console.log("   → Activate skill for use\n");
      console.log("5. Skills become active and ready to use!");
      break;

    default:
      console.log("🚀 Skill Builder Orchestrator\n");
      console.log("Commands:");
      console.log("  analyze        Detect repetitive task patterns");
      console.log("  generate       Create skill templates from patterns");
      console.log("  approvals      Show pending skill approvals");
      console.log("  approve <name> Activate a generated skill");
      console.log("  stats          Show system statistics");
      console.log("  workflow       Show complete workflow");
  }
}

main().catch(console.error);

export { SkillBuilderOrchestrator };
