import { BasePage } from "./BasePage";
import { Locator, Page } from "@playwright/test";

export class ProductListingPage extends BasePage {
  private addToCartLocator: Locator = this.page.getByRole("button", {
    name: "Add to cart",
    exact: true,
  });
  private productNameLocator: Locator = this.page.locator(
    '[data-test="inventory-item-name"]',
  );
  private productPriceLocator: Locator = this.page.getByTestId(
    "inventory-item-price",
  );
  private sortProductsLocator: Locator = this.page.getByRole("combobox", {
    name: "Sort products",
  });

  async getRandomProductIndex() {
    const productCount = await this.getProductCount();
    if (productCount === 0) {
      throw new Error("No products are available");
    }

    return Math.floor(Math.random() * productCount);
  }

  async getProductCount() {
    return this.productNameLocator.count();
  }

  async getProductName(index: number) {
    return this.productNameLocator.nth(index).innerText();
  }

  async getProductPrice(index: number) {
    return this.productPriceLocator.nth(index).innerText();
  }

  async getProductNames() {
    return this.productNameLocator.allTextContents();
  }

  async getProductPrices() {
    return this.productPriceLocator.allTextContents();
  }

  async sortProducts(sortOrder: "az" | "za" | "lohi" | "hilo") {
    await this.sortProductsLocator.selectOption(sortOrder);
  }

  async addProductToCart(index: number) {
    await this.addToCartLocator.nth(index).click();
  }

  async clickProductName(index: number) {
    await this.productNameLocator.nth(index).click();
  }
}
