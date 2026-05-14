/**
 * Page Object: LoginPage
 * ────────────────────────────────────────
 * Auto-generated from TOSCA Module: LoginPage
 * URL: https://demo-store.example.com/login
 * Elements: 6
 *
 * TOSCA Technical Type: HtmlDocument
 */

class LoginPage {

  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://demo-store.example.com/login';
  }

  // ═══════════════════════════════════════════════════════════
  // ELEMENT LOCATORS
  // ═══════════════════════════════════════════════════════════

  /**
   * UsernameField
   * TOSCA Type: HtmlInputText
   * Locators: {"id":"username","type":"text","placeholder":"Enter your email"}
   */
  get usernameField() {
    return this.page.locator('#username');
  }

  /**
   * PasswordField
   * TOSCA Type: HtmlInputPassword
   * Locators: {"id":"password","type":"password","placeholder":"Enter your password"}
   */
  get passwordField() {
    return this.page.locator('#password');
  }

  /**
   * LoginButton
   * TOSCA Type: HtmlButton
   * Locators: {"id":"btn-login","text":"Sign In"}
   */
  get loginButton() {
    return this.page.locator('#btn-login');
  }

  /**
   * ErrorMessage
   * TOSCA Type: HtmlDiv
   * Locators: {"class":"error-message","id":"login-error"}
   */
  get errorMessage() {
    return this.page.locator('#login-error');
  }

  /**
   * RememberMeCheckbox
   * TOSCA Type: HtmlInputCheckbox
   * Locators: {"id":"remember-me"}
   */
  get rememberMeCheckbox() {
    return this.page.locator('#remember-me');
  }

  /**
   * ForgotPasswordLink
   * TOSCA Type: HtmlLink
   * Locators: {"text":"Forgot Password?","href":"/forgot-password"}
   */
  get forgotPasswordLink() {
    return this.page.getByRole('link', { name: 'Forgot Password?' });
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
   * Fill the UsernameField field
   * @param {string} value - Text to enter
   */
  async fillUsernameField(value) {
    await this.usernameField.fill(value);
  }

  /**
   * Check if UsernameField is visible
   * @returns {Promise<boolean>}
   */
  async isUsernameFieldVisible() {
    return await this.usernameField.isVisible();
  }

  /**
   * Fill the PasswordField field
   * @param {string} value - Text to enter
   */
  async fillPasswordField(value) {
    await this.passwordField.fill(value);
  }

  /**
   * Check if PasswordField is visible
   * @returns {Promise<boolean>}
   */
  async isPasswordFieldVisible() {
    return await this.passwordField.isVisible();
  }

  /**
   * Click the LoginButton
   */
  async clickLoginButton() {
    await this.loginButton.click();
  }

  /**
   * Check if LoginButton is visible
   * @returns {Promise<boolean>}
   */
  async isLoginButtonVisible() {
    return await this.loginButton.isVisible();
  }

  /**
   * Get the text content of ErrorMessage
   * @returns {Promise<string>}
   */
  async getErrorMessageText() {
    return await this.errorMessage.textContent();
  }

  /**
   * Check if ErrorMessage is visible
   * @returns {Promise<boolean>}
   */
  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }

  /**
   * Check or uncheck the RememberMeCheckbox
   * @param {boolean} checked - Whether to check or uncheck
   */
  async setRememberMeCheckbox(checked = true) {
    if (checked) {
      await this.rememberMeCheckbox.check();
    } else {
      await this.rememberMeCheckbox.uncheck();
    }
  }

  /**
   * Check if RememberMeCheckbox is visible
   * @returns {Promise<boolean>}
   */
  async isRememberMeCheckboxVisible() {
    return await this.rememberMeCheckbox.isVisible();
  }

  /**
   * Click the ForgotPasswordLink
   */
  async clickForgotPasswordLink() {
    await this.forgotPasswordLink.click();
  }

  /**
   * Check if ForgotPasswordLink is visible
   * @returns {Promise<boolean>}
   */
  async isForgotPasswordLinkVisible() {
    return await this.forgotPasswordLink.isVisible();
  }

}

module.exports = { LoginPage };
