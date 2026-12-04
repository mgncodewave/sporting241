import { ImageResponse } from "next/og";

export const alt = "Sporting 241 : le sport au service de la jeunesse gabonaise";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(180deg,#193fa2,#0a1741)", color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ fontSize: 40, color: "#ffc72c", fontWeight: 700 }}>SPORTING 241</div>
        <div style={{ fontSize: 76, fontWeight: 800, fontStyle: "italic", lineHeight: 1.05, marginTop: 24 }}>LE SPORT AU SERVICE DE LA JEUNESSE GABONAISE</div>
        <div style={{ display: "flex", height: 6, marginTop: 40, width: 360 }}>
          <div style={{ flex: 1, background: "#00873a" }} /><div style={{ flex: 1, background: "#fcab0a" }} /><div style={{ flex: 1, background: "#003a9b" }} />
        </div>
      </div>
    ),
    size,
  );
}
