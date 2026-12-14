import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutCompletePage extends BasePage {
  private confirmationHeaderLocator: Locator =
    this.page.getByTestId("complete-header");
  private confirmationMessageLocator: Locator =
    this.page.getByTestId("complete-text");
  private ponyExpressImageLocator: Locator = this.page.getByRole("img", {
    name: "Pony Express",
  });
  private backHomeLocator: Locator = this.page.getByRole("button", {
    name: "Back Home",
  });
  private generatePdfLocator: Locator = this.page.getByRole("button", {
    name: "Generate PDF order",
  });

  async getConfirmationHeader() {
    return this.confirmationHeaderLocator.innerText();
  }

  async getConfirmationMessage() {
    return this.confirmationMessageLocator.innerText();
  }

  async isConfirmationImageVisible() {
    return this.ponyExpressImageLocator.isVisible();
  }

  async goBackHome() {
    await this.backHomeLocator.click();
  }

  async generatePdfOrder() {
    await this.generatePdfLocator.click();
  }
}
