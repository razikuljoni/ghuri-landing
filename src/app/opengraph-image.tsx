import { ImageResponse } from "next/og";

export const alt = "Ghuri — Bill it. Get paid. Go fly.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "#FFC531",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#1B1713",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: "#C6B0FF",
              border: "3px solid #1B1713",
              transform: "rotate(45deg)",
            }}
          />
          <span style={{ fontSize: 44, fontWeight: 900 }}>Ghuri</span>
          <span style={{ fontSize: 28, fontWeight: 700, opacity: 0.6 }}>ঘুড়ি</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 900, lineHeight: 0.95, marginTop: 48 }}>
          <span>Bill it. Get paid.</span>
          <span>Go fly.</span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 600, marginTop: 32, opacity: 0.75 }}>
          The money app for Bangladeshi freelancers — demo concept.
        </div>
      </div>
    ),
    { ...size },
  );
}
