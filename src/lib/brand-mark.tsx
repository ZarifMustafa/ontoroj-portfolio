/**
 * The Ontoroj mark for generated icons: a white ring with the logo's blue
 * dot cluster, on navy. Plain divs so it renders inside ImageResponse.
 */
export function BrandMark({ size }: { size: number }) {
  const u = size / 32;
  const dot = { position: "absolute" as const, width: 4 * u, height: 4 * u, borderRadius: u, background: "#0670F8" };
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        background: "#021C50",
        borderRadius: 7 * u,
      }}
    >
      <div style={{ width: 17 * u, height: 17 * u, borderRadius: 9999, border: `${4 * u}px solid #E8EEF8`, marginTop: 3 * u, marginRight: 2 * u }} />
      <div style={{ ...dot, top: 5 * u, right: 5 * u }} />
      <div style={{ ...dot, top: 5 * u, right: 10 * u, opacity: 0.6 }} />
      <div style={{ ...dot, top: 10 * u, right: 5 * u, opacity: 0.6 }} />
    </div>
  );
}
