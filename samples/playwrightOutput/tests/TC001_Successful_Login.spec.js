/**
 * Test: TC001_Successful_Login
 * ──────────────────────────────────────────────────
 * Verify user can login with valid credentials
 *
 * Priority: High
 * Migrated from TOSCA Test Case
 * Steps: 5
 */

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage.page');
const { HomePage } = require('../pages/HomePage.page');
const testData = require('../test-data/test-data.json');

test.describe('Successful Login', () => {

  // Page Object instances
  let loginPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
  });

  test('Verify user can login with valid credentials', async ({ page }) => {

    // ── LoginPage ──────────────────────────────────
    // Step 1: Open the login page
    await loginPage.navigate();
    // Step 2: Enter valid username
    await loginPage.fillUsernameField('testuser@example.com');
    // Step 3: Enter valid password
    await loginPage.fillPasswordField('Test@12345');
    // Step 4: Click the login button
    await loginPage.clickLoginButton();

    // ── HomePage ──────────────────────────────────
    // Step 5: Verify welcome message is displayed
    await expect(homePage.welcomeMessage).toBeVisible();
  });

});
