import { cache } from "react";
import { unstable_cache } from "next/cache";
import { database } from "./core";
import { readPublicData } from "./public-data";

export const PUBLIC_CONTENT_CACHE_TAG = "wbf-public-content";

// Informational pages share one short-lived public snapshot. Successful CMS
// edits expire it immediately; scheduled publications refresh within a minute.
const cachedPublicData = unstable_cache(
  async () => readPublicData(await database()),
  ["wbf-public-content-v1"],
  { revalidate: 60, tags: [PUBLIC_CONTENT_CACHE_TAG] },
);

// Share metadata/page work within a request. Inventory remains live.
export const publicData = cache(async function publicData(refreshStock = false) {
  return refreshStock
    ? readPublicData(await database(), true)
    : cachedPublicData();
});
