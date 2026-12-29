import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// Read-only checks: safe against both a local production build and a deployed site.
const base = new URL(process.argv[2] || "http://127.0.0.1:5173");
const reportPath = process.argv[3] || "outputs/deployment-smoke.json";
const failures = [];
const assets = new Map();
const checkedPages = [];
const decode = (value) => value.replaceAll("&amp;", "&");

async function fetchChecked(url, kind) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(45000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const type = response.headers.get("content-type") || "";
    if (kind === "page" && !type.includes("text/html"))
      throw new Error(`Expected HTML, received ${type}`);
    if (kind === "asset" && type.includes("text/html"))
      throw new Error("Asset returned an HTML page");
    return response;
  } catch (error) {
    failures.push({ url: String(url), kind, error: error.message });
    return null;
  }
}

async function pool(items, visit) {
  let index = 0;
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (index < items.length) await visit(items[index++]);
  }));
}

function addAsset(value, pageUrl) {
  if (!value || /^(data:|blob:|#)/.test(value)) return;
  const url = new URL(decode(value), pageUrl);
  if (url.origin === base.origin) assets.set(url.href, pageUrl);
}

function collectCssAssets(css, pageUrl) {
  // Consume quoted data URLs as a whole, including embedded SVG filter url().
  for (const match of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^\s)]*))\s*\)/g))
    addAsset(match[1] ?? match[2] ?? match[3], pageUrl);
}

const publicResponse = await fetchChecked(new URL("/api/public", base), "api");
if (publicResponse) {
  const data = await publicResponse.json().catch(() => null);
  if (!data?.organization || !Array.isArray(data.content))
    failures.push({ url: "/api/public", error: "Public content is missing or invalid" });
}
const authResponse = await fetchChecked(new URL("/api/auth/me", base), "api");
if (authResponse && (await authResponse.json()).user !== null)
  failures.push({ url: "/api/auth/me", error: "Anonymous request returned a user" });

const sitemap = await fetchChecked(new URL("/sitemap.xml", base), "sitemap");
const pages = new Set([
  "/", "/get-involved/", "/careers/", "/internships/", "/internships/apply/",
  "/become-a-volunteer/", "/apprenticeship/", "/fellowship/",
  "/rfps-and-announcements/", "/appointment/", "/csr-partnerships/",
  "/login/", "/register/", "/forgot-password/", "/partner-login/", "/user/", "/admin/",
]);
if (sitemap) {
  const xml = await sitemap.text();
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  if (!locations.length) failures.push({ url: "/sitemap.xml", error: "Sitemap contains no pages" });
  for (const [, location] of locations) {
    const url = new URL(decode(location));
    pages.add(url.pathname + url.search);
  }
}

await pool([...pages], async (route) => {
  const url = new URL(route, base);
  const response = await fetchChecked(url, "page");
  if (!response) return;
  const html = await response.text();
  if (html.includes('id="__next_error__"') || /Application error: a (server|client)-side exception/.test(html))
    failures.push({ url: url.href, error: "Framework error rendered inside a successful response" });
  for (const match of html.matchAll(/<(?:img|script|link)\b[^>]*?\b(?:src|href)="([^"]+)"[^>]*>/g)) {
    if (match[0].startsWith("<link") && !/rel="(?:stylesheet|preload|modulepreload|icon|shortcut icon|apple-touch-icon)"/.test(match[0])) continue;
    addAsset(match[1], url.href);
  }
  collectCssAssets(html.replaceAll("&quot;", '"'), url.href);
  checkedPages.push(route);
  console.log(`OK ${route}`);
});

const checkedAssets = new Set();
while (checkedAssets.size < assets.size) {
  await pool([...assets.keys()].filter((url) => !checkedAssets.has(url)), async (url) => {
    checkedAssets.add(url);
    const response = await fetchChecked(url, "asset");
    if (!response) return;
    if ((response.headers.get("content-type") || "").includes("text/css")) {
      collectCssAssets(await response.text(), url);
    } else await response.arrayBuffer();
  });
}
const report = {
  baseUrl: base.origin,
  checkedAt: new Date().toISOString(),
  pages: checkedPages,
  assetCount: checkedAssets.size,
  failures,
};
await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, JSON.stringify(report, null, 2) + "\n");
console.log(`${checkedPages.length} pages, ${checkedAssets.size} assets, ${failures.length} failures. Report: ${reportPath}`);
for (const failure of failures) console.error(`${failure.url}: ${failure.error}`);
if (failures.length) process.exitCode = 1;
