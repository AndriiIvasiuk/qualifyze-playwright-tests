import { Page } from "@playwright/test";
import { ProductListingPage } from "./ProductListingPage";
import { ProductPage } from "./ProductPage";
import { CartPage } from "./CartPage";
import { LoginPage } from "./LoginPage";
import { CheckoutOverviewPage } from "./CheckoutOverviewPage";
import { CheckoutCompletePage } from "./CheckoutCompletePage";
import { CheckoutPage } from "./CheckoutPage";

export class PageManager {
  productListingPage: ProductListingPage;
  productPage: ProductPage;
  cartPage: CartPage;
  loginPage: LoginPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  checkoutPage: CheckoutPage;

  constructor(page: Page) {
    this.productListingPage = new ProductListingPage(page);
    this.productPage = new ProductPage(page);
    this.cartPage = new CartPage(page);
    this.loginPage = new LoginPage(page);
    this.checkoutOverviewPage = new CheckoutOverviewPage(page);
    this.checkoutCompletePage = new CheckoutCompletePage(page);
    this.checkoutPage = new CheckoutPage(page);
  }
}
