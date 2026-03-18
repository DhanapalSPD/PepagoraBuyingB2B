import { test as base } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {

    await page.route('**/recaptcha/api/siteverify', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true })
      });
    });

    await page.goto('https://staging.pepagora.com/post/buyingRequest');
    await use(page);
  }
});