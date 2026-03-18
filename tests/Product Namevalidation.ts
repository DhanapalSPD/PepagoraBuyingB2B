import { test } from '@playwright/test';
import { BuyingRequestPage } from '../pages/BuyingRequest.page';
import { FormValidationUtil } from '../utilities/FormValidationUtil';

test('Product Name validation', async ({ page }) => {

  const buyingPage = new BuyingRequestPage(page);
  const validator = new FormValidationUtil(page);

  await buyingPage.goto();

  // Trigger validation
  await validator.triggerValidation(buyingPage.name);

  // Assert error
  await validator.validateError(
    buyingPage.productname_validation,
    'This field is required'
  );
});