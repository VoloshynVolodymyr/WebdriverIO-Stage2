const BasePage = require("./base.page");

class LoginPage extends BasePage {
  get usernameInput() {
    return $("#user-name");
  }
  get passwordInput() {
    return $("#password");
  }
  get loginButton() {
    return $('input[data-test="login-button"]');
  }
  get errorMessage() {
    return $('h3[data-test="error"]');
  }

  async open() {
    await super.open("/");
  }

  /**
   * Standard user login
   * @param {string} username - User name.
   * @param {string} password - Password.
   */
  async login({
    username = "",
    password = "",
    clearUsername = false,
    clearPassword = false,
  } = {}) {
    if (username) {
      await this.setValue(this.usernameInput, username);
    }
    if (password) {
      await this.setValue(this.passwordInput, password);
    }
    if (clearUsername) {
      await this.clearInputField(this.usernameInput);
    }
    if (clearPassword) {
      await this.clearInputField(this.passwordInput);
    }
    await this.click(this.loginButton);
  }

  async loginWithCredentials(username, password) {
    await this.login({ username, password });
  }

  async loginWithEmptyCredentials(user) {
    await this.login({
      username: user.username,
      password: user.password,
      clearUsername: true,
      clearPassword: true,
    });
  }

  async loginWithUsernameOnly(user) {
    await this.login({
      username: user.username,
      password: user.password,
      clearPassword: true,
    });
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async expectErrorMessage(expected) {
    await this.verifyElementHasText(this.errorMessage, expected);
  }
}

module.exports = new LoginPage();
