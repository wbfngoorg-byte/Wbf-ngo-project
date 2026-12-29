export const runtime = "nodejs";
export const maxDuration = 60;
import { handle } from "@/lib/server/api";
import { revalidateTag } from "next/cache";
import { PUBLIC_CONTENT_CACHE_TAG } from "@/lib/server/public";
export const dynamic = "force-dynamic";
export const GET = handle;
async function mutate(req: Request) {
  const response = await handle(req);
  if (response.ok && /^\/api\/admin\/(content|products|settings)(\/|$)/.test(new URL(req.url).pathname)) {
    revalidateTag(PUBLIC_CONTENT_CACHE_TAG, { expire: 0 });
  }
  return response;
}
export const POST = mutate;
export const PATCH = mutate;
export const DELETE = mutate;
