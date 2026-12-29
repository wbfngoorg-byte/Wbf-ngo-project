import { expect, test } from "@playwright/test";
import { involvementPages, involvementLinks } from "../../lib/involvement-pages";
import type { Entry } from "../../lib/content";

for (const width of [1440, 390, 768, 320]) {
  test(`Get Involved pages show readable posters and topic content at ${width}px`, async ({
    page,
  }) => {
    test.setTimeout(180000);
    await page.setViewportSize({ width, height: 1000 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const topic of involvementPages) {
      expect((await page.goto(`/${topic.id}/`))?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute(
        "data-hydrated",
        "true",
      );
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        topic.headline,
      );
      await expect(page).toHaveTitle(new RegExp(topic.title));
      const poster = page.locator(".involvement-poster > img");
      await expect(poster).toHaveAttribute(
        "src",
        `/images/involvement/${topic.id === "fellowship" ? "internships" : topic.id}.webp`,
      );
      await expect
        .poll(() =>
          poster.evaluate(
            (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
          ),
        )
        .toBe(true);
      const posterBox = (await poster.boundingBox())!;
      const frameBox = (await page.locator(".involvement-poster").boundingBox())!;
      expect(Math.abs(posterBox.width - frameBox.width)).toBeLessThanOrEqual(1);
      expect(frameBox.x).toBeGreaterThanOrEqual(0);
      expect(frameBox.x + frameBox.width).toBeLessThanOrEqual(width + 1);
      const nav = page.getByRole("navigation", {
        name: "Explore ways to get involved",
      });
      await expect(nav.getByRole("link")).toHaveCount(involvementLinks.length);
      for (const [title, href] of involvementLinks)
        await expect(nav.getByRole("link", { name: title, exact: true })).toHaveAttribute("href", href);
      await expect(
        nav.getByRole("link", { name: topic.title, exact: true }),
      ).toHaveAttribute("aria-current", "page");
      await expect(
        page.locator(".involvement-topic-guide article"),
      ).toHaveCount(3);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      if ([1440, 390].includes(width))
        await page.screenshot({
          path: `/private/tmp/wbf-involvement-${topic.id}-${width}.png`,
        });
    }
    expect(errors).toEqual([]);
  });
}

test("Get Involved menu and guest application routes remain connected", async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/get-involved/");
    const opportunities = page.locator(".opportunity-card");
    await expect(opportunities).toHaveCount(involvementLinks.length);
    for (const [title, href] of involvementLinks)
      await expect(opportunities.filter({ has: page.getByRole("heading", { name: title, exact: true }) })).toHaveAttribute("href", href);
    if (width === 390)
      await page
        .getByRole("button", { name: "Open menu", exact: true })
        .click();
    await page
      .getByRole("button", { name: "Get Involved submenu", exact: true })
      .click();
    const menu = page.locator(".masthead-mega");
    for (const topic of involvementPages)
      await expect(
        menu.getByRole("link", { name: topic.title, exact: true }),
      ).toHaveAttribute("href", `/${topic.id}/`);
    await menu.getByRole("link", { name: "Internship", exact: true }).click();
    await page
      .getByRole("link", { name: "Apply for an internship", exact: true })
      .click();
    await expect(page).toHaveURL(/\/internships\/apply\/?$/);
    await expect(
      page
        .getByRole("region", { name: "Internship application" })
        .getByRole("link", { name: "Sign in to apply" }),
    ).toHaveAttribute("href", /next=%2Finternships%2Fapply/);
    await page
      .getByRole("navigation", { name: "Explore ways to get involved" })
      .getByRole("link", { name: "Volunteer", exact: true })
      .click();
    await expect(
      page
        .getByRole("region", { name: "Volunteer application" })
        .getByRole("link", { name: "Sign in to apply" }),
    ).toHaveAttribute("href", /next=%2Fbecome-a-volunteer/);
    await page.goto("/apprenticeship/");
    await expect(
      page.getByRole("link", {
        name: "Register for Apprenticeship",
        exact: true,
      }),
    ).toHaveAttribute("href", "/register/?as=apprenticeship");
  }
});

