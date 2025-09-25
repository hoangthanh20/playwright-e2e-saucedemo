import { BasePage } from './BasePage';

export class CheckoutInformationPage extends BasePage {
  private firstName = 'testid:firstName';
  private lastName  = 'testid:lastName';
  private postal    = 'testid:postalCode';
  private continueBtn = 'testid:continue';

  async fillAndContinue(first: string, last: string, postal: string) {
    await this.expectVisible(this.firstName);
    await this.fillSafe(this.firstName, first);
    await this.fillSafe(this.lastName,  last);
    await this.fillSafe(this.postal,    postal);
    await this.clickSafe(this.continueBtn);
    await this.waitForPageReady({ url: /checkout-step-two\.html/, untilNetworkIdle: true });
  }
}
