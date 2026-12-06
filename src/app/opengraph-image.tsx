import { ImageResponse } from "next/og";

export const alt = "Gamer Buddy: your PC's health diary for gaming";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0B0F1A 0%, #1d2a52 100%)",
          color: "#EEF2FF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 700 }}>
          <div style={{ width: 20, height: 20, borderRadius: 10, background: "#4CC9FF" }} />
          Gamer Buddy
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>Your PC&apos;s health diary</div>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -3, color: "#4CC9FF" }}>for gaming.</div>
        </div>
        <div style={{ fontSize: 30, color: "#A9B4D0" }}>Windows app · Demo by request</div>
      </div>
    ),
    size,
  );
}
