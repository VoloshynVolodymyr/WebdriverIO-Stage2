const BasePage = require('./base.page');

class InventoryPage extends BasePage {
  get pageTitle() {
    return $('.app_logo');
  }
  get firstItemTitle() {
    return $('[data-test="inventory-item-name"]');
  }
  get burgerButton() {
    return $('.bm-burger-button');
  }
  get menuImage() {
    return this.burgerButton.$('img.bm-icon');
  }
  get backpackImage() {
    return $('[data-test="inventory-item-sauce-labs-backpack-img"]');
  }
  get sortDropdown() {
    return $('select[data-test="product-sort-container"]');
  }

  async getMenuImageClass() {
    return await this.menuImage.getAttribute('class');
  }

  async getBackpackImageSrc() {
    return await this.backpackImage.getAttribute('src');
  }

  async isMenuImageVisualFailure() {
    const classList = await this.getMenuImageClass();
    return classList.includes('visual_failure');
  }

  /**
   * Calls a sort that results in a JS allert for 'problem_user'.
   */
  async sortItemsByPriceLowToHigh() {
    await this.sortDropdown.selectByVisibleText('Price (low to high)');
  }
}

module.exports = new InventoryPage();
