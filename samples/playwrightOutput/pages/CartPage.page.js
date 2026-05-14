/**
 * Page Object: CartPage
 * ────────────────────────────────────────
 * Auto-generated from TOSCA Module: CartPage
 * URL: https://demo-store.example.com/cart
 * Elements: 5
 *
 * TOSCA Technical Type: HtmlDocument
 */

class CartPage {

  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://demo-store.example.com/cart';
  }

  // ═══════════════════════════════════════════════════════════
  // ELEMENT LOCATORS
  // ═══════════════════════════════════════════════════════════

  /**
   * CartItemsList
   * TOSCA Type: HtmlTable
   * Locators: {"id":"cart-items"}
   */
  get cartItemsList() {
    return this.page.locator('#cart-items');
  }

  /**
   * TotalPrice
   * TOSCA Type: HtmlSpan
   * Locators: {"id":"total-price","class":"cart-total"}
   */
  get totalPrice() {
    return this.page.locator('#total-price');
  }

  /**
   * CheckoutButton
   * TOSCA Type: HtmlButton
   * Locators: {"id":"checkout-btn","text":"Proceed to Checkout"}
   */
  get checkoutButton() {
    return this.page.locator('#checkout-btn');
  }

  /**
   * RemoveItemButton
   * TOSCA Type: HtmlButton
   * Locators: {"class":"remove-item","text":"Remove"}
   */
  get removeItemButton() {
    return this.page.getByRole('button', { name: 'Remove' });
  }

  /**
   * EmptyCartMessage
   * TOSCA Type: HtmlDiv
   * Locators: {"id":"empty-cart-msg","text":"Your cart is empty"}
   */
  get emptyCartMessage() {
    return this.page.locator('#empty-cart-msg');
  }

  // ═══════════════════════════════════════════════════════════
  // NAVIGATION
  // ═══════════════════════════════════════════════════════════

  /**
   * Navigate to this page
   */
  async navigate() {
    await this.page.goto(this.url);
  }

  // ═══════════════════════════════════════════════════════════
  // ACTIONS
  // ═══════════════════════════════════════════════════════════

  /**
   * Get the text content of CartItemsList
   * @returns {Promise<string>}
   */
  async getCartItemsListText() {
    return await this.cartItemsList.textContent();
  }

  /**
   * Check if CartItemsList is visible
   * @returns {Promise<boolean>}
   */
  async isCartItemsListVisible() {
    return await this.cartItemsList.isVisible();
  }

  /**
   * Get the text content of TotalPrice
   * @returns {Promise<string>}
   */
  async getTotalPriceText() {
    return await this.totalPrice.textContent();
  }

  /**
   * Check if TotalPrice is visible
   * @returns {Promise<boolean>}
   */
  async isTotalPriceVisible() {
    return await this.totalPrice.isVisible();
  }

  /**
   * Click the CheckoutButton
   */
  async clickCheckoutButton() {
    await this.checkoutButton.click();
  }

  /**
   * Check if CheckoutButton is visible
   * @returns {Promise<boolean>}
   */
  async isCheckoutButtonVisible() {
    return await this.checkoutButton.isVisible();
  }

  /**
   * Click the RemoveItemButton
   */
  async clickRemoveItemButton() {
    await this.removeItemButton.click();
  }

  /**
   * Check if RemoveItemButton is visible
   * @returns {Promise<boolean>}
   */
  async isRemoveItemButtonVisible() {
    return await this.removeItemButton.isVisible();
  }

  /**
   * Get the text content of EmptyCartMessage
   * @returns {Promise<string>}
   */
  async getEmptyCartMessageText() {
    return await this.emptyCartMessage.textContent();
  }

  /**
   * Check if EmptyCartMessage is visible
   * @returns {Promise<boolean>}
   */
  async isEmptyCartMessageVisible() {
    return await this.emptyCartMessage.isVisible();
  }

}

module.exports = { CartPage };
