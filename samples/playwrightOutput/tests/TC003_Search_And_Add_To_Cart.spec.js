/**
 * Test: TC003_Search_And_Add_To_Cart
 * ──────────────────────────────────────────────────
 * Search for a product and add it to shopping cart
 *
 * Priority: Medium
 * Migrated from TOSCA Test Case
 * Steps: 10
 */

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage.page');
const { HomePage } = require('../pages/HomePage.page');
const { ProductPage } = require('../pages/ProductPage.page');
const testData = require('../test-data/test-data.json');

test.describe('Search And Add To Cart', () => {

  // Page Object instances
  let loginPage;
  let homePage;
  let productPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    productPage = new ProductPage(page);
  });

  test('Search for a product and add it to shopping cart', async ({ page }) => {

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
    // Step 5: Enter search term
    await homePage.fillSearchBox('Headphones');
    // Step 6: Click search button
    await homePage.clickSearchButton();

    // ── ProductPage ──────────────────────────────────
    // Step 7: Verify product is found
    await expect(productPage.productName).toBeVisible();
    // Step 8: Set quantity
    await productPage.fillQuantityInput('2');
    // Step 9: Add product to cart
    await productPage.clickAddToCartButton();
    // Step 10: Verify success message
    await expect(productPage.successMessage).toBeVisible();
  });

});
