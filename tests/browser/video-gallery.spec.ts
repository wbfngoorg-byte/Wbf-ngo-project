import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
const videos: { id: string; title: string; duration: string; url: string }[] = JSON.parse(readFileSync(new URL("../../lib/youtube-videos.json", import.meta.url), "utf8"));

test("YouTube collection has 20 original thumbnails and working preview links", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  expect(videos).toHaveLength(20);
  expect(new Set(videos.map((video) => video.id)).size).toBe(20);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/videos/");
    await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
    const cards = page.locator(".video-collection-card");
    for (let i = 0; i < videos.length; i++) {
      const card = cards.nth(i);
      const video = videos[i];
      await expect(card).toHaveAccessibleName(`Preview ${video.title}`);
      await expect(card.locator(".video-collection-duration")).toHaveText(video.duration);
      await card.scrollIntoViewIfNeeded();
      await expect.poll(() => card.locator("img").evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth >= 480)).toBe(true);
      if (width === 1440) {
        await card.click();
        const dialog = page.getByRole("dialog");
        await expect(dialog).toHaveAccessibleName(video.title);
        const watch = dialog.getByRole("link", { name: "Watch on YouTube" });
        await expect(watch).toHaveAttribute("href", video.url);
        await expect(watch).toHaveAttribute("target", "_blank");
        await page.keyboard.press("Escape");
        await expect(dialog).toHaveCount(0);
        await expect(card).toBeFocused();
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await cards.first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: "Close video preview" }).click();
    await expect(cards.first()).toBeFocused();
  }
  expect(errors).toEqual([]);
});
