import { expect, test } from "@playwright/test";

test("reel slider fills the row and supports navigation and playback", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route("https://www.instagram.com/**", route => route.fulfill({ body: "Instagram player" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
  const section = page.locator(".stories-motion");
  await section.scrollIntoViewIfNeeded();
  const rail = section.locator(".stories-deck");
  const cards = section.locator(".stories-reel");
  await expect(cards).toHaveCount(53);
  await expect(section.locator("iframe")).toHaveCount(0);
  await expect(section.locator(".stories-status")).toHaveText("1–4 / 53 reels");
  const rects = await cards.evaluateAll(elements => elements.slice(0, 4).map(el => {
    const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height, right: r.right };
  }));
  const bounds = await rail.boundingBox();
  expect(Math.abs(rects[0].x - bounds!.x)).toBeLessThan(2);
  expect(Math.abs(rects[3].right - bounds!.x - bounds!.width)).toBeLessThan(2);
  for (const rect of rects) {
    expect(rect.y).toBe(rects[0].y);
    expect(rect.height).toBe(rects[0].height);
  }
  await expect(section.getByRole("button", { name: "Previous reels" })).toBeDisabled();
  await section.getByRole("button", { name: "Next reels" }).click();
  await expect(section.locator(".stories-status")).toHaveText("2–5 / 53 reels");
  await section.getByRole("button", { name: "Previous reels" }).click();
  await expect(section.locator(".stories-status")).toHaveText("1–4 / 53 reels");
  await cards.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(cards.nth(1)).toBeFocused();
  await cards.nth(1).click();
  const player = section.locator(".stories-player");
  await expect(player).toBeVisible();
  await expect(player.locator("iframe")).toHaveAttribute("src", "https://www.instagram.com/reel/DcVZBscyKmC/embed/");
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
  await page.keyboard.press("Escape");
  await expect(player).not.toBeVisible();
  await expect(player.locator("iframe")).toHaveCount(0);
  await expect(cards.nth(1)).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
  await rail.evaluate(el => { el.scrollLeft = el.scrollWidth; });
  await expect(section.getByRole("button", { name: "Next reels" })).toBeDisabled();
  await expect(section.locator(".stories-status")).toHaveText("50–53 / 53 reels");
});

test("reels scroll on narrow screens without overflowing the page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
    const rail = page.locator(".stories-deck");
    await rail.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await rail.evaluate(el => { el.scrollLeft = el.clientWidth; });
    await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
    await expect(page.getByRole("button", { name: "Previous reels" })).toBeEnabled();
    expect(await page.locator(".stories-reel").first().evaluate(el => getComputedStyle(el).transform)).toBe("none");
  }
});
