import { randomUUID } from "node:crypto";
import { access } from "node:fs/promises";
import { galleryImportRows } from "./gallery-import-data.mjs";
import { supabaseClient, reportDatabaseError } from "./supabase-env.mjs";

const apply = process.argv.includes("--apply");
const rows = galleryImportRows();
let sql;
try {
  if (
    new Set(rows.map((row) => `${row.kind}:${row.slug}`)).size !== rows.length
  )
    throw new Error("Duplicate import keys");
  for (const row of rows) await access(`public${row.image}`);
  sql = await supabaseClient();
  await sql.begin(async (tx) => {
    // Serialize concurrent manual imports; never overwrite an admin's edits/visibility.
    await tx`SELECT pg_advisory_xact_lock(804129008)`;
    const existing =
      await tx`SELECT kind,slug FROM content WHERE kind IN ('gallery','video')`;
    const keys = new Set(existing.map((row) => `${row.kind}:${row.slug}`));
    const pending = rows.filter((row) => !keys.has(`${row.kind}:${row.slug}`));
    console.log(
      JSON.stringify({
        mode: apply ? "apply" : "dry-run",
        total: rows.length,
        pending: pending.length,
        existing: rows.length - pending.length,
      }),
    );
    if (!apply || !pending.length) return;
    const timestamp = new Date().toISOString();
    const records = pending.map((row) => ({
      ...row,
      id: randomUUID(),
      data: JSON.stringify(row.data),
      status: "published",
      published_at: timestamp,
      created_at: timestamp,
      updated_at: timestamp,
    }));
    await tx`INSERT INTO content ${tx(records)} ON CONFLICT (kind,slug) DO NOTHING`;
    await tx`INSERT INTO audit_logs(id,action,target,detail,created_at) VALUES (${randomUUID()},'gallery.import','facebook-and-youtube',${JSON.stringify({ photos: pending.filter((row) => row.kind === "gallery").length, videos: pending.filter((row) => row.kind === "video").length })},${timestamp})`;
    console.log(JSON.stringify({ imported: pending.length }));
  });
} catch (error) {
  reportDatabaseError(error);
} finally {
  await sql?.end();
}
