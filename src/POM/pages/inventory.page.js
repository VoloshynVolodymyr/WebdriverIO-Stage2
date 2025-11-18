const BasePage = require("./base.page");
const { visual } = require("./../../test-data/login.data.js");

class InventoryPage extends BasePage {
  get pageTitle() {
    return $(".app_logo");
  }
  get firstItemTitle() {
    return $('[data-test="inventory-item-name"]');
  }
  get burgerButton() {
    return $(".bm-burger-button");
  }
  get menuImage() {
    return this.burgerButton.$("img.bm-icon");
  }
  get backpackImages() {
    return $$("img.inventory_item_img");
  }

  async areFirstTwoImagesDifferent() {
    const images = await this.backpackImages;
    const firstImageSrc = await images[0].getAttribute("src");
    const secondImageSrc = await images[1].getAttribute("src");

    return firstImageSrc !== secondImageSrc;
  }

  async getMenuImageClass() {
    return await this.menuImage.getAttribute("class");
  }

  async isMenuImageVisualFailure() {
    const classList = await this.getMenuImageClass();
    return classList.includes(visual.FAILURE_CLASS);
  }
}

module.exports = new InventoryPage();
