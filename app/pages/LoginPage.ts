import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  private loginButtonLocator: Locator = this.page.getByRole("button", {
    name: "Login",
  });

  protected textBoxLocator(inputFieldName: string) {
    return this.page.getByRole("textbox", {
      name: `${inputFieldName}`,
      exact: true,
    });
  }

  async login(username: string, password: string) {
    await this.textBoxLocator("Username").fill(username);
    await this.textBoxLocator("Password").fill(password);

    await this.loginButtonLocator.click();
  }

  async waitForSuccessfulLogin() {
    await this.page.waitForURL("**/inventory.html");
    await this.page.getByTestId("inventory-container").waitFor({
      state: "visible",
    });
  }

  async waitForLoginError() {
    await this.page.getByTestId("error").waitFor({ state: "visible" });
  }
}
