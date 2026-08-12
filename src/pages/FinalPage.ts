import { Locator, Page } from "@playwright/test";
import { FinalPageLocators } from "../locators/FinalPageLocators";

export class FinalPage {
  readonly page: Page;
  readonly checkoutCompleteTitle: Locator;
  readonly successMsg: Locator;
  readonly backHomeBtn: Locator;
  readonly generatePdfOrderBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutCompleteTitle = page.locator(
      FinalPageLocators.checkoutCompleteTitle,
    );
    this.successMsg = page.locator(FinalPageLocators.successMsg);
    this.backHomeBtn = page.locator(FinalPageLocators.backHomeBtn);
    this.generatePdfOrderBtn = page.locator(
      FinalPageLocators.generatePdfOrderBtn,
    );
  }

  async getFinalPageElements() {
    return {
      checkoutCompleteTitle: this.checkoutCompleteTitle,
      successMsg: this.successMsg,
      backHomeBtn: this.backHomeBtn,
      generatePdfOrderBtn: this.generatePdfOrderBtn,
    };
  }

  async getSuccessMsgText() {
    return await this.successMsg.textContent();
  }

  async clickOnBackHomeButton() {
    await this.backHomeBtn.click();
  }

  async clickOnGeneratePdfOrderButton() {
    await this.generatePdfOrderBtn.click();
  }
}
