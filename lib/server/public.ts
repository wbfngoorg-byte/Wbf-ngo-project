import { cache } from "react";
import {
  database,
  all,
  publicEntry,
  organizationSettings,
} from "./core";
import { now } from "./security";
import { paymentReady } from "./payments";
import { config } from "./core";
import { releaseExpiredStoreStock } from "./store-checkout";
// Metadata and page rendering share a read within this request only.
export const publicData = cache(async function publicData() {
  const db = await database();
  await releaseExpiredStoreStock(db);
  const organization = await organizationSettings(db);
  return {
    organization,
    content: (
      await all(
        db,
        "SELECT * FROM content WHERE status='published' AND (published_at IS NULL OR published_at<=?) ORDER BY sort,created_at DESC",
        now(),
      )
    ).map(publicEntry),
    paymentsEnabled: !!paymentReady(),
    emailEnabled: !!(config.RESEND_API_KEY && config.EMAIL_FROM),
  };
});
