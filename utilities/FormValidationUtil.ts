import { Page, Locator, expect } from '@playwright/test';

export class FormValidationUtil {

  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Trigger validation (blur)
  async triggerValidation(locator: Locator) {
    await locator.click();
    await this.page.locator('body').click();
  }

  // Validate error message
  async validateError(locator: Locator, expectedText: string) {
    await expect(locator).toBeVisible();
    await expect(locator).toHaveText(expectedText);
  }

  // Validate multiple errors exist
  async validateAnyError() {
    const errors = this.page.locator("//div[contains(@class,'formError')]");
    await expect(errors.first()).toBeVisible();
  }

  // Validate error count (optional)
  async validateErrorCount(count: number) {
    const errors = this.page.locator("//div[contains(@class,'formError')]");
    await expect(errors).toHaveCount(count);
  }
}