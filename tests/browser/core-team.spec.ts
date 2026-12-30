import { expect, test } from "@playwright/test";
import { profileTeam } from "../../lib/profile-2025";

test("reference team layout shows leadership and roster across screen sizes", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/our-team/");
    await expect(page.locator("html")).toHaveAttribute("data-hydrated", "true");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Meet the team behind the work.",
    );
    const cards = page.locator(".people-member");
    await expect(cards).toHaveCount(4);
    for (const name of [
      "Saad Khan",
      "Farha Naaz",
      "Shivam Mehrotra",
      "Utkarsh Sharma",
    ])
      await expect(
        cards.getByRole("heading", { name, exact: true }),
      ).toBeVisible();
    for (const img of await page.locator(".people-reference-page img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          img.evaluate(
            (image: HTMLImageElement) =>
              image.complete && image.naturalWidth > 0,
          ),
        )
        .toBe(true);
    }
    await expect(page.locator("#people-roster-names")).toHaveText(
      profileTeam.join(", "),
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
    ).toBe(true);
    const first = (await cards.nth(0).boundingBox())!;
    const second = (await cards.nth(1).boundingBox())!;
    if (width > 900) expect(second.y).toBe(first.y);
    if (width < 640) expect(second.y).toBeGreaterThan(first.y + first.height);
  }
  expect(errors).toEqual([]);
});

test("team page keeps related foundation destinations reachable", async ({
  page,
}) => {
  await page.goto("/our-team/");
  const topics = page.getByRole("navigation", {
    name: "Explore the foundation",
  });
  await expect(
    topics.getByRole("link", { name: "People", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.locator(".people-explore-grid a")).toHaveCount(4);
  await page
    .locator(".people-actions")
    .getByRole("link", { name: "Approach", exact: true })
    .click();
  await expect(page).toHaveURL(/\/our-approach\/?$/);
  await page.goto("/our-team/");
  await page
    .locator(".people-explore-grid")
    .getByRole("link", { name: /Our Impact/ })
    .click();
  await expect(page).toHaveURL(/\/our-impact\/?$/);
});
