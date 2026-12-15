import { browser } from "k6/browser";
import { check, sleep } from "k6";

export const options = {
  scenarios: {
    performance_glitch_user: {
      executor: "ramping-vus",
      exec: "login",
      startVUs: 0,
      stages: [
        { duration: "10s", target: 5 },
        { duration: "30s", target: 5 },
        { duration: "10s", target: 0 },
      ],
      gracefulRampDown: "5s",
      options: {
        browser: {
          type: "chromium",
        },
      },
    },
  },
};

const baseUrl = (__ENV.BASE_URL || "https://www.saucedemo.com").replace(/\/$/, "");

export async function login() {
  const page = await browser.newPage();

  try {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    await page.locator('[data-test="username"]').fill("performance_glitch_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");

    await Promise.all([
      page.waitForNavigation(),
      page.locator('[data-test="login-button"]').click(),
    ]);

    check(page, {
      "inventory page is visible": (p) =>
        p.url().includes("/inventory.html") &&
        p.locator('[data-test="inventory-container"]').isVisible(),
    });

    sleep(1);
  } finally {
    await page.close();
  }
}
