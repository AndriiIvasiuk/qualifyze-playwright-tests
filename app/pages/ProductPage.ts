import { Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductPage extends BasePage {
  private productDetailsLocator = this.page.locator(".inventory_details");
  private addToCartLocator: Locator = this.page.getByRole("button", {
    name: "Add to cart",
    exact: true,
  });
  private productNameLocator: Locator = this.productDetailsLocator.getByTestId(
    "inventory-item-name",
  );
  private productPriceLocator: Locator = this.productDetailsLocator.getByTestId(
    "inventory-item-price",
  );

  async getProductName() {
    return this.productNameLocator.innerText();
  }

  async getProductPrice() {
    return this.productPriceLocator.innerText();
  }

  async addProductToCart() {
    await this.addToCartLocator.click();
  }
}
