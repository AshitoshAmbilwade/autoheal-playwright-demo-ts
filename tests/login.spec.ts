import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";

test.describe("🤖 AI AutoHeal Login Tests", () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test("should login successfully with correct credentials", async () => {
    await loginPage.login(
      process.env.TEST_USERNAME || "standard_user",
      process.env.TEST_PASSWORD || "secret_sauce"
    );

    await inventoryPage.waitForInventory();

    await expect(inventoryPage.inventoryContainer).toBeVisible();

    console.log("✅ Login successful!");
  });

  test("should display products after login", async () => {
    await loginPage.login("standard_user", "secret_sauce");

    await inventoryPage.waitForInventory();

    const titleText = await inventoryPage.getProductTitle(0);

    expect(titleText).not.toBeNull();
    console.log(`✅ First product: ${titleText}`);
  });

  test("should add product to cart", async () => {
    await loginPage.login("standard_user", "secret_sauce");

    await inventoryPage.waitForInventory();

    await inventoryPage.addProductToCart("sauce-labs-backpack");

    const count = await inventoryPage.getCartItemCount();
    expect(count).toBe(1);

    console.log("✅ Product added to cart successfully!");
  });
});