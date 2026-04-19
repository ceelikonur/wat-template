#!/usr/bin/env bun
/**
 * Skills System Interactive Setup Wizard
 *
 * Run: bun scripts/setup-skills.ts
 *
 * Guides you through configuration with smart defaults
 * Generates optimized configs based on your choices
 */

import * as fs from "fs";
import * as path from "path";
import { read } from "bun";

interface SetupChoices {
  tokenStrategy: "local-only" | "smart-efficient" | "full-intelligence";
  taskFrequency: "low" | "medium" | "high";
  environment: "development" | "production";
  monthlyTokenBudget: number;
  autoApprovalThreshold: number;
}

class SkillsSetupWizard {
  private configPath = ".agents/skill-builder/skill-builder.config.json";
  private choices: SetupChoices | null = null;

  async run(): Promise<void> {
    console.clear();
    console.log("╔═══════════════════════════════════════════════════════════╗");
    console.log("║     Skills System Interactive Setup Wizard 🧙‍♂️               ║");
    console.log("╚═══════════════════════════════════════════════════════════╝\n");

    // Step 1: Welcome
    await this.showWelcome();

    // Step 2: Ask about token strategy
    await this.askTokenStrategy();

    // Step 3: Ask about task frequency
    await this.askTaskFrequency();

    // Step 4: Ask about environment
    await this.askEnvironment();

    // Step 5: Show summary and confirm
    await this.showSummary();

    // Step 6: Generate configuration
    await this.generateConfig();

    // Step 7: Next steps
    await this.showNextSteps();
  }

  private async showWelcome(): Promise<void> {
    console.log("Welcome! This wizard will configure your Skills System.\n");
    console.log("We'll ask you a few questions to optimize for your workflow.");
    console.log("All settings can be changed later in config files.\n");
    await this.pause();
  }

  private async askTokenStrategy(): Promise<void> {
    console.log("\n📊 TOKEN EFFICIENCY\n");
    console.log(
      "How should the system handle Claude API usage?\n"
    );

    console.log("1️⃣  Local Only (Zero tokens)");
    console.log("   └─ Pattern detection: Local algorithms only");
    console.log("   └─ No Claude API calls");
    console.log("   └─ Cost: $0.00/month");
    console.log("   └─ Best for: Testing, budget-conscious\n");

    console.log("2️⃣  Smart + Token-Efficient ⭐ RECOMMENDED");
    console.log("   └─ Pattern detection: Local (free)");
    console.log("   └─ Claude enhancement: Batch processing only");
    console.log("   └─ Cost: ~$0.03-0.06/month");
    console.log("   └─ Best for: Production with cost control\n");

    console.log("3️⃣  Full Intelligence (Premium)");
    console.log("   └─ Claude helps with all decisions");
    console.log("   └─ Better suggestions but higher cost");
    console.log("   └─ Cost: $0.50-1.00/month");
    console.log("   └─ Best for: Maximum quality\n");

    const answer = await this.prompt(
      "Choose 1-3 (default: 2 - Smart + Efficient): "
    );
    const choice = answer.trim() || "2";

    if (choice === "1") {
      this.choices = { ...this.choices!, tokenStrategy: "local-only" };
      this.choices.monthlyTokenBudget = 0;
    } else if (choice === "3") {
      this.choices = { ...this.choices!, tokenStrategy: "full-intelligence" };
      this.choices.monthlyTokenBudget = 50000;
    } else {
      this.choices = { ...this.choices!, tokenStrategy: "smart-efficient" };
      this.choices.monthlyTokenBudget = 10000;
    }

    console.log(
      `✅ Selected: ${this.choices.tokenStrategy}\n`
    );
    await this.pause();
  }

