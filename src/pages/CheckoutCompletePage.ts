import { Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
  readonly thankYouHeader: Locator = this.page.locator('.complete-header');

  async expectThankYou() {
    await expect(this.thankYouHeader).toHaveText('Thank you for your order!');
  }
}
