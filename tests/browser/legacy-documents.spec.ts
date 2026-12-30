import { expect, test } from "@playwright/test";
import { legacyDocuments } from "../../lib/legacy-documents";

test("old PDF URLs serve recovered files or offer a document request", async ({ request }) => {
  for (const document of legacyDocuments) {
    const response = await request.get(`/uploads/documents/${document.filename}`, { maxRedirects: 0 });
    expect(response.status()).toBe(307);
    expect(response.headers()["cache-control"]).toBe("no-store");
    const destination = response.headers().location;
    if (document.href) {
      expect(destination).toBe(document.href);
      const pdf = await request.get(destination);
      expect(pdf.status()).toBe(200);
      expect(pdf.headers()["content-type"]).toContain("application/pdf");
      expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
    } else {
      expect(destination).toBe(`/contact/?document=${encodeURIComponent(document.filename)}#office-location`);
    }
  }
  const unknown = await request.get("/uploads/documents/unknown.pdf", { maxRedirects: 0 });
  expect(unknown.status()).toBe(404);
  const oldViewer = await request.get("/document?file=/uploads/documents/CSR-1.pdf", { maxRedirects: 0 });
  expect(oldViewer.status()).toBe(307);
  expect(oldViewer.headers().location).toContain("/contact/?document=CSR-1.pdf");
  const foreignViewer = await request.get("/document?file=https://example.com/uploads/documents/CSR-1.pdf", { maxRedirects: 0 });
  expect(foreignViewer.status()).toBe(404);
});

for (const width of [390, 1440]) {
  test(`certificate and license links explain missing PDFs at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/certificates/");
    for (const name of ["12A", "80G"]) {
      const card = page.locator(".document-card").filter({ has: page.getByRole("heading", { name, exact: true }) });
      await expect(card).toHaveAttribute("href", `/documents/registrations/${name}.pdf`);
      await expect(card).toContainText("Open document");
      await expect(card).not.toContainText("unavailable");
    }
    const csr = page.locator(".document-card").filter({ hasText: "CSR /1" });
    await expect(csr).toContainText("Request document");
    await csr.click();
    await expect(page.getByText("the PDF is currently unavailable online.", { exact: false })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Subject", exact: true })).toHaveValue("Document request: CSR-1 registration");
    await page.goto("/license/");
    const gst = page.locator(".document-card").filter({ hasText: "GST registration" });
    await expect(gst).toHaveAttribute("href", "/documents/registrations/gst-registration.pdf");
    await expect(page.locator('.document-card[href*="wbfngo.org/uploads/documents/"]')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}
