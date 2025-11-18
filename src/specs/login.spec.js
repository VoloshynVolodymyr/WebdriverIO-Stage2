const { loginPage, inventoryPage } = require("../POM/pages");
const {
  validUsers,
  invalidUsers,
  errorMessages,
  pageTitles,
} = require("../test-data/login.data.js");
describe("EPAM final task", () => {
  beforeEach(async () => {
    await browser.maximizeWindow();
    await loginPage.open();
  });

  it("UC-1: Test Login form with empty credentials", async () => {
    await loginPage.loginWithEmptyCredentials(validUsers[0]);
    await loginPage.expectErrorMessage(errorMessages.USERNAME_REQUIRED);
  });

  it("UC-2: Test Login form with credentials by passing Username", async () => {
    await loginPage.loginWithUsernameOnly(validUsers[0]);
    await loginPage.expectErrorMessage(errorMessages.PASSWORD_REQUIRED);
  });

  validUsers.forEach((user) => {
    it(`UC-3: Test Login form with ${user.description} credentials`, async () => {
      await loginPage.loginWithCredentials(user.username, user.password);
      await inventoryPage.verifyElementHasText(
        inventoryPage.pageTitle,
        pageTitles.INVENTORY,
      );
    });
  });

  it(`UC-3: Test Login form with ${invalidUsers[0].description} credentials`, async () => {
    await loginPage.loginWithCredentials(
      invalidUsers[0].username,
      invalidUsers[0].password,
    );
    await loginPage.expectErrorMessage(errorMessages.LOCKED_OUT);
  });

  it(`UC-3: Test Login form with ${invalidUsers[1].description} credentials`, async () => {
    await loginPage.loginWithCredentials(
      invalidUsers[1].username,
      invalidUsers[1].password,
    );
    await inventoryPage.waitForElementDisplayed(
      inventoryPage.firstItemTitle,
      5000,
    );

    expect(await inventoryPage.areFirstTwoImagesDifferent()).toBe(false);
  });

  it(`UC-3: Test Login form with ${invalidUsers[2].description} credentials`, async () => {
    await loginPage.loginWithCredentials(
      invalidUsers[2].username,
      invalidUsers[2].password,
    );
    await inventoryPage.waitForElementDisplayed(
      inventoryPage.firstItemTitle,
      5000,
    );

    const hasVisualFailure = await inventoryPage.isMenuImageVisualFailure();
    expect(hasVisualFailure).toBe(true);
  });
});
