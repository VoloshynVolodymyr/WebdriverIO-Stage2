class BasePage {
  async open(path = "") {
    await browser.maximizeWindow();
    await browser.url(path);
  }

  async waitForElementDisplayed(element, timeout = 5000) {
    await element.waitForDisplayed({ timeout });
  }

  async click(element) {
    await this.waitForElementDisplayed(element);
    await element.click();
  }

  async setValue(element, value) {
    await this.waitForElementDisplayed(element);
    await element.setValue(value);
  }

  async clearInputField(element) {
    await this.click(element);
    await browser.keys(["Control", "a"]);
    await browser.keys("Delete");
  }

  async getText(element) {
    await this.waitForElementDisplayed(element);
    return await element.getText();
  }

  async verifyElementHasText(element, expectedText, timeout = 5000) {
    await this.waitForElementDisplayed(element, timeout);
    await expect(element).toHaveText(expectedText);
  }
}

module.exports = BasePage;
