import { test, expect } from '../../fixtures/base-fixtures';
import { PRODUCTS, SORT_OPTIONS } from '../../utils/test-data';
import {
  isSortedAscending,
  isSortedDescending,
  isNumberSortedAscending,
  isNumberSortedDescending,
} from '../../utils/helpers';

test.describe('Product Inventory', () => {
  test.beforeEach(async ({ authenticatedInventoryPage }) => {
    // authenticatedInventoryPage fixture handles login automatically
  });

  test.describe('Page Content', () => {
    test('should display product list with items', async ({ authenticatedInventoryPage }) => {
      const names = await authenticatedInventoryPage.getProductNames();
      expect(names.length).toBeGreaterThan(0);
    });

    test('should display all 6 products', async ({ authenticatedInventoryPage }) => {
      const names = await authenticatedInventoryPage.getProductNames();
      expect(names).toHaveLength(6);
    });

    test('should display product prices', async ({ authenticatedInventoryPage }) => {
      const prices = await authenticatedInventoryPage.getProductPrices();
      expect(prices.length).toBeGreaterThan(0);
      prices.forEach(price => expect(price).toBeGreaterThan(0));
    });
  });

  test.describe('Sorting', () => {
    test('should sort products by name A-Z', async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.sortBy(SORT_OPTIONS.nameAZ);
      const names = await authenticatedInventoryPage.getProductNames();
      expect(isSortedAscending(names)).toBeTruthy();
    });

    test('should sort products by name Z-A', async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.sortBy(SORT_OPTIONS.nameZA);
      const names = await authenticatedInventoryPage.getProductNames();
      expect(isSortedDescending(names)).toBeTruthy();
    });

    test('should sort products by price low to high', async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.sortBy(SORT_OPTIONS.priceLowHigh);
      const prices = await authenticatedInventoryPage.getProductPrices();
      expect(isNumberSortedAscending(prices)).toBeTruthy();
    });

    test('should sort products by price high to low', async ({ authenticatedInventoryPage }) => {
      await authenticatedInventoryPage.sortBy(SORT_OPTIONS.priceHighLow);
      const prices = await authenticatedInventoryPage.getProductPrices();
      expect(isNumberSortedDescending(prices)).toBeTruthy();
    });
  });

  test.describe('Product Detail', () => {
    test('should open product detail page', async ({ authenticatedInventoryPage, page }) => {
      await authenticatedInventoryPage.openProductDetail(PRODUCTS.backpack);
      await expect(page).toHaveURL(/.*inventory-item/);
      await expect(page.locator('.inventory_details_name')).toHaveText(PRODUCTS.backpack);
    });
  });
});
