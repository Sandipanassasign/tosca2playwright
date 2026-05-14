/**
 * Test: TC004_Complete_Checkout
 * ──────────────────────────────────────────────────
 * End-to-end checkout flow from cart to order confirmation
 *
 * Priority: High
 * Migrated from TOSCA Test Case
 * Steps: 15
 */

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage.page');
const { HomePage } = require('../pages/HomePage.page');
const { CartPage } = require('../pages/CartPage.page');
const { CheckoutPage } = require('../pages/CheckoutPage.page');
const testData = require('../test-data/test-data.json');

test.describe('Complete Checkout', () => {

  // Page Object instances
  let loginPage;
  let homePage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  test('End-to-end checkout flow from cart to order confirmation', async ({ page }) => {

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
    // Step 5: Go to cart
    await homePage.clickCartIcon();

    // ── CartPage ──────────────────────────────────
    // Step 6: Verify cart has items
    await expect(cartPage.cartItemsList).toBeVisible();
    // Step 7: Proceed to checkout
    await cartPage.clickCheckoutButton();

    // ── CheckoutPage ──────────────────────────────────
    // Step 8: Enter first name
    await checkoutPage.fillFirstNameField('John');
    // Step 9: Enter last name
    await checkoutPage.fillLastNameField('Doe');
    // Step 10: Enter address
    await checkoutPage.fillAddressField('123 Test Street');
    // Step 11: Enter city
    await checkoutPage.fillCityField('Testville');
    // Step 12: Enter zip code
    await checkoutPage.fillZipCodeField('12345');
    // Step 13: Place order
    await checkoutPage.clickPlaceOrderButton();
    // Step 14: Verify order confirmation
    await expect(checkoutPage.orderConfirmation).toBeVisible();
    // Step 15: Verify order number is shown
    await expect(checkoutPage.orderNumber).toBeVisible();
  });

});
