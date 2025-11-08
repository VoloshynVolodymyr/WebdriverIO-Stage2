const { validUsers, invalidUsers } = require("../test-data/login.data.js");
describe("EPAM final task", () => {
  beforeEach(async () => {
    await browser.maximizeWindow();
    await browser.url("/");
  });

  it("UC-1: Test Login form with empty credentials", async () => {
    const usernameInput = $("#user-name");
    const passwordInput = $("#password");
    const loginButton = $('input[data-test="login-button"]');
    const errorMessage = $('h3[data-test="error"]');

    await usernameInput.setValue("test_user");
    await passwordInput.setValue("test_password");

    await clearInputField(usernameInput);
    await clearInputField(passwordInput);
    await loginButton.click();

    await errorMessage.waitForDisplayed();
    await expect(errorMessage).toHaveText("Epic sadface: Username is required");
  });

  it("UC-2: Test Login form with credentials by passing Username", async () => {
    const usernameInput = $("#user-name");
    const passwordInput = $("#password");
    const loginButton = $('input[data-test="login-button"]');
    const errorMessage = $('h3[data-test="error"]');

    await usernameInput.setValue(validUsers[0].username);
    await passwordInput.setValue(validUsers[0].password);

    await clearInputField(passwordInput);
    await loginButton.click();

    await errorMessage.waitForDisplayed();
    await expect(errorMessage).toHaveText("Epic sadface: Password is required");
  });

  validUsers.forEach((user) => {
    it(`UC-3: Test Login form with ${user.description} credentials`, async () => {
      const usernameInput = $("#user-name");
      const passwordInput = $("#password");
      const loginButton = $('input[data-test="login-button"]');
      const pageTitle = $(".app_logo");

      await usernameInput.setValue(user.username);
      await passwordInput.setValue(user.password);

      await loginButton.click();

      await pageTitle.waitForDisplayed();
      await expect(pageTitle).toHaveText("Swag Labs");
    });
  });

  it(`UC-3: Test Login form with ${invalidUsers[0].description} credentials`, async () => {
    const usernameInput = $("#user-name");
    const passwordInput = $("#password");
    const loginButton = $('input[data-test="login-button"]');
    const errorMessage = $('h3[data-test="error"]');

    await usernameInput.setValue(invalidUsers[0].username);
    await passwordInput.setValue(invalidUsers[0].password);

    await loginButton.click();

    await errorMessage.waitForDisplayed();
    await expect(errorMessage).toHaveText(invalidUsers[0].expectedError);
  });

  it(`UC-3: Test Login form with ${invalidUsers[1].description} credentials`, async () => {
    const usernameInput = $("#user-name");
    const passwordInput = $("#password");
    const loginButton = $('input[data-test="login-button"]');
    const firstItemTitle = $('[data-test="inventory-item-name"]');

    await usernameInput.setValue(invalidUsers[1].username);
    await passwordInput.setValue(invalidUsers[1].password);

    await loginButton.click();

    await firstItemTitle.waitForDisplayed();
    const image = $('[data-test="inventory-item-sauce-labs-backpack-img"]');
    const actualSrc = await image.getAttribute("src");
    await expect(actualSrc).toBe(
      "/static/media/sl-404.168b1cce10384b857a6f.jpg"
    );
  });

  it(`UC-3: Test Login form with ${invalidUsers[2].description} credentials`, async () => {
    const usernameInput = $("#user-name");
    const passwordInput = $("#password");
    const loginButton = $('input[data-test="login-button"]');
    const firstItemTitle = $('[data-test="inventory-item-name"]');

    await usernameInput.setValue(invalidUsers[2].username);
    await passwordInput.setValue(invalidUsers[2].password);

    await loginButton.click();

    await firstItemTitle.waitForDisplayed();
    const burgerButton = $(".bm-burger-button");
    const menuImage = burgerButton.$("img.bm-icon");

    await expect(menuImage).toExist();
    await expect(menuImage).toHaveElementClass("visual_failure");
  });
  async function clearInputField(element) {
    await element.click();
    await browser.keys(["Control", "a"]);
    await browser.keys("Delete");
  }
});
