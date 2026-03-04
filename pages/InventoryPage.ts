import { Page, Locator } from "@playwright/test";
import { AutoHeal } from "../helpers/AutoHeal";

export class InventoryPage {
  private autoHeal: AutoHeal;

  constructor(private page: Page) {
    this.autoHeal = new AutoHeal(page);
  }

  get inventoryContainer(): Locator {
    return this.page.locator(".inventory_container");
  }

  get cartBadge(): Locator {
    return this.page.locator(".shopping_cart_badge");
  }

  async waitForInventory(): Promise<void> {
    await this.inventoryContainer.waitFor({ state: "visible" });
  }

  async getProductTitle(index: number = 0): Promise<string | null> {
    const title = this.page.locator(".inventory_item_name").nth(index);
    await title.waitFor({ state: "visible" });
    return title.textContent();
  }

  async addProductToCart(productId: string): Promise<void> {
    const selector = `[data-test="add-to-cart-${productId}"]`;
    await this.autoHeal.click(selector);
  }

  async getCartItemCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) return 0;

    const text = await this.cartBadge.textContent();
    return parseInt(text || "0");
  }
}