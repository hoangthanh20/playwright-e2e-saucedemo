import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { TIMEOUT } from '../support/timeouts';

export class InventoryPage extends BasePage {
  readonly inventoryItems: Locator = this.page.locator('.inventory_item');
  readonly addButtons: Locator = this.page.locator('.inventory_item .btn_inventory');
  readonly cartLink: Locator = this.page.locator('.shopping_cart_link');
  readonly cartBadge: Locator = this.page.locator('.shopping_cart_badge');

  async addFirstNProducts(n: number) {
    // ✅ Đợi tới khi có ÍT NHẤT n sản phẩm
    await this.expectAtLeastCount(this.inventoryItems, n, TIMEOUT.MEDIUM);

    // ✅ Kiểm tra số lượng >= n
    const count = await this.inventoryItems.count();
    expect(count).toBeGreaterThanOrEqual(n);

    // ✅ Thêm n sản phẩm đầu tiên
    for (let i = 0; i < n; i++) {
      await this.addButtons.nth(i).click();
    }

    // ✅ Badge hiển thị đúng số lượng
    await this.expectText(this.cartBadge, String(n));
  }

  async goToCart() {
    await this.cartLink.click();
    await this.waitForPageReady({ url: /cart\.html/ });
  }
}
