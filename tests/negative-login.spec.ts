import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test.describe("🤖 AI AutoHeal Negative Login Tests", () => {
  test("should show error for invalid credentials", async ({ page }) => {
    await page.goto("https://www.saucedemo.com");

    const login = new LoginPage(page);

    await login.login("wrong_user", "wrong_pass");

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();

    console.log("✅ Error displayed correctly");
  });
});