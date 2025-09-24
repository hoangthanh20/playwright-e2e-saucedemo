import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutOverviewPage extends BasePage {
  readonly overviewItems: Locator = this.page.locator('.cart_item');
  private finishBtn = 'testid:finish';

  async expectItemsCount(expected: number) {
    await expect(this.overviewItems).toHaveCount(expected);
  }

  async finish() {
    await this.click(this.finishBtn);
    await this.expectUrl(/checkout-complete\.html$/);
  }
}
