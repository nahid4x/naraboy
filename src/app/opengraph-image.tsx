import { ImageResponse } from "next/og";

export const alt = "NAHID | Cybersecurity Researcher & Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#050607",
          color: "#e8eef4",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#22d3ee" }}>
          CYBERSECURITY · SOFTWARE
        </div>
        <div style={{ display: "flex", fontSize: 180, fontWeight: 700, marginTop: 20 }}>NAHID</div>
        <div style={{ display: "flex", fontSize: 44, color: "#bfe3ff", marginTop: 10 }}>
          Cybersecurity Researcher &amp; Developer
        </div>
      </div>
    ),
    size,
  );
}
