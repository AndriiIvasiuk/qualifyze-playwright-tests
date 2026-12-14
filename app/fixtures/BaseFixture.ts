import { PageManager } from "@page/PageManager";
import { test as base } from "@playwright/test";
import { users, type UserType } from "./users";

type MyPages = {
  pages: PageManager;
  userType: UserType;
};

export const test = base.extend<MyPages>({
  userType: ["standard_user", { option: true }],
  pages: async ({ page, userType }, use) => {
    const pages = new PageManager(page);
    const user = users[userType];

    await pages.loginPage.goToByUrl("/");
    await pages.loginPage.login(user.username, user.password);

    if (userType === "locked_out_user") {
      await pages.loginPage.waitForLoginError();
    } else {
      await pages.loginPage.waitForSuccessfulLogin();
    }

    await use(pages);
  },
});

export { expect } from "@playwright/test";
export type { UserType } from "./users";
