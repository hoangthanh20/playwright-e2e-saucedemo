import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('E2E Purchase Flow (SauceDemo, POM + BasePage)', () => {
  test('Đặt hàng 2 sản phẩm end-to-end', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.loginAs('standard_user', 'secret_sauce');

    const inventory = new InventoryPage(page);
    await inventory.addFirstNProducts(2);
    await inventory.goToCart();

    const cart = new CartPage(page);
    await cart.expectItemsCount(2);
    await cart.proceedToCheckout();

    const info = new CheckoutInformationPage(page);
    await info.fillAndContinue('Thanh', 'Nguyen', '700000');

    const overview = new CheckoutOverviewPage(page);
    await overview.expectItemsCount(2);
    await overview.finish();

    const complete = new CheckoutCompletePage(page);
    await complete.expectThankYou();
  });
});
