export default function Loading() {
  return (
    <main aria-busy="true" aria-label="Loading page" style={{ minHeight: "70vh", padding: "12vh 8vw", background: "#ffffff", color: "#176b40" }}>
      <p role="status">Loading…</p>
      <div aria-hidden="true" style={{ maxWidth: 900 }}>
        <div style={{ height: 48, width: "55%", borderRadius: 12, background: "#e7e7e7", margin: "24px 0" }} />
        <div style={{ height: 240, borderRadius: 24, background: "#f1f1f1" }} />
      </div>
    </main>
  );
}
