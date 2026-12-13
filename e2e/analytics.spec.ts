import { expect, test } from "@playwright/test";

test.describe("analytics", () => {
  test("keeps the initial cover and defers analytics until consent", async ({ page }) => {
    const requests: string[] = [];
    page.on("request", (req) => {
      const host = new URL(req.url()).hostname;
      if (host.endsWith(".posthog.com") || host === "www.googletagmanager.com") {
        requests.push(host);
      }
    });
    await page.addInitScript(() => {
      const observer = new MutationObserver(() => {
        const cover = document.querySelector('img[src*="wear-portal"]');
        if (cover) {
          Object.assign(window, { originalCover: cover });
          observer.disconnect();
        }
      });
      observer.observe(document, { childList: true, subtree: true });
    });
    await page.goto("/ru");
    const banner = page.getByTestId("consent-banner");
    await expect(banner).toBeVisible();
    expect(requests).toEqual([]);
    await banner.getByRole("button", { name: "Принять" }).click();
    await expect(banner).toBeHidden();
    const cover = page.locator('img[src*="wear-portal"]');
    expect(await cover.evaluate((img) => img === Reflect.get(window, "originalCover"))).toBe(true);
  });

  test("renders the page and gracefully no-ops PostHog without a key", async ({
    page,
  }) => {
    await page.goto("/ru");

    // Provider must render its children even with no PostHog key configured.
    await expect(
      page.getByRole("link", { name: /suslicketeam/i }).first(),
    ).toBeVisible();

    // With no NEXT_PUBLIC_POSTHOG_KEY set, the SDK never initializes, so the
    // global must be absent (no network, no cookies, no crash).
    const posthogState = await page.evaluate(() => {
      const ph = (window as unknown as { posthog?: { __loaded?: boolean } })
        .posthog;
      return { defined: typeof ph !== "undefined", loaded: ph?.__loaded };
    });
    expect(posthogState.defined).toBe(false);
    expect(posthogState.loaded).toBeFalsy();

    // No uncaught page errors during load.
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.reload();
    expect(errors).toEqual([]);
  });

  test("shows the consent banner and dismisses it on accept", async ({
    page,
  }) => {
    await page.goto("/ru");

    const banner = page.getByTestId("consent-banner");
    await expect(banner).toBeVisible();

    await banner.getByRole("button", { name: "Принять" }).click();

    // Banner hides and the decision is persisted, so it stays hidden on reload.
    await expect(banner).toBeHidden();
    const consent = await page.evaluate(() =>
      window.localStorage.getItem("sl_consent"),
    );
    expect(consent).toBe("granted");

    await page.reload();
    await expect(page.getByTestId("consent-banner")).toBeHidden();
  });
});
