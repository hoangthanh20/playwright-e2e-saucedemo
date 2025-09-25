import { Page, Locator, expect } from '@playwright/test';
import { TIMEOUT } from '../support/timeouts';

export class BasePage {
  constructor(protected page: Page) {}

  protected asLocator(target: Locator | string): Locator {
    if (typeof target !== 'string') return target;
    if (target.startsWith('testid:')) {
      return this.page.getByTestId(target.replace('testid:', ''));
    }
    return this.page.locator(target);
  }

  async goto(path: string) {
    await this.page.goto(path);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectUrl(regex: RegExp, timeout = TIMEOUT.MEDIUM) {
    await expect(this.page).toHaveURL(regex, { timeout });
  }

  async expectVisible(target: Locator | string, timeout = TIMEOUT.SHORT) {
    const el = this.asLocator(target);
    await expect(el).toBeVisible({ timeout });
  }

  async expectText(
    target: Locator | string,
    text: string | RegExp,
    timeout = TIMEOUT.MEDIUM
  ) {
    const el = this.asLocator(target);
    await expect(el).toHaveText(text, { timeout });
  }

  /** ✅ Đợi tới khi locator có ÍT NHẤT n phần tử */
  async expectAtLeastCount(locator: Locator, n: number, timeout = TIMEOUT.MEDIUM) {
    await expect
      .poll(async () => locator.count(), {
        timeout,
        message: `Đang đợi count >= ${n}`
      })
      .toBeGreaterThanOrEqual(n);
  }

  /** ✅ Đợi tới khi locator có CHÍNH XÁC n phần tử */
  async expectExactCount(locator: Locator, n: number, timeout = TIMEOUT.MEDIUM) {
    await expect(locator).toHaveCount(n, { timeout });
  }

  async waitForPageReady(opts?: { url?: RegExp; untilNetworkIdle?: boolean; overlay?: string }) {
    if (opts?.url) await this.expectUrl(opts.url, TIMEOUT.MEDIUM);
    else await this.page.waitForLoadState('domcontentloaded');

    if (opts?.untilNetworkIdle) await this.page.waitForLoadState('networkidle');

    const overlaySel = opts?.overlay ?? '[data-test="loading-overlay"], .spinner, .loading';
    const overlay = this.page.locator(overlaySel);
    try {
      if (await overlay.count()) {
        await overlay.waitFor({ state: 'detached', timeout: TIMEOUT.MEDIUM });
      }
    } catch {
      /* ignore if overlay not found */
    }
  }

  async clickSafe(target: Locator | string, timeout = TIMEOUT.MEDIUM) {
  const el = this.asLocator(target);

  // 1) Chờ element sẵn sàng cơ bản
  await el.waitFor({ state: 'visible', timeout });
  await expect(el).toBeEnabled({ timeout });

  // 2) Cuộn vào tầm nhìn nếu cần (SPA thường cần bước này)
  await el.scrollIntoViewIfNeeded();

  // 3) (Tuỳ chọn) thử check viewport ngắn; nếu vẫn 0 thì bỏ qua và click
  await expect(el).toBeInViewport({ timeout: 1000 }).catch(() => {});

  // 4) Thử click "trial" để chắc chắn không bị che
  await el.click({ trial: true }).catch(() => {});

  // 5) Click thật
  await el.click({ timeout });
}


  async fillSafe(target: Locator | string, value: string, timeout = TIMEOUT.SHORT) {
    const el = this.asLocator(target);
    await el.waitFor({ state: 'visible', timeout });
    await el.fill(value, { timeout });
  }

  async waitForApiDone(urlPattern: RegExp, timeout = TIMEOUT.LONG) {
    await this.page.waitForResponse(
      (resp) => urlPattern.test(resp.url()) && resp.ok(),
      { timeout }
    );
  }

  async takeScreenshot(name: string) {
    await this.page.screenshot({ path: `test-results/${name}.png`, fullPage: true });
  }
}
