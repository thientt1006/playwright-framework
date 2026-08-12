import { Locator, Page } from "@playwright/test";
import { CheckoutPageLocators } from "../locators/CheckoutPageLocators";
import { CheckoutDto } from "../dto/checkoutDto";

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutTitle: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly cancelBtn: Locator;
  readonly continueBtn: Locator;
  readonly errorMsg: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutTitle = page.locator(CheckoutPageLocators.checkoutTitle);
    this.firstName = page.locator(CheckoutPageLocators.firstName);
    this.lastName = page.locator(CheckoutPageLocators.lastName);
    this.postalCode = page.locator(CheckoutPageLocators.postalCode);
    this.cancelBtn = page.locator(CheckoutPageLocators.cancelBtn);
    this.continueBtn = page.locator(CheckoutPageLocators.continueBtn);
    this.errorMsg = page.locator(CheckoutPageLocators.errorMsg);
  }

  async getCheckoutElements() {
    return {
      checkoutTitle: this.checkoutTitle,
      cancelBtn: this.cancelBtn,
      continueBtn: this.continueBtn,
    };
  }

  async fillCheckoutDetail(checkoutDto: CheckoutDto) {
    await this.firstName.fill(checkoutDto.firstName);
    await this.lastName.fill(checkoutDto.lastName);
    await this.postalCode.fill(checkoutDto.postalCode);
  }

  async clickOnCancelButton() {
    await this.cancelBtn.click();
  }

  async clickOnContinueButton() {
    await this.continueBtn.click();
  }

  async getErrorMessage() {
    return await this.errorMsg.textContent();
  }
}
