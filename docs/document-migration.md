# Public document migration

Moving `wbfngo.org` to this app left the previous `/uploads/documents/*.pdf`
files on the old host. The database still contained absolute links to that
domain, so the new deployment returned the site's not-found HTML instead of PDFs.

`lib/legacy-documents.ts` maps the nine original public documents to deployed
assets or an explicitly labelled request form. Site links resolve these URLs
locally, including old database records. Both `/uploads/documents/[filename]`
and `/document?file=...` preserve saved links with temporary, non-cached redirects.
Unrecognised files and external viewer destinations return 404.

## Recovered files

- `public/documents/registrations/12A.pdf` and `80G.pdf`: original PDFs supplied
  by the user, copied unchanged and checksum-verified. Their legacy URLs and
  certificate cards now open the PDFs directly.
- `public/documents/registrations/gst-registration.pdf`: unchanged original
  `AA0711250473579_RC14112025.pdf`, recovered from the local download. Its
  three pages identify Well Being Foundation.
- `public/documents/foundation-profile-2025.pdf`: 20-page image PDF compiled
  in order from the existing `public/images/profile-2025/page-1.webp` through
  `page-20.webp`. This is an export of the published page images, not the
  missing original PDF binary.

## Files still required

Original PDFs for CSR-1, ISO, MSME, Darpan and TAN were not present
in the available backup. Their cards say the PDF is unavailable and link to
the contact form with a document-specific subject. No certificate is fabricated
or represented as downloadable while absent.

To restore one, obtain and verify the original WBF document, place it under
`public/documents/registrations/`, and set its `href` in `legacyDocuments`.
Keep the original filename entry for bookmarks. The app then switches the
card back to a download and the old URL redirects to the restored PDF;
existing database records need no rewrite.

Run `npx playwright test tests/browser/legacy-documents.spec.ts` against the
local or production server to check redirects, real PDF responses, request
subjects and mobile layouts. Run `npm run typecheck` and `npm run build`
before pushing the deployment.
