import { Page } from "@playwright/test";
import { AutoHeal } from "../helpers/AutoHeal";

export class LoginPage {
  private healer: AutoHeal;
  private url = "https://www.saucedemo.com/";

  constructor(private page: Page) {
    this.healer = new AutoHeal(page);
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState("domcontentloaded");
  }

  async login(username: string, password: string): Promise<void> {
    console.log("🔐 Attempting login...");

    // intentionally wrong selectors to test AI healing
    await this.healer.fill("#wrong-username-id", username);
    await this.healer.fill("#wrong-password-id", password);
    await this.healer.click("#wrong-login-button");

    await this.page.waitForLoadState("networkidle");
  }

  async isErrorVisible(): Promise<boolean> {
    return this.page.locator('[data-test="error"]').isVisible();
  }
}