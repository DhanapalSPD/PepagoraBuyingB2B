import { test } from '@playwright/test';
import { BuyingRequestPage } from '../pages/BuyingRequest.page';

test('Submit buying request form', async ({ page }) => {

  // ✅ Step 1: Intercept captcha request BEFORE loading page
  await page.route('**/recaptcha/api/siteverify', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true })
    });
  });

  const buyingPage = new BuyingRequestPage(page);

  // ✅ Step 2: Now load page
  await buyingPage.goto();

  // ✅ Step 3: Fill form
  await buyingPage.fillForm(
    "TShirt",
    "tester@mail.com",
    "9876543210",
  );



  // ✅ Step 4: Submit
//  await buyingPage.submit();

});