import { cache } from "react";
import { unstable_cache } from "next/cache";
import { database, organizationSettings } from "./core";
import { readPublicData } from "./public-data";

export const PUBLIC_CONTENT_CACHE_TAG = "wbf-public-content";

// Informational pages share one short-lived public snapshot. Successful CMS
// edits expire it immediately; scheduled publications refresh within a minute.
const cachedPublicData = unstable_cache(
  async () => readPublicData(await database()),
  ["wbf-public-content-v1"],
  { revalidate: 60, tags: [PUBLIC_CONTENT_CACHE_TAG] },
);

// Share metadata/page work within a request. Inventory and organization settings
// remain live, including edits saved through another deployment's admin API.
export const publicData = cache(async function publicData(refreshStock = false) {
  if (refreshStock) return readPublicData(await database(), true);
  const [snapshot, organization] = await Promise.all([
    cachedPublicData(),
    database().then(organizationSettings),
  ]);
  return { ...snapshot, organization };
});
