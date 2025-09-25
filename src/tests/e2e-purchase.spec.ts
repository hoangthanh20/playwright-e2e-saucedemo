import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('SauceDemo E2E Purchase', () => {
  test('Mua 2 sản phẩm end-to-end (ổn định CI)', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();

    // Login + thêm 2 sản phẩm + mở giỏ hàng (flow shortcut)
    await login.loginAndOpenCart('standard_user', 'secret_sauce', 2);

    // Cart: xác nhận đúng 2 item và đi tiếp Checkout
    const cart = new CartPage(page);
    await cart.expectItemsCount(2);
    await cart.proceedToCheckout();

    // Checkout Step 1: nhập thông tin mẫu và Continue
    const info = new CheckoutInformationPage(page);
    await info.fillAndContinue('Thanh', 'Nguyen', '700000');

    // Overview: xác nhận vẫn đúng 2 item, Finish
    const overview = new CheckoutOverviewPage(page);
    await overview.expectItemsCount(2);
    await overview.finish();

    // Complete: xác nhận thông điệp thành công
    const complete = new CheckoutCompletePage(page);
    await complete.expectThankYou();
  });
});
