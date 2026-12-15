import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutCompletePage extends BasePage {
  private confirmationHeaderLocator: Locator =
    this.page.getByTestId("complete-header");

  async getConfirmationHeader() {
    return this.confirmationHeaderLocator.innerText();
  }
}
