import { Page } from "@playwright/test";
import { GroqHealAgent } from "../src/ai/GroqHealAgent";
import fs from "fs";
import path from "path";

export class AutoHeal {
  private agent: GroqHealAgent;
  private cache: Record<string, string> = {};
  private cachePath = path.resolve(
    process.cwd(),
    "autoheal-cache",
    "heal-cache.json"
  );

  constructor(private page: Page) {
    this.agent = new GroqHealAgent();
    this.loadCache();
  }

  // =========================
  // Cache Handling
  // =========================

  private loadCache() {
    try {
      if (fs.existsSync(this.cachePath)) {
        const data = fs.readFileSync(this.cachePath, "utf-8");
        this.cache = JSON.parse(data);
        console.log("📦 Loaded heal cache");
      } else {
        this.cache = {};
      }
    } catch (err) {
      console.log("⚠️ Failed to load cache. Starting fresh.");
      this.cache = {};
    }
  }

  private saveCache() {
    try {
      fs.writeFileSync(
        this.cachePath,
        JSON.stringify(this.cache, null, 2)
      );
    } catch (err) {
      console.log("⚠️ Failed to save heal cache.");
    }
  }

  private async validateSelector(selector: string): Promise<boolean> {
    const count = await this.page.locator(selector).count();
    return count === 1;
  }

  // =========================
  // Click
  // =========================

  async click(selector: string): Promise<void> {
    try {
      await this.page.locator(selector).click({ timeout: 3000 });
      return;
    } catch (originalError) {
      console.log("❌ Original locator failed.");

      // 1️⃣ Check Cache First
      if (this.cache[selector]) {
        const cachedSelector = this.cache[selector];
        console.log("📦 Using cached selector:", cachedSelector);

        try {
          await this.page.locator(cachedSelector).click({ timeout: 5000 });
          console.log("✅ Cached click successful");
          return;
        } catch {
          console.log("⚠️ Cached selector failed. Re-healing...");
        }
      }

      console.log("🤖 Healing with AI...");

      const healedSelector = await this.agent.healLocator(
        this.page,
        selector,
        "click"
      );

      if (!healedSelector) {
        console.log("⚠️ Healing failed. Throwing original error.");
        throw originalError;
      }

      const isValid = await this.validateSelector(healedSelector);
      if (!isValid) {
        console.log("❌ AI returned invalid selector.");
        throw originalError;
      }

      try {
        await this.page.locator(healedSelector).click({ timeout: 5000 });

        console.log("✅ Healed click successful");

        // 2️⃣ Save to Cache
        this.cache[selector] = healedSelector;
        this.saveCache();

      } catch {
        console.log("❌ Healed selector also failed.");
        throw originalError;
      }
    }
  }

  // =========================
  // Fill
  // =========================

  async fill(selector: string, value: string): Promise<void> {
    try {
      await this.page.locator(selector).fill(value, { timeout: 5000 });
      return;
    } catch (originalError) {
      console.log("❌ Original locator failed.");

      // 1️⃣ Check Cache First
      if (this.cache[selector]) {
        const cachedSelector = this.cache[selector];
        console.log("📦 Using cached selector:", cachedSelector);

        try {
          await this.page
            .locator(cachedSelector)
            .fill(value, { timeout: 5000 });

          console.log("✅ Cached fill successful");
          return;
        } catch {
          console.log("⚠️ Cached selector failed. Re-healing...");
        }
      }

      console.log("🤖 Healing with AI...");

      const healedSelector = await this.agent.healLocator(
        this.page,
        selector,
        "fill"
      );

      if (!healedSelector) {
        console.log("⚠️ Healing failed. Throwing original error.");
        throw originalError;
      }

      const isValid = await this.validateSelector(healedSelector);
      if (!isValid) {
        console.log("❌ AI returned invalid selector.");
        throw originalError;
      }

      try {
        await this.page
          .locator(healedSelector)
          .fill(value, { timeout: 5000 });

        console.log("✅ Healed fill successful");

        // 2️⃣ Save to Cache
        this.cache[selector] = healedSelector;
        this.saveCache();

      } catch {
        console.log("❌ Healed selector also failed.");
        throw originalError;
      }
    }
  }
}