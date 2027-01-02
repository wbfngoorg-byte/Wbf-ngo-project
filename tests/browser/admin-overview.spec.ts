import { expect, test } from "@playwright/test";

test("admin overview stays usable across screen sizes", async ({ page }) => {
  const errors: string[] = [];
  const requests: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/api/auth/me", (route) => route.fulfill({ json: { user: {
    id: "overview-admin", name: "Foundation Administrator", account_type: "admin", roles: ["admin"],
    permissions: ["content", "applications", "inbox", "donations", "products", "users", "media", "notifications", "settings", "audit"],
  } } }));
  await page.route("**/api/admin/overview**", (route) => {
    requests.push(route.request().url());
    return route.fulfill({ json: {
      donations: { amount: 0, pending: 0 }, applications: { total: 1, pending: 1 },
      users: { total: 4 }, content: { total: 93 }, products: { total: 43, published: 43, draft: 0, archived: 0 },
      chart: [], recentDonations: [], activity: [],
    } });
  });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/admin/");
    await expect(page.getByRole("heading", { name: "Dashboard overview" })).toBeVisible();
    await expect(page.locator(".admin-stat")).toHaveCount(4);
    await expect(page.locator(".admin-stat > strong")).toHaveText(["₹0", "1", "4", "93"]);
    await expect(page.locator(".admin-product-donut")).toHaveAccessibleName("43 products: 43 published, 0 drafts, 0 archived");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const count = requests.length;
    await page.getByRole("button", { name: "Refresh", exact: true }).click();
    await expect.poll(() => requests.length).toBeGreaterThan(count);
    await page.getByLabel("Show activity since").fill("2026-12-01");
    await expect.poll(() => requests.at(-1)).toContain("from=2026-12-01");
    if (width < 761) {
      const toggle = page.getByRole("button", { name: "Toggle administration menu" });
      await toggle.click();
      await expect(page.getByRole("navigation", { name: "Administration" })).toBeVisible();
      await expect(page.getByRole("link", { name: "Overview", exact: true })).toHaveAttribute("aria-current", "page");
      expect(await page.locator(".admin-main").evaluate((element) => (element as HTMLElement).inert)).toBe(true);
      await page.keyboard.press("Escape");
      await expect(toggle).toBeFocused();
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
    }
    if (width === 1440) {
      const search = page.getByRole("textbox", { name: "Find workspace tool" });
      await search.fill("gallery");
      await expect(page.getByRole("navigation", { name: "Administration" }).getByRole("link")).toHaveCount(1);
      await search.fill("");
    }
    await page.screenshot({ path: `/tmp/wbf-admin-overview-${width}.png` });
  }
  expect(errors).toEqual([]);
});
