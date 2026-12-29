import { cache } from "react";
import { database } from "./core";
import { readPublicData } from "./public-data";

// Share metadata/page work within a request, without serving stale CMS data.
export const publicData = cache(async function publicData(refreshStock = false) {
  return readPublicData(await database(), refreshStock);
});
