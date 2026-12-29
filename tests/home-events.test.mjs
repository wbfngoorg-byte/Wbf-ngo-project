import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

await mkdir("outputs", { recursive: true });
await build({
  entryPoints: ["components/site/home-events.tsx"],
  outfile: "outputs/test-home-events.cjs",
  bundle: true,
  platform: "node",
  format: "cjs",
  packages: "external",
});
const { HomeEvents } = createRequire(import.meta.url)("../outputs/test-home-events.cjs");
const now = Date.parse("2027-01-10T12:00:00+05:30");
function event(title, start, end, overrides = {}) {
  return { id: title, slug: title, kind: "event", status: "published", title, summary: "", image: "", data: { start, end, location: "Delhi" }, ...overrides };
}
const render = (content) => renderToStaticMarkup(createElement(HomeEvents, { content, now }));

test("homepage events include ongoing and single-date events, sorted with working detail links", () => {
  const html = render([
    event("Later", "2027-01-15T10:00:00+05:30"),
    event("Ended", "2027-01-08T10:00:00+05:30"),
    event("OngoingSession", "2027-01-09T10:00:00+05:30", "2027-01-11T10:00:00+05:30"),
    event("SingleDate", "2027-01-12T10:00:00+05:30"),
    event("Fourth", "2027-01-20T10:00:00+05:30"),
    event("DraftSession", "2027-01-11T10:00:00+05:30", undefined, { status: "draft" }),
    event("InvalidDate", "not-a-date"),
  ]);
  assert.ok(html.indexOf("OngoingSession") < html.indexOf("SingleDate"));
  assert.ok(html.indexOf("SingleDate") < html.indexOf("Later"));
  assert.match(html, /href="\/events\/SingleDate\/?"/);
  assert.match(html, />Ongoing</);
  for (const excluded of ["Ended", "Fourth", "DraftSession", "InvalidDate", "Recent events"]) assert.ok(!html.includes(excluded));
});

test("past events remain clearly labelled and appear newest first when nothing is upcoming", () => {
  const html = render([
    event("OlderSession", "2026-12-01T10:00:00+05:30"),
    event("NewestSession", "2027-01-08T10:00:00+05:30"),
  ]);
  assert.match(html, /New dates will be announced here/);
  assert.match(html, /Recent events/);
  assert.match(html, /Past event/);
  assert.ok(html.indexOf("NewestSession") < html.indexOf("OlderSession"));
  assert.match(html, /href="\/past-events\/?"/);
});

test("empty listings and end-only dates render without inventing events or invalid dates", () => {
  const empty = render([]);
  assert.match(empty, /Upcoming Events/);
  assert.match(empty, /href="\/contact\/?"/);
  assert.ok(!empty.includes("Recent events"));
  const endOnly = render([event("EndOnly", undefined, "2027-01-11T10:00:00+05:30")]);
  assert.match(endOnly, /11 Jan 2027/);
  assert.match(endOnly, /href="\/events\/EndOnly\/?"/);
});
