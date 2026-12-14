import { expect, test } from "@uiFixture/BaseFixture";

test("Login with standard_user", async ({ pages }) => {
  await test.step("Verify the product listing is displayed", async () => {
    const currentUrl = new URL(await pages.productListingPage.getPageUrl());
    expect(currentUrl.pathname).toBe("/inventory.html");
    expect(await pages.productListingPage.getProductCount()).toBeGreaterThan(0);
  });
});
