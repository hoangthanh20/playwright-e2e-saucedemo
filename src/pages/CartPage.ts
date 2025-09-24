import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator = this.page.locator('.cart_item');
  private checkoutBtn = 'testid:checkout';

  async expectItemsCount(expected: number) {
    await expect(this.cartItems).toHaveCount(expected);
  }

  async proceedToCheckout() {
    await this.click(this.checkoutBtn);
    await this.expectUrl(/checkout-step-one\.html$/);
  }
}
