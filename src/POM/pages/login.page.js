const BasePage = require('./base.page');

class LoginPage extends BasePage {
  get usernameInput() {
    return $('#user-name');
  }
  get passwordInput() {
    return $('#password');
  }
  get loginButton() {
    return $('input[data-test="login-button"]');
  }
  get errorMessage() {
    return $('h3[data-test="error"]');
  }

  async open() {
    await super.open('/');
  }

  /**
   * Standard user login
   * @param {string} username - User name.
   * @param {string} password - Password.
   */
  async login(username, password) {
    if (username) {
      await this.setValue(this.usernameInput, username);
    }
    if (password) {
      await this.setValue(this.passwordInput, password);
    }
    await this.click(this.loginButton);
  }

  /*
    Type any credentials in username.
    Enter password.
    Clear the inputs.
    Hit the "Login" button.
   */
  async loginWithEmptyCredentials() {
    await this.setValue(this.usernameInput, 'test_user');
    await this.setValue(this.passwordInput, 'test_password');
    await this.clearInputField(this.usernameInput);
    await this.clearInputField(this.passwordInput);
    await this.click(this.loginButton);
  }

  /* 
    Type any credentials in username.
    Enter password.
    Clear the "Password" input.
    Hit the "Login" button.
   */
  async loginWithUsernameOnly(username, password) {
    await this.setValue(this.usernameInput, username);
    await this.setValue(this.passwordInput, password);
    await this.clearInputField(this.passwordInput);
    await this.click(this.loginButton);
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async expectErrorMessage(expected) {
    await this.verifyElementHasText(this.errorMessage, expected);
  }
}

module.exports = new LoginPage();
