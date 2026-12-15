import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  private shoppingCartLocator: Locator = this.page.getByRole("button", {
    name: "Cart",
  });
  private checkoutLocator: Locator = this.page.getByRole("button", {
    name: "Checkout",
  });
  private cartProductNamesLocator = this.page.getByRole("button", {
    name: /^View details for /,
  });
  private cartProductPricesLocator = this.page.getByText(/^\$\d+\.\d{2}$/);
  private cartProductQuantitiesLocator = this.page.getByTestId("item-quantity");

  async openCart() {
    await this.shoppingCartLocator.click();
  }

  async checkout() {
    await this.checkoutLocator.click();
  }

  async getProductNames() {
    await this.cartProductNamesLocator.first().waitFor({ state: "visible" });
    return this.cartProductNamesLocator.allInnerTexts();
  }

  async getProductPrices() {
    await this.cartProductPricesLocator.first().waitFor({ state: "visible" });
    return this.cartProductPricesLocator.allInnerTexts();
  }

  async getProductQuantities() {
    await this.cartProductQuantitiesLocator.first().waitFor({
      state: "visible",
    });
    return this.cartProductQuantitiesLocator.allInnerTexts();
  }
}
