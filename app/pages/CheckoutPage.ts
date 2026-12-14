import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  private firstNameLocator: Locator = this.page.getByRole("textbox", {
    name: "First Name",
  });
  private lastNameLocator: Locator = this.page.getByRole("textbox", {
    name: "Last Name",
  });
  private postalCodeLocator: Locator = this.page.getByRole("textbox", {
    name: "Zip/Postal Code",
  });
  private cancelLocator: Locator = this.page.getByRole("button", {
    name: "Cancel",
  });
  private continueLocator: Locator = this.page.getByRole("button", {
    name: "Continue",
  });

  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string,
  ) {
    await this.firstNameLocator.fill(firstName);
    await this.lastNameLocator.fill(lastName);
    await this.postalCodeLocator.fill(postalCode);
  }

  async continueToOverview() {
    await this.continueLocator.click();
  }

  async cancelCheckout() {
    await this.cancelLocator.click();
  }
}
