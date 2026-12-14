import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutOverviewPage extends BasePage {
  private productNamesLocator: Locator = this.page.getByRole("button", {
    name: /^View details for /,
  });
  private quantitiesLocator: Locator = this.page.getByTestId("item-quantity");
  private paymentInfoLocator: Locator =
    this.page.getByTestId("payment-info-value");
  private shippingInfoLocator: Locator = this.page.getByTestId(
    "shipping-info-value",
  );
  private subtotalLocator: Locator = this.page.getByTestId("subtotal-label");
  private taxLocator: Locator = this.page.getByTestId("tax-label");
  private totalLocator: Locator = this.page.getByTestId("total-label");
  private cancelLocator: Locator = this.page.getByRole("button", {
    name: "Cancel",
  });
  private finishLocator: Locator = this.page.getByRole("button", {
    name: "Finish",
  });

  async getProductNames() {
    await this.productNamesLocator.first().waitFor({ state: "visible" });
    return this.productNamesLocator.allInnerTexts();
  }

  async getQuantities() {
    await this.quantitiesLocator.first().waitFor({ state: "visible" });
    return this.quantitiesLocator.allTextContents();
  }

  async getPaymentInformation() {
    return this.paymentInfoLocator.innerText();
  }

  async getShippingInformation() {
    return this.shippingInfoLocator.innerText();
  }

  async getSubtotal() {
    return this.subtotalLocator.innerText();
  }

  async getTax() {
    return this.taxLocator.innerText();
  }

  async getTotal() {
    return this.totalLocator.innerText();
  }

  async cancelCheckout() {
    await this.cancelLocator.click();
  }

  async finishCheckout() {
    await this.finishLocator.click();
  }
}
