import { Locator, Page } from "@playwright/test";
import { LoginLocators } from "../locators/LoginLocators";

export class LoginPage {
  readonly page: Page;
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameInput = page.locator(LoginLocators.userNameInput);
    this.passwordInput = page.locator(LoginLocators.passwordInput);
    this.loginBtn = page.locator(LoginLocators.loginBtn);
  }

  async login(username: string, password: string) {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }
}
