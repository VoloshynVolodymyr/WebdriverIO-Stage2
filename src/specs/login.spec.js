const { loginPage, inventoryPage } = require('../POM/pages');
const { validUsers, invalidUsers } = require('../test-data/login.data.js');
describe('EPAM final task', () => {
  beforeEach(async () => {
    await browser.maximizeWindow();
    await loginPage.open();
  });

  it('UC-1: Test Login form with empty credentials', async () => {
    await loginPage.loginWithEmptyCredentials();
    await loginPage.expectErrorMessage('Epic sadface: Username is required');
  });

  it('UC-2: Test Login form with credentials by passing Username', async () => {
    await loginPage.loginWithUsernameOnly(
      validUsers[0].username,
      validUsers[0].password,
    );
    await loginPage.expectErrorMessage('Epic sadface: Password is required');
  });

  validUsers.forEach((user) => {
    it(`UC-3: Test Login form with ${user.description} credentials`, async () => {
      await loginPage.login(user.username, user.password);
      await inventoryPage.verifyElementHasText(
        inventoryPage.pageTitle,
        'Swag Labs',
      );
    });
  });

  it(`UC-3: Test Login form with ${invalidUsers[0].description} credentials`, async () => {
    await loginPage.login(invalidUsers[0].username, invalidUsers[0].password);
    await loginPage.expectErrorMessage(invalidUsers[0].expectedError);
  });

  it(`UC-3: Test Login form with ${invalidUsers[1].description} credentials`, async () => {
    await loginPage.login(invalidUsers[1].username, invalidUsers[1].password);
    await inventoryPage.waitForElementDisplayed(
      await inventoryPage.firstItemTitle,
    );

    await expect(await inventoryPage.getBackpackImageSrc()).toBe(
      '/static/media/sl-404.168b1cce10384b857a6f.jpg',
    );
  });

  it(`UC-3: Test Login form with ${invalidUsers[2].description} credentials`, async () => {
    await loginPage.login(invalidUsers[2].username, invalidUsers[2].password);
    await inventoryPage.waitForElementDisplayed(
      await inventoryPage.firstItemTitle,
    );

    const hasVisualFailure = await inventoryPage.isMenuImageVisualFailure();
    expect(hasVisualFailure).toBe(true);
  });
});
