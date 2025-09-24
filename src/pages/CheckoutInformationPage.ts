import { BasePage } from './BasePage';

export class CheckoutInformationPage extends BasePage {
  private firstName = 'testid:firstName';
  private lastName = 'testid:lastName';
  private postalCode = 'testid:postalCode';
  private continueBtn = 'testid:continue';

  async fillAndContinue(first: string, last: string, postal: string) {
    await this.fill(this.firstName, first);
    await this.fill(this.lastName, last);
    await this.fill(this.postalCode, postal);
    await this.click(this.continueBtn);
    await this.expectUrl(/checkout-step-two\.html$/);
  }
}
