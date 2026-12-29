import test from "node:test";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { build } from "esbuild";

await mkdir("outputs", { recursive: true });
await build({ entryPoints: ["lib/home-events.ts"], outfile: "outputs/test-home-events.mjs", bundle: true, platform: "node", format: "esm" });
const { selectHomeEvents } = await import("../outputs/test-home-events.mjs");
const now = Date.parse("2026-12-29T12:00:00+05:30");
const event = (id, start, end = start, status = "published") => ({ id, kind: "event", status, data: { start, end } });

test("recent rows use the three latest start dates, even when an older event ends later", () => {
  const result = selectHomeEvents([
    event("long", "2026-06-14", "2026-12-14"),
    event("oct3", "2026-10-03", "2026-10-31"),
    event("oct12", "2026-10-12", "2026-10-31"),
    event("oct10", "2026-10-10"),
  ], now);
  assert.deepEqual(result.map(({ entry }) => entry.id), ["oct12", "oct10", "oct3"]);
  assert.ok(result.every(({ label }) => label === "Recent event"));
});

test("published upcoming and ongoing events take priority, with honest status labels", () => {
  const result = selectHomeEvents([
    event("past", "2026-12-20"),
    event("later", "2027-02-01"),
    event("soon", "2027-01-01"),
    event("ongoing", "2026-12-28", "2026-12-30"),
    event("draft", "2026-12-30", "2026-12-30", "draft"),
  ], now);
  assert.deepEqual(result.map(({ entry, label }) => [entry.id, label]), [["ongoing", "Ongoing event"], ["soon", "Upcoming event"], ["later", "Upcoming event"]]);
});

test("missing dates are excluded and valid fallback dates still appear", () => {
  const result = selectHomeEvents([
    event("invalid", "not a date"),
    event("endOnly", undefined, "2027-01-02"),
    event("single", "2027-01-01", "invalid"),
    { ...event("post", "2027-01-01"), kind: "post" },
  ], now);
  assert.deepEqual(result.map(({ entry }) => entry.id), ["single", "endOnly"]);
  assert.equal(result[1].date, "2027-01-02");
  assert.deepEqual(selectHomeEvents([], now), []);
});
