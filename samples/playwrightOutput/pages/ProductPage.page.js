/**
 * Page Object: ProductPage
 * ────────────────────────────────────────
 * Auto-generated from TOSCA Module: ProductPage
 * URL: https://demo-store.example.com/products
 * Elements: 5
 *
 * TOSCA Technical Type: HtmlDocument
 */

class ProductPage {

  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://demo-store.example.com/products';
  }

  // ═══════════════════════════════════════════════════════════
  // ELEMENT LOCATORS
  // ═══════════════════════════════════════════════════════════

  /**
   * ProductName
   * TOSCA Type: HtmlHeading
   * Locators: {"id":"product-title","tag":"h2"}
   */
  get productName() {
    return this.page.locator('#product-title');
  }

  /**
   * ProductPrice
   * TOSCA Type: HtmlSpan
   * Locators: {"id":"product-price","class":"price-tag"}
   */
  get productPrice() {
    return this.page.locator('#product-price');
  }

  /**
   * QuantityInput
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"quantity","type":"number"}
   */
  get quantityInput() {
    return this.page.locator('#quantity');
  }

  /**
   * AddToCartButton
   * TOSCA Type: HtmlButton
   * Locators: {"id":"add-to-cart","text":"Add to Cart"}
   */
  get addToCartButton() {
    return this.page.locator('#add-to-cart');
  }

  /**
   * SuccessMessage
   * TOSCA Type: HtmlDiv
   * Locators: {"class":"success-toast","id":"success-msg"}
   */
  get successMessage() {
    return this.page.locator('#success-msg');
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
   * Get the text content of ProductName
   * @returns {Promise<string>}
   */
  async getProductNameText() {
    return await this.productName.textContent();
  }

  /**
   * Check if ProductName is visible
   * @returns {Promise<boolean>}
   */
  async isProductNameVisible() {
    return await this.productName.isVisible();
  }

  /**
   * Get the text content of ProductPrice
   * @returns {Promise<string>}
   */
  async getProductPriceText() {
    return await this.productPrice.textContent();
  }

  /**
   * Check if ProductPrice is visible
   * @returns {Promise<boolean>}
   */
  async isProductPriceVisible() {
    return await this.productPrice.isVisible();
  }

  /**
   * Fill the QuantityInput field
   * @param {string} value - Text to enter
   */
  async fillQuantityInput(value) {
    await this.quantityInput.fill(value);
  }

  /**
   * Check if QuantityInput is visible
   * @returns {Promise<boolean>}
   */
  async isQuantityInputVisible() {
    return await this.quantityInput.isVisible();
  }

  /**
   * Click the AddToCartButton
   */
  async clickAddToCartButton() {
    await this.addToCartButton.click();
  }

  /**
   * Check if AddToCartButton is visible
   * @returns {Promise<boolean>}
   */
  async isAddToCartButtonVisible() {
    return await this.addToCartButton.isVisible();
  }

  /**
   * Get the text content of SuccessMessage
   * @returns {Promise<string>}
   */
  async getSuccessMessageText() {
    return await this.successMessage.textContent();
  }

  /**
   * Check if SuccessMessage is visible
   * @returns {Promise<boolean>}
   */
  async isSuccessMessageVisible() {
    return await this.successMessage.isVisible();
  }

}

module.exports = { ProductPage };
