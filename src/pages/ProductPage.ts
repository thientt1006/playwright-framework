import { Locator, Page } from "@playwright/test";
import { ProductPageLocators } from "../locators/ProductPageLocators";

export class ProductPage {
  readonly page: Page;
  readonly settingIcon: Locator;
  readonly logoutLink: Locator;
  readonly aboutLink: Locator;
  readonly bookDemoBtn: Locator;
  readonly startFreeBtn: Locator;
  readonly productNames: Locator;
  readonly productDescriptions: Locator;
  readonly productPrices: Locator;
  readonly addToCartBtn: Locator;
  readonly filterDropdown: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.settingIcon = page.locator(ProductPageLocators.settingIcon);
    this.logoutLink = page.locator(ProductPageLocators.logoutLink);
    this.aboutLink = page.locator(ProductPageLocators.aboutLink);
    this.bookDemoBtn = page.locator(ProductPageLocators.bookDemoBtn);
    this.startFreeBtn = page.locator(ProductPageLocators.startFreeBtn);
    this.productNames = page.locator(ProductPageLocators.productNames);
    this.productDescriptions = page.locator(
      ProductPageLocators.productDescriptions,
    );
    this.productPrices = page.locator(ProductPageLocators.productPrices);
    this.addToCartBtn = page.locator(ProductPageLocators.addToCartBtn);
    this.filterDropdown = page.locator(ProductPageLocators.filterDropdown);
    this.cartLink = page.locator(ProductPageLocators.cartLink);
  }

  async logout() {
    await this.settingIcon.click();
    await this.logoutLink.click();
  }

  async openAboutPage() {
    await this.settingIcon.click();
    await this.aboutLink.click();
  }

  async validateAllProductsDisplayed() {
    const productNames = await this.productNames.allTextContents();
    const productDescriptions =
      await this.productDescriptions.allTextContents();
    const productPrices = await this.productPrices.allTextContents();
    const buttonCount = await this.addToCartBtn.count();

    if (productNames.length === 0) {
      throw new Error("No products found");
    }

    if (
      productNames.length !== productDescriptions.length ||
      productNames.length !== productPrices.length ||
      productNames.length !== buttonCount
    ) {
      throw new Error("Mismatch between product details");
    }
  }

  async addFirstProductToCart() {
    await this.addToCartBtn.first().click();
  }

  async addAllProductToCart() {
    const count = await this.addToCartBtn.count();
    for (let i = 0; i < count; i++) {
      await this.addToCartBtn.nth(i).click();
      await this.page.waitForTimeout(3000);
    }
  }

  async addSpecificProductToCart(productNames: string[]) {
    const allNames = await this.productNames.allTextContents();

    for (let i = 0; i < allNames.length; i++) {
      if (productNames.includes(allNames[i].trim())) {
        await this.addToCartBtn.nth(i).click();
        await this.page.waitForTimeout(3000);
      }
    }
  }

  async filterByNameAtoZ() {
    await this.filterDropdown.selectOption("az");
    await this.page.waitForTimeout(3000);
  }

  async filterByNameZtoA() {
    await this.filterDropdown.selectOption("za");
    await this.page.waitForTimeout(3000);
  }

  async filterByPriceLowToHigh() {
    await this.filterDropdown.selectOption("lohi");
    await this.page.waitForTimeout(3000);
  }

  async filterByPriceHighToLow() {
    await this.filterDropdown.selectOption("hilo");
    await this.page.waitForTimeout(3000);
  }

  async getProductNames() {
    return await this.productNames.allTextContents();
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();
    return prices.map((price) => parseFloat(price.replace("$", "")));
  }

  async clickOnCartLink() {
    await this.cartLink.click();
  }

  async getFirstProductDetail() {
    const name = await this.productNames.first().textContent();
    const description = await this.productDescriptions.first().textContent();
    const price = await this.productPrices.first().textContent();

    return {
      name: name?.trim(),
      description: description?.trim(),
      price: price?.trim(),
    };
  }

  async getAllProductDetail() {
    const allNames = await this.productNames.allTextContents();
    const allDescriptions = await this.productDescriptions.allTextContents();
    const allPrices = await this.productPrices.allTextContents();

    const allProducts = allNames.map((_, i) => ({
      name: allNames[i].trim(),
      description: allDescriptions[i].trim(),
      price: allPrices[i].trim(),
    }));

    return allProducts;
  }

  async getSpecificProductDetail(productNames: string[]) {
    const allNames = await this.productNames.allTextContents();
    const allDescriptions = await this.productDescriptions.allTextContents();
    const allPrices = await this.productPrices.allTextContents();

    const allProducts = allNames.map((_, i) => ({
      name: allNames[i].trim(),
      description: allDescriptions[i].trim(),
      price: allPrices[i].trim(),
    }));

    return allProducts.filter((p) => productNames.includes(p.name));
  }
}
