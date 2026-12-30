import { expect, test } from "@playwright/test";

test("mobile glass shortcuts stay readable when gradient and blur rendering are unavailable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dock = page.getByRole("navigation", { name: "Mobile shortcuts" });
  await expect(dock).toBeVisible();
  await page.addStyleTag({ content: ".mobile-dock { background-image: none !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }" });
  const ratios = await dock.evaluate((element) => {
    const channels = (value: string) => (value.match(/[\d.]+/g) || []).map(Number);
    const luminance = (rgb: number[]) => rgb.slice(0, 3).reduce((sum, value, index) => {
      const channel = value / 255;
      return sum + (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4) * [0.2126, 0.7152, 0.0722][index];
    }, 0);
    const background = channels(getComputedStyle(element).backgroundColor);
    const alpha = background[3] ?? 1;
    return Array.from(element.querySelectorAll(".mobile-dock-label")).flatMap((label) => {
      const foreground = luminance(channels(getComputedStyle(label).color));
      return [0, 255].map((underlay) => {
        const surface = luminance(background.slice(0, 3).map((value) => value * alpha + underlay * (1 - alpha)));
        return (Math.max(foreground, surface) + 0.05) / (Math.min(foreground, surface) + 0.05);
      });
    });
  });
  expect(ratios).toHaveLength(10);
  for (const contrast of ratios) expect(contrast).toBeGreaterThanOrEqual(4.5);
});

test("floating mobile shortcuts navigate, indicate the active page and stay clear of menus and fields", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dock = page.getByRole("navigation", { name: "Mobile shortcuts" });
  await expect(dock).toBeVisible();
  await expect(dock.getByRole("link")).toHaveCount(5);
  await expect(dock.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "page");
  await expect(dock.getByRole("link", { name: "Contribute", exact: true })).toHaveAttribute("href", /^\/donate\/?$/);
  await expect(dock.getByRole("link", { name: "Account", exact: true })).toHaveAttribute("href", /^\/login\/?$/);
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await expect(dock).toBeHidden();
  await page.getByRole("button", { name: "Close menu", exact: true }).click();
  await expect(dock).toBeVisible();
  await page.getByRole("button", { name: "Choose location", exact: true }).click();
  await expect(dock).toBeHidden();
  await page.getByRole("button", { name: "Close location picker" }).click();
  await expect(dock).toBeVisible();
  await dock.getByRole("link", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/\/search\/?$/);
  await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
  const field = page.getByRole("textbox", { name: "Search all website content" });
  await field.focus();
  await expect(dock).toBeHidden();
  await field.evaluate((el: HTMLInputElement) => el.blur());
  await expect(dock).toBeVisible();
  await expect(dock.getByRole("link", { name: "Search", exact: true })).toHaveAttribute("aria-current", "page");
  await dock.getByRole("link", { name: "Events", exact: true }).click();
  await expect(page).toHaveURL(/\/upcoming-events\/?$/);
  await expect(dock.getByRole("link", { name: "Events", exact: true })).toHaveAttribute("aria-current", "page");
});

test("mobile cards and shortcuts fit small screens while the desktop layout stays separate", async ({ page }) => {
  for (const width of [320, 390, 430, 700]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const dock = page.locator(".mobile-dock");
    await expect(dock).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const box = (await dock.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(12);
    expect(box.x + box.width).toBeLessThanOrEqual(width - 11);
    expect(box.y + box.height).toBeLessThan(844);
    for (const link of await dock.locator("a").all()) {
      const target = (await link.boundingBox())!;
      expect(target.width).toBeGreaterThanOrEqual(44);
      expect(target.height).toBeGreaterThanOrEqual(44);
    }
    expect(await page.locator(".portal-hero-stage").evaluate(el => parseFloat(getComputedStyle(el).borderRadius))).toBeGreaterThanOrEqual(28);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await expect.poll(async () => {
      const footer = (await page.locator(".site-footer").boundingBox())!;
      return footer.y + footer.height;
    }).toBeLessThanOrEqual(box.y);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator(".mobile-dock")).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu", exact: true })).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
});
