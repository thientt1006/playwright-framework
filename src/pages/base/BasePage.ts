import { Locator, Page } from "@playwright/test";

export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigationTo(path: string): Promise<void> {
    await this.page.goto(path);
  }
}
