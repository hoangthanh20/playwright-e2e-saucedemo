import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private username = 'testid:username';
  private password = 'testid:password';
  private loginBtn = 'testid:login-button';

  async open() {
    await this.goto('/');
    await this.expectVisible(this.username);
  }

  async loginAs(user: string, pass: string) {
    await this.fill(this.username, user);
    await this.fill(this.password, pass);
    await this.click(this.loginBtn);
    await this.expectUrl(/inventory\.html$/);
  }
}
