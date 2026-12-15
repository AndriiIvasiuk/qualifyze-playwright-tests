import { expect, test } from "@playwright/test";

interface CoreWebVitals {
  lcp: number;
  cls: number;
  inp: number;
  ttfb: number;
}

test("Inventory page Core Web Vitals", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Browser performance metrics are verified in Chromium.");

  await page.addInitScript(() => {
    const vitals = {
      lcp: 0,
      cls: 0,
      inp: 0,
    };

    (window as typeof window & { __cwv: typeof vitals }).__cwv = vitals;

    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const latest = entries[entries.length - 1] as PerformanceEntry & {
        startTime: number;
      };
      vitals.lcp = latest.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });

    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const layoutShift = entry as PerformanceEntry & {
          hadRecentInput: boolean;
          value: number;
        };
        if (!layoutShift.hadRecentInput) {
          vitals.cls += layoutShift.value;
        }
      }
    }).observe({ type: "layout-shift", buffered: true });

    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const event = entry as PerformanceEntry & { duration: number };
        if (event.duration > vitals.inp) {
          vitals.inp = event.duration;
        }
      }
    }).observe({ type: "event", buffered: true, durationThreshold: 16 } as PerformanceObserverInit);
  });

  await page.goto("/");
  await page.getByRole("textbox", { name: "Username" }).fill("standard_user");
  await page.getByRole("textbox", { name: "Password" }).fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await page.waitForURL("**/inventory.html");
  await page.getByTestId("inventory-container").waitFor({ state: "visible" });

  await page.getByRole("combobox", { name: "Sort products" }).selectOption("lohi");
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await page.waitForTimeout(1000);

  const metrics = await page.evaluate((): CoreWebVitals => {
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const vitals = (
      window as typeof window & {
        __cwv: { lcp: number; cls: number; inp: number };
      }
    ).__cwv;

    return {
      lcp: Math.round(vitals.lcp),
      cls: Number(vitals.cls.toFixed(4)),
      inp: Math.round(vitals.inp),
      ttfb: Math.round(navigation?.responseStart ?? 0),
    };
  });

  console.log("Core Web Vitals:", metrics);

  expect(metrics.lcp, "LCP should stay below 2500 ms").toBeLessThan(2500);
  expect(metrics.cls, "CLS should stay below 0.1").toBeLessThan(0.1);
  expect(metrics.inp, "INP should stay below 200 ms").toBeLessThan(200);
});
