/**
 * Page Object: HomePage
 * ────────────────────────────────────────
 * Auto-generated from TOSCA Module: HomePage
 * URL: https://demo-store.example.com/home
 * Elements: 7
 *
 * TOSCA Technical Type: HtmlDocument
 */

class HomePage {

  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://demo-store.example.com/home';
  }

  // ═══════════════════════════════════════════════════════════
  // ELEMENT LOCATORS
  // ═══════════════════════════════════════════════════════════

  /**
   * WelcomeMessage
   * TOSCA Type: HtmlHeading
   * Locators: {"id":"welcome-msg","tag":"h1"}
   */
  get welcomeMessage() {
    return this.page.locator('#welcome-msg');
  }

  /**
   * SearchBox
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"search-input","placeholder":"Search products..."}
   */
  get searchBox() {
    return this.page.locator('#search-input');
  }

  /**
   * SearchButton
   * TOSCA Type: HtmlButton
   * Locators: {"id":"search-btn","text":"Search"}
   */
  get searchButton() {
    return this.page.locator('#search-btn');
  }

  /**
   * CartIcon
   * TOSCA Type: HtmlLink
   * Locators: {"id":"cart-icon","class":"nav-cart"}
   */
  get cartIcon() {
    return this.page.locator('#cart-icon');
  }

  /**
   * CartCount
   * TOSCA Type: HtmlSpan
   * Locators: {"id":"cart-count","class":"badge"}
   */
  get cartCount() {
    return this.page.locator('#cart-count');
  }

  /**
   * ProfileDropdown
   * TOSCA Type: HtmlButton
   * Locators: {"id":"profile-dropdown"}
   */
  get profileDropdown() {
    return this.page.locator('#profile-dropdown');
  }

  /**
   * LogoutLink
   * TOSCA Type: HtmlLink
   * Locators: {"id":"logout-link","text":"Logout"}
   */
  get logoutLink() {
    return this.page.locator('#logout-link');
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
   * Get the text content of WelcomeMessage
   * @returns {Promise<string>}
   */
  async getWelcomeMessageText() {
    return await this.welcomeMessage.textContent();
  }

  /**
   * Check if WelcomeMessage is visible
   * @returns {Promise<boolean>}
   */
  async isWelcomeMessageVisible() {
    return await this.welcomeMessage.isVisible();
  }

  /**
   * Fill the SearchBox field
   * @param {string} value - Text to enter
   */
  async fillSearchBox(value) {
    await this.searchBox.fill(value);
  }

  /**
   * Check if SearchBox is visible
   * @returns {Promise<boolean>}
   */
  async isSearchBoxVisible() {
    return await this.searchBox.isVisible();
  }

  /**
   * Click the SearchButton
   */
  async clickSearchButton() {
    await this.searchButton.click();
  }

  /**
   * Check if SearchButton is visible
   * @returns {Promise<boolean>}
   */
  async isSearchButtonVisible() {
    return await this.searchButton.isVisible();
  }

  /**
   * Click the CartIcon
   */
  async clickCartIcon() {
    await this.cartIcon.click();
  }

  /**
   * Check if CartIcon is visible
   * @returns {Promise<boolean>}
   */
  async isCartIconVisible() {
    return await this.cartIcon.isVisible();
  }

  /**
   * Get the text content of CartCount
   * @returns {Promise<string>}
   */
  async getCartCountText() {
    return await this.cartCount.textContent();
  }

  /**
   * Check if CartCount is visible
   * @returns {Promise<boolean>}
   */
  async isCartCountVisible() {
    return await this.cartCount.isVisible();
  }

  /**
   * Click the ProfileDropdown
   */
  async clickProfileDropdown() {
    await this.profileDropdown.click();
  }

  /**
   * Check if ProfileDropdown is visible
   * @returns {Promise<boolean>}
   */
  async isProfileDropdownVisible() {
    return await this.profileDropdown.isVisible();
  }

  /**
   * Click the LogoutLink
   */
  async clickLogoutLink() {
    await this.logoutLink.click();
  }

  /**
   * Check if LogoutLink is visible
   * @returns {Promise<boolean>}
   */
  async isLogoutLinkVisible() {
    return await this.logoutLink.isVisible();
  }

}

module.exports = { HomePage };