test("careers and announcements retain filtering, search and detail links", async ({
  page,
  request,
}) => {
  const { content } = await (await request.get("/api/public")).json();
  for (const id of ["careers", "rfps-and-announcements"]) {
    const expected: Entry[] = content.filter((entry: Entry) =>
      id === "careers"
        ? entry.kind === "job"
        : entry.kind === "post" &&
          /\b(rfps?|announcements?)\b/i.test(entry.category),
    );
    await page.goto(`/${id}/`);
    const cards = page.locator(
      id === "careers" ? ".event-card h3 a" : ".story-card h3 a",
    );
    await expect(cards).toHaveCount(Math.min(6, expected.length));
    await expect(cards).toHaveText(
      expected.slice(0, 6).map((entry) => entry.title),
    );
    if (!expected.length)
      await expect(
        page.getByRole("heading", {
          name: involvementPages.find((topic) => topic.id === id)!.emptyTitle,
        }),
      ).toBeVisible();
    await page
      .getByRole("textbox", { name: "Search listings" })
      .fill("no-matching-opportunity-2c13");
    await expect(cards).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "No matches yet" }),
    ).toBeVisible();
    await page.getByRole("textbox", { name: "Search listings" }).fill("");
    if (expected.length) {
      await cards.first().click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        expected[0].title,
      );
    }
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const topic of involvementPages)
    expect(sitemap).toContain(`/${topic.id}/`);
});

test("verified applicants can continue volunteer and internship forms without submitting", async ({
  page,
}) => {
  await page.route("**/api/auth/me", (route) =>
    route.fulfill({
      json: {
        user: {
          id: "preview-applicant",
          name: "Test Applicant",
          email: "applicant@example.org",
          phone: "9876543210",
          verified: true,
          account_type: "student",
          roles: ["student"],
        },
      },
    }),
  );
  const submissions: string[] = [];
  await page.route("**/api/applications", (route) => {
    submissions.push(route.request().method());
    return route.abort();
  });
  for (const href of ["/become-a-volunteer/", "/internships/apply/"]) {
    await page.goto(href);
    await expect(
      page.locator('.application-layout input[name="email"]'),
    ).toHaveValue("applicant@example.org");
    await page.locator('.application-layout input[name="city"]').fill("Noida");
    await page
      .locator(".application-layout")
      .getByRole("button", { name: "Continue", exact: true })
      .click();
    await expect(page.locator(".application-layout h3")).toHaveText(
      "Interests & skills",
    );
    await page
      .locator(".application-layout")
      .getByRole("button", { name: "Back", exact: true })
      .click();
    await expect(
      page.locator('.application-layout input[name="city"]'),
    ).toHaveValue("Noida");
  }
  await page.goto("/apprenticeship/");
  await expect(
    page.getByRole("heading", { name: "Continue with your existing account." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", {
      name: "Register for Apprenticeship",
      exact: true,
    }),
  ).toHaveCount(0);
  expect(submissions).toEqual([]);
});

test("appointment requests preserve details on errors and show the saved reference", async ({ page }) => {
  await page.goto("/appointment/");
  await page.getByRole("textbox", { name: "Full name", exact: true }).fill("Test Applicant");
  await page.getByRole("textbox", { name: "Email address", exact: true }).fill("applicant@example.test");
  await page.getByRole("textbox", { name: "Phone number", exact: true }).fill("9876543210");
  await page.getByLabel("What would you like to discuss?").selectOption("Volunteering");
  const date = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  await page.getByLabel(/^Preferred date/).fill(date);
  await page.getByLabel("Preferred time (IST)").fill("11:00");
  await page.getByLabel("A short note about your meeting").fill("I would like to discuss volunteering opportunities.");
  await page.getByRole("checkbox", { name: /I agree to be contacted/ }).check();
  let attempts = 0;
  await page.route("**/api/appointments", async (route) => {
    const data = route.request().postDataJSON();
    expect(data.topic).toBe("Volunteering");
    expect(data.consent).toBe(true);
    expect(data.starts_at).toBe(`${date}T05:30:00.000Z`);
    attempts++;
    await route.fulfill(attempts === 1
      ? { status: 503, json: { error: "Please retry your appointment request." } }
      : { status: 201, json: { reference: "APT-TEST1234" } });
  });
  await page.getByRole("button", { name: "Request appointment", exact: true }).click();
  await expect(page.locator(".booking-card").getByRole("alert")).toContainText("Please retry");
  await expect(page.getByRole("textbox", { name: "Full name", exact: true })).toHaveValue("Test Applicant");
  await page.getByRole("button", { name: "Request appointment", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("APT-TEST1234");
  expect(attempts).toBe(2);
});
