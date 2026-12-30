import { legacyDocumentForUrl, legacyDocumentHref } from "@/lib/legacy-documents";

// Compatibility with the previous site's /document/?file=... viewer URLs.
export async function GET(request: Request) {
  const file = new URL(request.url).searchParams.get("file") || "";
  const document = legacyDocumentForUrl(file);
  if (!document) return new Response("Document not found", { status: 404 });
  return new Response(null, {
    status: 307,
    headers: { Location: legacyDocumentHref(document), "Cache-Control": "no-store" },
  });
}
