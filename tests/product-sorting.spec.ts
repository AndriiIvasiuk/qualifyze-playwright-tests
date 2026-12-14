import { expect, test } from "@uiFixture/BaseFixture";
import { dollarsToCents } from "../utils/currency";

test("Sort products by name and price", async ({ pages }) => {
  const productNames = await pages.productListingPage.getProductNames();
  const productPrices = await pages.productListingPage.getProductPrices();

  await test.step("Sort names from A to Z", async () => {
    await pages.productListingPage.sortProducts("az");
    expect(await pages.productListingPage.getProductNames()).toEqual(
      [...productNames].sort((first, second) => first.localeCompare(second)),
    );
  });

  await test.step("Sort names from Z to A", async () => {
    await pages.productListingPage.sortProducts("za");
    expect(await pages.productListingPage.getProductNames()).toEqual(
      [...productNames].sort((first, second) => second.localeCompare(first)),
    );
  });

  await test.step("Sort prices from low to high", async () => {
    await pages.productListingPage.sortProducts("lohi");
    const sortedPrices = (
      await pages.productListingPage.getProductPrices()
    ).map(dollarsToCents);
    expect(sortedPrices).toEqual(
      productPrices.map(dollarsToCents).sort((first, second) => first - second),
    );
  });

  await test.step("Sort prices from high to low", async () => {
    await pages.productListingPage.sortProducts("hilo");
    const sortedPrices = (
      await pages.productListingPage.getProductPrices()
    ).map(dollarsToCents);
    expect(sortedPrices).toEqual(
      productPrices.map(dollarsToCents).sort((first, second) => second - first),
    );
  });
});
