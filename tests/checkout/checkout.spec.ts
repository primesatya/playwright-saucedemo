import { test, expect } from '../../fixtures/base-fixtures';
import { PRODUCTS, CHECKOUT_INFO, ERROR_MESSAGES } from '../../utils/test-data';

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ authenticatedInventoryPage }) => {
    // Add a product to cart before each checkout test
    await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack);
    await authenticatedInventoryPage.goToCart();
  });

  test.describe('Full E2E Checkout', () => {
    test('should complete full checkout successfully', async ({
      cartPage,
      checkoutPage,
      page,
    }) => {
      // Step 1: Go to checkout
      await cartPage.proceedToCheckout();
      await expect(page).toHaveURL(/.*checkout-step-one/);

      // Step 2: Fill shipping info
      await checkoutPage.fillShippingInfo(
        CHECKOUT_INFO.valid.firstName,
        CHECKOUT_INFO.valid.lastName,
        CHECKOUT_INFO.valid.zipCode
      );
      await checkoutPage.clickContinue();
      await expect(page).toHaveURL(/.*checkout-step-two/);

      // Step 3: Verify order summary
      const itemCount = await checkoutPage.getSummaryItemCount();
      expect(itemCount).toBeGreaterThan(0);

      // Step 4: Finish order
      await checkoutPage.clickFinish();
      await checkoutPage.expectOrderComplete();
    });

    test('should show correct item in checkout summary', async ({
      cartPage,
      checkoutPage,
      page,
    }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(
        CHECKOUT_INFO.valid.firstName,
        CHECKOUT_INFO.valid.lastName,
        CHECKOUT_INFO.valid.zipCode
      );
      await checkoutPage.clickContinue();
      await expect(page.locator('.inventory_item_name')).toHaveText(PRODUCTS.backpack);
    });
  });

  test.describe('Checkout Validation', () => {
    test('should show error when first name is missing', async ({ cartPage, checkoutPage }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo('', CHECKOUT_INFO.valid.lastName, CHECKOUT_INFO.valid.zipCode);
      await checkoutPage.clickContinue();
      const error = await checkoutPage.getErrorMessage();
      expect(error).toContain(ERROR_MESSAGES.firstNameRequired);
    });

    test('should show error when last name is missing', async ({ cartPage, checkoutPage }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(CHECKOUT_INFO.valid.firstName, '', CHECKOUT_INFO.valid.zipCode);
      await checkoutPage.clickContinue();
      const error = await checkoutPage.getErrorMessage();
      expect(error).toContain(ERROR_MESSAGES.lastNameRequired);
    });

    test('should show error when zip code is missing', async ({ cartPage, checkoutPage }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(CHECKOUT_INFO.valid.firstName, CHECKOUT_INFO.valid.lastName, '');
      await checkoutPage.clickContinue();
      const error = await checkoutPage.getErrorMessage();
      expect(error).toContain(ERROR_MESSAGES.zipCodeRequired);
    });

    test('should cancel checkout and return to cart', async ({
      cartPage,
      checkoutPage,
      page,
    }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.clickCancel();
      await expect(page).toHaveURL(/.*cart/);
    });
  });

  test.describe('Back to Products After Order', () => {
    test('should go back to products after completing order', async ({
      cartPage,
      checkoutPage,
      page,
    }) => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillShippingInfo(
        CHECKOUT_INFO.valid.firstName,
        CHECKOUT_INFO.valid.lastName,
        CHECKOUT_INFO.valid.zipCode
      );
      await checkoutPage.clickContinue();
      await checkoutPage.clickFinish();
      await checkoutPage.expectOrderComplete();
      await checkoutPage.backToProducts();
      await expect(page).toHaveURL(/.*inventory/);
    });
  });
});
