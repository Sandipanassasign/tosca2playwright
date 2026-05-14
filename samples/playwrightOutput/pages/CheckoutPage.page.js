/**
 * Page Object: CheckoutPage
 * ────────────────────────────────────────
 * Auto-generated from TOSCA Module: CheckoutPage
 * URL: https://demo-store.example.com/checkout
 * Elements: 8
 *
 * TOSCA Technical Type: HtmlDocument
 */

class CheckoutPage {

  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://demo-store.example.com/checkout';
  }

  // ═══════════════════════════════════════════════════════════
  // ELEMENT LOCATORS
  // ═══════════════════════════════════════════════════════════

  /**
   * FirstNameField
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"first-name","placeholder":"First Name"}
   */
  get firstNameField() {
    return this.page.locator('#first-name');
  }

  /**
   * LastNameField
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"last-name","placeholder":"Last Name"}
   */
  get lastNameField() {
    return this.page.locator('#last-name');
  }

  /**
   * AddressField
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"address","placeholder":"Street Address"}
   */
  get addressField() {
    return this.page.locator('#address');
  }

  /**
   * CityField
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"city","placeholder":"City"}
   */
  get cityField() {
    return this.page.locator('#city');
  }

  /**
   * ZipCodeField
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"zipcode","placeholder":"ZIP Code"}
   */
  get zipCodeField() {
    return this.page.locator('#zipcode');
  }

  /**
   * PlaceOrderButton
   * TOSCA Type: HtmlButton
   * Locators: {"id":"place-order-btn","text":"Place Order"}
   */
  get placeOrderButton() {
    return this.page.locator('#place-order-btn');
  }

  /**
   * OrderConfirmation
   * TOSCA Type: HtmlDiv
   * Locators: {"id":"order-confirmation","class":"confirmation-box"}
   */
  get orderConfirmation() {
    return this.page.locator('#order-confirmation');
  }

  /**
   * OrderNumber
   * TOSCA Type: HtmlSpan
   * Locators: {"id":"order-number"}
   */
  get orderNumber() {
    return this.page.locator('#order-number');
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
   * Fill the FirstNameField field
   * @param {string} value - Text to enter
   */
  async fillFirstNameField(value) {
    await this.firstNameField.fill(value);
  }

  /**
   * Check if FirstNameField is visible
   * @returns {Promise<boolean>}
   */
  async isFirstNameFieldVisible() {
    return await this.firstNameField.isVisible();
  }

  /**
   * Fill the LastNameField field
   * @param {string} value - Text to enter
   */
  async fillLastNameField(value) {
    await this.lastNameField.fill(value);
  }

  /**
   * Check if LastNameField is visible
   * @returns {Promise<boolean>}
   */
  async isLastNameFieldVisible() {
    return await this.lastNameField.isVisible();
  }

  /**
   * Fill the AddressField field
   * @param {string} value - Text to enter
   */
  async fillAddressField(value) {
    await this.addressField.fill(value);
  }

  /**
   * Check if AddressField is visible
   * @returns {Promise<boolean>}
   */
  async isAddressFieldVisible() {
    return await this.addressField.isVisible();
  }

  /**
   * Fill the CityField field
   * @param {string} value - Text to enter
   */
  async fillCityField(value) {
    await this.cityField.fill(value);
  }

  /**
   * Check if CityField is visible
   * @returns {Promise<boolean>}
   */
  async isCityFieldVisible() {
    return await this.cityField.isVisible();
  }

  /**
   * Fill the ZipCodeField field
   * @param {string} value - Text to enter
   */
  async fillZipCodeField(value) {
    await this.zipCodeField.fill(value);
  }

  /**
   * Check if ZipCodeField is visible
   * @returns {Promise<boolean>}
   */
  async isZipCodeFieldVisible() {
    return await this.zipCodeField.isVisible();
  }

  /**
   * Click the PlaceOrderButton
   */
  async clickPlaceOrderButton() {
    await this.placeOrderButton.click();
  }

  /**
   * Check if PlaceOrderButton is visible
   * @returns {Promise<boolean>}
   */
  async isPlaceOrderButtonVisible() {
    return await this.placeOrderButton.isVisible();
  }

  /**
   * Get the text content of OrderConfirmation
   * @returns {Promise<string>}
   */
  async getOrderConfirmationText() {
    return await this.orderConfirmation.textContent();
  }

  /**
   * Check if OrderConfirmation is visible
   * @returns {Promise<boolean>}
   */
  async isOrderConfirmationVisible() {
    return await this.orderConfirmation.isVisible();
  }

  /**
   * Get the text content of OrderNumber
   * @returns {Promise<string>}
   */
  async getOrderNumberText() {
    return await this.orderNumber.textContent();
  }

  /**
   * Check if OrderNumber is visible
   * @returns {Promise<boolean>}
   */
  async isOrderNumberVisible() {
    return await this.orderNumber.isVisible();
  }

}

module.exports = { CheckoutPage };
