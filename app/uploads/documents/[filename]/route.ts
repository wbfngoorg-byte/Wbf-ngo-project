import { legacyDocumentByFilename, legacyDocumentHref } from "@/lib/legacy-documents";

// Keep bookmarked legacy links working without depending on the previous host.
export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  const document = legacyDocumentByFilename(filename);
  if (!document) return new Response("Document not found", { status: 404 });
  return new Response(null, {
    status: 307,
    headers: { Location: legacyDocumentHref(document), "Cache-Control": "no-store" },
  });
}
