import type { Database } from "../../db/types";
import { all, config, normalizeOrganization, publicEntry } from "./core";
import { now } from "./security";
import { paymentReady } from "./payments";
import { releaseExpiredStoreStock } from "./store-checkout";

export async function readPublicData(db: Database, refreshStock = false) {
  // Only catalog requests need to release expired reservations. Informational
  // pages should not wait for an inventory write on every navigation.
  if (refreshStock) await releaseExpiredStoreStock(db);
  // One database round trip; return organization JSON once, even if there are
  // no published entries. Both SQLite fixtures and PostgreSQL support this SQL.
  const rows = await all(db, `
    SELECT c.*, CASE WHEN ROW_NUMBER() OVER (ORDER BY c.sort, c.created_at DESC) = 1
      THEN s.value ELSE NULL END AS organization_json
    FROM settings s
    LEFT JOIN content c ON c.status = 'published'
      AND (c.published_at IS NULL OR c.published_at <= ?)
    WHERE s.id = 'organization'
    ORDER BY c.sort, c.created_at DESC
  `, now());
  return {
    organization: normalizeOrganization(rows[0]?.organization_json),
    content: rows.filter((row) => row.id).map((row) => {
      const entry = { ...row };
      delete entry.organization_json;
      return publicEntry(entry);
    }),
    paymentsEnabled: !!paymentReady(),
    emailEnabled: !!(config.RESEND_API_KEY && config.EMAIL_FROM),
  };
}
