import { Locator, Page } from "@playwright/test";
import { CheckoutOverviewPageLocators } from "../locators/CheckoutOverviewPageLocators";

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly checkoutOverviewTitle: Locator;
  readonly productNames: Locator;
  readonly productDescriptions: Locator;
  readonly productPrices: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly cancelBtn: Locator;
  readonly finishBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutOverviewTitle = page.locator(
      CheckoutOverviewPageLocators.checkoutOverviewTitle,
    );
    this.productNames = page.locator(CheckoutOverviewPageLocators.productNames);
    this.productDescriptions = page.locator(
      CheckoutOverviewPageLocators.productDescriptions,
    );
    this.productPrices = page.locator(
      CheckoutOverviewPageLocators.productPrices,
    );
    this.itemTotal = page.locator(CheckoutOverviewPageLocators.itemTotal);
    this.tax = page.locator(CheckoutOverviewPageLocators.tax);
    this.total = page.locator(CheckoutOverviewPageLocators.total);
    this.cancelBtn = page.locator(CheckoutOverviewPageLocators.cancelBtn);
    this.finishBtn = page.locator(CheckoutOverviewPageLocators.finishBtn);
  }

  async getCheckoutOverviewElements() {
    return {
      checkoutOverviewTitle: this.checkoutOverviewTitle,
      cancelBtn: this.cancelBtn,
      finishBtn: this.finishBtn,
    };
  }

  async getOverviewProducts() {
    const allNames = await this.productNames.allTextContents();
    const allDescriptions = await this.productDescriptions.allTextContents();
    const allPrices = await this.productPrices.allTextContents();

    const allOverviewProducts = allNames.map((_, i) => ({
      name: allNames[i].trim(),
      description: allDescriptions[i].trim(),
      price: allPrices[i].trim(),
    }));

    return allOverviewProducts;
  }

  async getItemTotal() {
    const itemTotal = await this.itemTotal.textContent();
    if (!itemTotal) {
      throw new Error("❌ Test Fail: Cannot get Item Total from Web Element!");
    }

    return parseFloat(itemTotal.replace("Item total: $", "").trim());
  }

  async getTax() {
    const tax = await this.tax.textContent();
    if (!tax) {
      throw new Error("❌ Test Fail: Cannot get Tax from Web Element!");
    }

    return parseFloat(tax.replace("Tax: $", "").trim());
  }

  async getTotal() {
    const total = await this.total.textContent();
    if (!total) {
      throw new Error("❌ Test Fail: Cannot get Total from Web Element!");
    }

    return parseFloat(total.replace("Total: $", "").trim());
  }

  async clickOnCancelButton() {
    await this.cancelBtn.click();
  }

  async clickOnFinishButton() {
    await this.finishBtn.click();
  }
}
