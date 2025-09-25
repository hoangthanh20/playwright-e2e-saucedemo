import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TIMEOUT } from '../support/timeouts';

export class CartPage extends BasePage {
  readonly cartItems: Locator = this.page.locator('.cart_item');
  private checkoutBtn = 'testid:checkout';

  async expectItemsCount(expected: number) {
    await this.expectExactCount(this.cartItems, expected, TIMEOUT.MEDIUM);
  }

  async proceedToCheckout() {
    await this.expectAtLeastCount(this.cartItems, 1, TIMEOUT.MEDIUM);
    await this.clickSafe(this.checkoutBtn);
    await this.waitForPageReady({ url: /checkout-step-one\.html/ });
  }
}
