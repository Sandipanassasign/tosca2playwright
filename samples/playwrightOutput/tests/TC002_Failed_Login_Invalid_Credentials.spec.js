/**
 * Test: TC002_Failed_Login_Invalid_Credentials
 * ──────────────────────────────────────────────────
 * Verify error message on invalid login attempt
 *
 * Priority: High
 * Migrated from TOSCA Test Case
 * Steps: 5
 */

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage.page');
const testData = require('../test-data/test-data.json');

test.describe('Failed Login Invalid Credentials', () => {

  // Page Object instances
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('Verify error message on invalid login attempt', async ({ page }) => {

    // ── LoginPage ──────────────────────────────────
    // Step 1: Open the login page
    await loginPage.navigate();
    // Step 2: Enter invalid username
    await loginPage.fillUsernameField('invalid@example.com');
    // Step 3: Enter invalid password
    await loginPage.fillPasswordField('WrongPassword');
    // Step 4: Click the login button
    await loginPage.clickLoginButton();
    // Step 5: Verify error message is displayed
    await expect(loginPage.errorMessage).toBeVisible();
  });

});
