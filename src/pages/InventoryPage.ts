import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly inventoryItems: Locator = this.page.locator('.inventory_item');
  readonly addButtons: Locator = this.page.locator('.inventory_item .btn_inventory');
  readonly cartLink: Locator = this.page.locator('.shopping_cart_link');
  readonly cartBadge: Locator = this.page.locator('.shopping_cart_badge');

  async addFirstNProducts(n: number) {
    const count = await this.inventoryItems.count();
    if (count < n) throw new Error(`Inventory có ${count} items, không đủ ${n}`);
    for (let i = 0; i < n; i++) {
      await this.addButtons.nth(i).click();
    }
    await this.expectText(this.cartBadge, String(n));
  }

  async goToCart() {
    await this.cartLink.click();
    await this.expectUrl(/cart\.html$/);
  }
}
