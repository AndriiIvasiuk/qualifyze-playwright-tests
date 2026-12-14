import { expect, test } from "@uiFixture/BaseFixture";
import { dollarsToCents } from "../utils/currency";

test("Purchase Flow", async ({ pages }) => {
  let firstProductName = "";
  let firstProductPrice = "";
  let secondProductName = "";
  let secondProductPrice = "";

  await test.step("Add a product from the listing", async () => {
    const firstProductIndex =
      await pages.productListingPage.getRandomProductIndex();
    firstProductName =
      await pages.productListingPage.getProductName(firstProductIndex);
    firstProductPrice =
      await pages.productListingPage.getProductPrice(firstProductIndex);
    await pages.productListingPage.addProductToCart(firstProductIndex);

    let secondProductIndex =
      await pages.productListingPage.getRandomProductIndex();
    while (secondProductIndex === firstProductIndex) {
      secondProductIndex =
        await pages.productListingPage.getRandomProductIndex();
    }

    await pages.productListingPage.clickProductName(secondProductIndex);
  });

  await test.step("Add another product from its details page", async () => {
    secondProductName = await pages.productPage.getProductName();
    secondProductPrice = await pages.productPage.getProductPrice();
    await pages.productPage.addProductToCart();
  });

  await test.step("Verify both products in the cart", async () => {
    await pages.cartPage.openCart();
    expect(await pages.cartPage.getProductNames()).toEqual([
      firstProductName,
      secondProductName,
    ]);
    expect(await pages.cartPage.getProductPrices()).toEqual([
      firstProductPrice,
      secondProductPrice,
    ]);
    expect(await pages.cartPage.getProductQuantities()).toEqual(["1", "1"]);
  });

  await test.step("Enter checkout information", async () => {
    await pages.cartPage.checkout();
    await pages.checkoutPage.fillCheckoutInformation("Test", "User", "12345");
    await pages.checkoutPage.continueToOverview();
  });

  await test.step("Verify checkout products and totals", async () => {
    const expectedSubtotal =
      dollarsToCents(firstProductPrice) + dollarsToCents(secondProductPrice);
    const subtotal = dollarsToCents(
      await pages.checkoutOverviewPage.getSubtotal(),
    );
    const tax = dollarsToCents(await pages.checkoutOverviewPage.getTax());
    const total = dollarsToCents(await pages.checkoutOverviewPage.getTotal());
    const shippingInformation =
      await pages.checkoutOverviewPage.getShippingInformation();

    expect(subtotal).toBe(expectedSubtotal);
    expect(shippingInformation).toContain("Free");
    expect(total).toBe(subtotal + tax);
  });

  await test.step("Finish the purchase", async () => {
    await pages.checkoutOverviewPage.finishCheckout();
    expect(await pages.checkoutCompletePage.getConfirmationHeader()).toBe(
      "Thank you for your order!",
    );
  });
});
