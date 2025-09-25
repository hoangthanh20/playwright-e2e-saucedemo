import { BasePage } from './BasePage';
import { TIMEOUT } from '../support/timeouts';
import { InventoryPage } from './InventoryPage';

export class LoginPage extends BasePage {
  private username = 'testid:username';
  private password = 'testid:password';
  private loginBtn = 'testid:login-button';

  async open() {
    await this.goto('/');
    await this.expectVisible(this.username, TIMEOUT.SHORT);
  }

  async loginAs(user: string, pass: string) {
    await this.fillSafe(this.username, user, TIMEOUT.SHORT);
    await this.fillSafe(this.password, pass, TIMEOUT.SHORT);
    await this.clickSafe(this.loginBtn, TIMEOUT.MEDIUM);
    await this.waitForPageReady({ url: /inventory\.html/, untilNetworkIdle: true });
  }

  /** ✅ Helper: login và vào giỏ hàng luôn với n sản phẩm */
  async loginAndOpenCart(user: string, pass: string, n: number) {
    await this.loginAs(user, pass);
    const inventory = new InventoryPage(this.page);
    await inventory.addFirstNProducts(n);
    await inventory.goToCart();
  }
}
