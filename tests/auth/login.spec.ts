import { test, expect } from '../../fixtures/base-fixtures';
import { USERS, ERROR_MESSAGES } from '../../utils/test-data';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test.describe('Successful Login', () => {
    test('should login with standard_user and redirect to inventory', async ({ loginPage }) => {
      await loginPage.login(USERS.standard.username, USERS.standard.password);
      await loginPage.expectRedirectedToInventory();
    });

    test('should login with performance_glitch_user', async ({ loginPage, page }) => {
      await loginPage.login(USERS.performance.username, USERS.performance.password);
      await expect(page).toHaveURL(/.*inventory/, { timeout: 10000 });
    });
  });

  test.describe('Failed Login', () => {
    test('should show error for locked_out_user', async ({ loginPage }) => {
      await loginPage.login(USERS.locked.username, USERS.locked.password);
      const error = await loginPage.getErrorMessage();
      expect(error).toContain(ERROR_MESSAGES.lockedUser);
    });

    test('should show error for invalid credentials', async ({ loginPage }) => {
      await loginPage.login(USERS.invalid.username, USERS.invalid.password);
      const error = await loginPage.getErrorMessage();
      expect(error).toContain(ERROR_MESSAGES.invalidCredentials);
    });

    test('should show error when username is empty', async ({ loginPage }) => {
      await loginPage.login('', USERS.standard.password);
      const error = await loginPage.getErrorMessage();
      expect(error).toContain(ERROR_MESSAGES.usernameRequired);
    });

    test('should show error when password is empty', async ({ loginPage }) => {
      await loginPage.login(USERS.standard.username, '');
      const error = await loginPage.getErrorMessage();
      expect(error).toContain(ERROR_MESSAGES.passwordRequired);
    });

    test('should be able to close error message', async ({ loginPage }) => {
      await loginPage.login(USERS.invalid.username, USERS.invalid.password);
      await loginPage.closeError();
    });
  });

  test.describe('Logout', () => {
    test('should logout and redirect to login page', async ({ loginPage, inventoryPage, page }) => {
      await loginPage.login(USERS.standard.username, USERS.standard.password);
      await loginPage.expectRedirectedToInventory();
      await inventoryPage.logout();
      await expect(page).toHaveURL('/');
    });
  });
});
