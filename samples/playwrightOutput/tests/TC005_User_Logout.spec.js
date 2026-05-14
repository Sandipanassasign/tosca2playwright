/**
 * Test: TC005_User_Logout
 * ──────────────────────────────────────────────────
 * Verify user can successfully logout
 *
 * Priority: Medium
 * Migrated from TOSCA Test Case
 * Steps: 8
 */

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage.page');
const { HomePage } = require('../pages/HomePage.page');
const testData = require('../test-data/test-data.json');

test.describe('User Logout', () => {

  // Page Object instances
  let loginPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
  });

  test('Verify user can successfully logout', async ({ page }) => {

    // ── LoginPage ──────────────────────────────────
    // Step 1: Open the login page
    await loginPage.navigate();
    // Step 2: Enter username
    await loginPage.fillUsernameField('testuser@example.com');
    // Step 3: Enter password
    await loginPage.fillPasswordField('Test@12345');
    // Step 4: Click login
    await loginPage.clickLoginButton();

    // ── HomePage ──────────────────────────────────
    // Step 5: Verify home page loaded
    await expect(homePage.welcomeMessage).toBeVisible();
    // Step 6: Open profile menu
    await homePage.clickProfileDropdown();
    // Step 7: Click logout
    await homePage.clickLogoutLink();

    // ── LoginPage ──────────────────────────────────
    // Step 8: Verify redirected to login page
    await expect(loginPage.loginButton).toBeVisible();
  });

});