  private async askTaskFrequency(): Promise<void> {
    console.log("\n📝 TASK FREQUENCY\n");
    console.log("How often do you log tasks?\n");

    console.log("1️⃣  Low (1-3 tasks/week)");
    console.log("   └─ Casual usage, learning phase\n");

    console.log("2️⃣  Medium (5-10 tasks/week) ⭐ TYPICAL");
    console.log("   └─ Regular usage, building patterns\n");

    console.log("3️⃣  High (20+ tasks/week)");
    console.log("   └─ Heavy usage, many repetitive tasks\n");

    const answer = await this.prompt(
      "Choose 1-3 (default: 2 - Medium): "
    );
    const choice = answer.trim() || "2";

    if (choice === "1") {
      this.choices = { ...this.choices!, taskFrequency: "low" };
    } else if (choice === "3") {
      this.choices = { ...this.choices!, taskFrequency: "high" };
    } else {
      this.choices = { ...this.choices!, taskFrequency: "medium" };
    }

    console.log(`✅ Selected: ${this.choices.taskFrequency}\n`);
    await this.pause();
  }

  private async askEnvironment(): Promise<void> {
    console.log("\n🚀 ENVIRONMENT\n");
    console.log("Where will this be used?\n");

    console.log("1️⃣  Development");
    console.log("   └─ Testing, learning, experimentation\n");

    console.log("2️⃣  Production ⭐ RECOMMENDED");
    console.log("   └─ Real work, automated workflows\n");

    const answer = await this.prompt(
      "Choose 1-2 (default: 2 - Production): "
    );
    const choice = answer.trim() || "2";

    this.choices = {
      ...this.choices!,
      environment: choice === "1" ? "development" : "production",
    };

    console.log(`✅ Selected: ${this.choices.environment}\n`);
    await this.pause();
  }

  private async showSummary(): Promise<void> {
    console.log("\n📋 CONFIGURATION SUMMARY\n");
    console.log("═══════════════════════════════════════════");

    console.log(`Token Strategy:    ${this.choices!.tokenStrategy}`);
    console.log(`Task Frequency:    ${this.choices!.taskFrequency}`);
    console.log(`Environment:       ${this.choices!.environment}`);
    console.log(`Monthly Budget:    $${this.choices!.monthlyTokenBudget * 0.00003}`);

    console.log("\n═══════════════════════════════════════════\n");

    const answer = await this.prompt(
      "Continue with this configuration? (y/n, default: y): "
    );
    if (answer.toLowerCase() === "n") {
      console.log("❌ Setup cancelled.");
      process.exit(1);
    }
  }

  private async generateConfig(): Promise<void> {
    console.log("\n⚙️  Generating configuration...\n");

    const config = this.buildConfig();
    await Bun.write(this.configPath, JSON.stringify(config, null, 2));

    console.log(`✅ Configuration written to: ${this.configPath}\n`);

    // Show what was configured
    console.log("📊 Generated Settings:\n");
    console.log(
      `minOccurrences: ${config.minOccurrences} (need this many similar tasks)`
    );
    console.log(
      `similarityThreshold: ${config.similarityThreshold} (70% text match)`
    );
    console.log(`timeWindowDays: ${config.timeWindowDays} (analyze last N days)`);
    console.log(
      `costBenefitMultiplier: ${config.costBenefitMultiplier} (must save Nx cost)`
    );

    if (config.claudeEnhancement?.enabled) {
      console.log(
        `\nClaude Enhancement: ENABLED`
      );
      console.log(
        `  minScoreForEnhancement: ${config.claudeEnhancement.minScoreForEnhancement}`
      );
      console.log(`  batchSize: ${config.claudeEnhancement.batchSize}`);
      console.log(`  scheduleHour: ${config.claudeEnhancement.scheduleHour} (off-peak)`);
    } else {
      console.log(`\nClaude Enhancement: DISABLED (local only)`);
    }

    console.log("");
  }

