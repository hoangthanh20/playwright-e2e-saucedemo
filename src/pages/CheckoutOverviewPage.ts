import { Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TIMEOUT } from '../support/timeouts';

export class CheckoutOverviewPage extends BasePage {
  readonly overviewItems: Locator = this.page.locator('.cart_item');
  private finishBtn = 'testid:finish';

  async expectItemsCount(expected: number) {
    await this.expectExactCount(this.overviewItems, expected, TIMEOUT.MEDIUM);
  }

  async finish() {
    await this.expectAtLeastCount(this.overviewItems, 1, TIMEOUT.SHORT);
    await this.clickSafe(this.finishBtn);
    await this.waitForPageReady({ url: /checkout-complete\.html/ });
  }
}
