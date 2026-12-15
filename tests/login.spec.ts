import { expect, test } from "@uiFixture/BaseFixture";

test("Login with standard_user", async ({ pages }) => {
  await test.step("Verify the product listing is displayed", async () => {
    const currentUrl = new URL(await pages.productListingPage.getPageUrl());
    expect(currentUrl.pathname).toBe("/inventory.html");
    expect(await pages.productListingPage.getProductCount()).toBeGreaterThan(0);
  });
});

test.describe("Locked out user", () => {
  test.use({ userType: "locked_out_user" });

  test("Login shows blocked-user error and does not open products", async ({
    pages,
  }) => {
    await test.step("Verify the blocked-user error is displayed", async () => {
      expect(await pages.loginPage.getLoginErrorMessage()).toContain(
        "Sorry, this user has been locked out",
      );
    });

    await test.step("Verify the product listing is not accessible", async () => {
      const currentUrl = new URL(await pages.loginPage.getPageUrl());
      expect(currentUrl.pathname).not.toBe("/inventory.html");
      expect(await pages.productListingPage.getProductCount()).toBe(0);
    });
  });
});
