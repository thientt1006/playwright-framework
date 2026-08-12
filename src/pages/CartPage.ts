import { Locator, Page } from "@playwright/test";
import { CartPageLocators } from "../locators/CartPageLocators";

export class CartPage {
  readonly page: Page;
  readonly cartTitle: Locator;
  readonly continueShoppingBtn: Locator;
  readonly checkoutBtn: Locator;
  readonly productNames: Locator;
  readonly productDescriptions: Locator;
  readonly productPrices: Locator;
  readonly removeBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTitle = page.locator(CartPageLocators.cartTitle);
    this.continueShoppingBtn = page.locator(
      CartPageLocators.continueShoppingBtn,
    );
    this.checkoutBtn = page.locator(CartPageLocators.checkoutBtn);
    this.productNames = page.locator(CartPageLocators.productNames);
    this.productDescriptions = page.locator(
      CartPageLocators.productDescriptions,
    );
    this.productPrices = page.locator(CartPageLocators.productPrices);
    this.removeBtn = page.locator(CartPageLocators.removeBtn);
  }

  async clickOnContinueShopping() {
    await this.continueShoppingBtn.click();
  }

  async getCartPageElements() {
    return {
      cartTitle: this.cartTitle,
      shoppingCart: this.continueShoppingBtn,
      checkout: this.checkoutBtn,
    };
  }

  async getCartProducts() {
    const allNames = await this.productNames.allTextContents();
    const allDescriptions = await this.productDescriptions.allTextContents();
    const allPrices = await this.productPrices.allTextContents();

    const allCartProducts = allNames.map((_, i) => ({
      name: allNames[i].trim(),
      description: allDescriptions[i].trim(),
      price: allPrices[i].trim(),
    }));

    return allCartProducts;
  }

  async removeFirstProduct() {
    await this.removeBtn.first().click();
  }

  async removeAllProduct() {
    let count = await this.removeBtn.count();
    while (count > 0) {
      await this.removeBtn.first().click();
      count = await this.removeBtn.count();
    }
  }

  async removeSpecificProducts(productNames: string[]) {
    for (const name of productNames) {
      const allNames = await this.productNames.allTextContents();
      const index = allNames.findIndex((n) => n.trim() === name);

      if (index === -1) {
        throw new Error(`Product "${name}" not found in cart`);
      }

      await this.removeBtn.nth(index).click();
    }
  }

  async clickOnCheckoutButton() {
    await this.checkoutBtn.click();
  }
}