  private buildConfig(): any {
    const baseConfig = {
      enabled: true,
      minOccurrences: 3,
      similarityThreshold: 0.7,
      timeWindowDays: 30,
      costBenefitMultiplier: 5,
      autoApprove: false,
      analysisInterval: "daily",
      categories: [
        "database",
        "data-processing",
        "deployment",
        "testing",
        "documentation",
        "code-generation",
        "api",
        "file-handling",
        "security",
        "optimization",
      ],
      excludePatterns: ["one-time", "unique", "special case", "temporary"],
    };

    // Adjust based on task frequency
    if (this.choices!.taskFrequency === "low") {
      baseConfig.minOccurrences = 2;
      baseConfig.timeWindowDays = 60;
    } else if (this.choices!.taskFrequency === "high") {
      baseConfig.minOccurrences = 4;
      baseConfig.timeWindowDays = 14;
    }

    // Add Claude enhancement based on token strategy
    const claudeEnhancement =
      this.choices!.tokenStrategy === "local-only"
        ? {
            enabled: false,
          }
        : this.choices!.tokenStrategy === "smart-efficient"
          ? {
              enabled: true,
              minScoreForEnhancement: 8,
              batchSize: 5,
              maxTokensPerBatch: 2000,
              scheduleHour: 2,
              compressionLevel: "high",
            }
          : {
              enabled: true,
              minScoreForEnhancement: 5,
              batchSize: 10,
              maxTokensPerBatch: 5000,
              scheduleHour: 0,
              compressionLevel: "medium",
            };

    // Add token budget
    const tokenBudget = {
      monthlyLimit: this.choices!.monthlyTokenBudget,
      alertAt: Math.floor(this.choices!.monthlyTokenBudget * 0.8),
      autoDisable:
        this.choices!.environment === "production",
      resetDay: 1,
    };

    return {
      ...baseConfig,
      claudeEnhancement,
      tokenBudget,
      setupDate: new Date().toISOString(),
      setupVersion: "1.0",
    };
  }

  private async showNextSteps(): Promise<void> {
    console.log("✅ Setup Complete!\n");
    console.log("═══════════════════════════════════════════\n");

    console.log("📚 Next Steps:\n");

    console.log("1️⃣  Start logging tasks:");
    console.log('   └─ Add to .agents/state.json\n');

    console.log("2️⃣  Run analysis:");
    console.log(
      "   └─ bun .agents/skill-builder/orchestrator.ts analyze\n"
    );

    console.log("3️⃣  Generate skills:");
    console.log(
      "   └─ bun .agents/skill-builder/orchestrator.ts generate\n"
    );

    console.log("4️⃣  Review and approve:");
    console.log("   └─ Review: cat .claude/skill-definitions/generated/{name}/README.md");
    console.log(
      "   └─ Approve: bun .agents/skill-builder/orchestrator.ts approve {name}\n"
    );

    console.log("📖 Documentation:\n");
    console.log("   .claude/QUICK_REFERENCE.md     - Quick commands");
    console.log(
      "   .claude/SKILLS.md               - Complete guide"
    );
    console.log(
      "   .claude/TOKEN_OPTIMIZATION.md   - Cost breakdown"
    );
    console.log(
      "   .agents/skill-builder/EXAMPLE.md - Real example\n"
    );

    console.log("═══════════════════════════════════════════\n");

    console.log("🚀 Ready to use! Happy skill building! 🎉\n");
  }

  private async prompt(question: string): Promise<string> {
    process.stdout.write(question);

    return new Promise((resolve) => {
      let input = "";

      process.stdin.on("data", (data) => {
        input += data.toString();
        if (input.includes("\n")) {
          process.stdin.pause();
          resolve(input.trim());
        }
      });

      process.stdin.resume();
    });
  }

  private async pause(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 500));
  }
}

// CLI Execution
if (import.meta.main) {
  const wizard = new SkillsSetupWizard();
  try {
    await wizard.run();
  } catch (error) {
    console.error("Setup failed:", error);
    process.exit(1);
  }
}

export { SkillsSetupWizard };
