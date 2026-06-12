import { test, expect } from '../../fixtures/base-fixtures';
import { PRODUCTS } from '../../utils/test-data';

test.describe('Shopping Cart', () => {
  test.beforeEach(async ({ authenticatedInventoryPage }) => {
    // authenticatedInventoryPage fixture handles login automatically
  });

  test.describe('Add to Cart', () => {
    test('should add a single product to cart', async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack);
      await authenticatedInventoryPage.expectCartCount(1);
    });

    test('should add multiple products to cart', async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack);
      await authenticatedInventoryPage.addProductToCart(PRODUCTS.bikeLight);
      await authenticatedInventoryPage.addProductToCart(PRODUCTS.boltTShirt);
      await authenticatedInventoryPage.expectCartCount(3);
    });

    test('should show correct item in cart after adding', async ({
      authenticatedInventoryPage,
      cartPage,
    }) => {
      await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack);
      await authenticatedInventoryPage.goToCart();
      await cartPage.expectItemInCart(PRODUCTS.backpack);
    });
  });

  test.describe('Remove from Cart', () => {
    test('should remove product from inventory page', async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack);
      await authenticatedInventoryPage.expectCartCount(1);
      await authenticatedInventoryPage.removeProductFromCart(PRODUCTS.backpack);
      await authenticatedInventoryPage.expectCartCount(0);
    });

    test('should remove product from cart page', async ({
      authenticatedInventoryPage,
      cartPage,
    }) => {
      await authenticatedInventoryPage.addProductToCart(PRODUCTS.backpack);
      await authenticatedInventoryPage.goToCart();
      await cartPage.removeItem(PRODUCTS.backpack);
      await cartPage.expectCartEmpty();
    });
  });

  test.describe('Cart Navigation', () => {
    test('should navigate to cart page', async ({ authenticatedInventoryPage, page }) => {
      await authenticatedInventoryPage.goToCart();
      await expect(page).toHaveURL(/.*cart/);
    });

    test('should continue shopping from cart', async ({
      authenticatedInventoryPage,
      cartPage,
      page,
    }) => {
      await authenticatedInventoryPage.goToCart();
      await cartPage.continueShopping();
      await expect(page).toHaveURL(/.*inventory/);
    });
  });
});
