import { Page } from "@playwright/test";

export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goToByUrl(path: string = "") {
    await this.page.goto(path, { waitUntil: "domcontentloaded" });
  }

  async getPageUrl() {
    return this.page.url();
  }
}
