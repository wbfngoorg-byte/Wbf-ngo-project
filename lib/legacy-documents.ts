/** Original public document URLs retained after moving wbfngo.org to Next.js. */
export const legacyDocuments: { filename: string; title: string; href?: string }[] = [
  { filename: "WELL-BEING-FOUNDATION-PROFILE-2025.pdf", title: "Organization profile 2025", href: "/documents/foundation-profile-2025.pdf" },
  { filename: "AA0711250473579_RC14112025.pdf", title: "GST registration", href: "/documents/registrations/gst-registration.pdf" },
  { filename: "WELL-BEING-FOUNDATION-ISO-9001F-779.pdf", title: "ISO certificate", href: "/documents/registrations/iso-certificate.pdf" },
  { filename: "12A.pdf", title: "12A certificate", href: "/documents/registrations/12A.pdf" },
  { filename: "80G.pdf", title: "80G certificate", href: "/documents/registrations/80G.pdf" },
  { filename: "CSR-1.pdf", title: "CSR-1 registration", href: "/documents/registrations/csr-approval.pdf" },
  { filename: "MSME-Print-_-Udyam-Registration-Certificate.pdf", title: "MSME registration", href: "/documents/registrations/msme-registration.pdf" },
  { filename: "DARPAN-1.pdf", title: "Darpan registration", href: "/documents/registrations/darpan-registration.pdf" },
  { filename: "TAN.pdf", title: "TAN", href: "/documents/registrations/TAN.pdf" },
];

export function legacyDocumentByFilename(filename: string) {
  return legacyDocuments.find((document) => document.filename.toLowerCase() === filename.toLowerCase());
}

export function legacyDocumentForUrl(value: string) {
  try {
    const url = new URL(value, "https://wbfngo.org");
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password ||
        !["wbfngo.org", "www.wbfngo.org"].includes(url.hostname)) return undefined;
    const match = decodeURIComponent(url.pathname).match(/^\/uploads\/documents\/([^/]+)$/i);
    return match ? legacyDocumentByFilename(match[1]) : undefined;
  } catch {
    return undefined;
  }
}

export function legacyDocumentHref(document: (typeof legacyDocuments)[number]) {
  return document.href || `/contact/?document=${encodeURIComponent(document.filename)}#office-location`;
}

export function resolveDocumentHref(value: string) {
  const document = legacyDocumentForUrl(value);
  return document ? legacyDocumentHref(document) : value;
}
