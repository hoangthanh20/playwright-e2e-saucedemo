import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  constructor(protected page: Page) {}

  /** Helper lấy Locator theo testId hoặc CSS */
  protected asLocator(target: Locator | string): Locator {
    if (typeof target !== 'string') return target;
    // Ưu tiên data-test khi truyền dạng: [data-test="..."] hoặc testid:xxx
    if (target.startsWith('testid:')) return this.page.getByTestId(target.replace('testid:', ''));
    return this.page.locator(target);
  }

  async goto(path: string = '/') {
    await this.page.goto(path);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async click(target: Locator | string) {
    const el = this.asLocator(target);
    await el.waitFor({ state: 'visible' });
    await el.click();
  }

  async fill(target: Locator | string, value: string) {
    const el = this.asLocator(target);
    await el.waitFor({ state: 'visible' });
    await el.fill(value);
  }

  async expectVisible(target: Locator | string) {
    const el = this.asLocator(target);
    await expect(el).toBeVisible();
  }

  async expectText(target: Locator | string, text: string | RegExp) {
    const el = this.asLocator(target);
    await expect(el).toHaveText(text);
  }

  async expectUrl(regex: RegExp) {
    await expect(this.page).toHaveURL(regex);
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `test-results/${name}.png`, fullPage: true });
  }
}
