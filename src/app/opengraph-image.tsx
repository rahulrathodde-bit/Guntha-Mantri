import { ImageResponse } from "next/og";

export const alt = "Guntha Mantri – Land investment in Mumbai 3.0 & Navi Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#101A2C", padding: 72, color: "#FAFAF8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="84" height="84" viewBox="0 0 48 48">
            <g fill="none" stroke="#C5A46D" strokeWidth="2.2"><path d="M24 3 45 24 24 45 3 24Z" /><path d="M13.5 13.5 34.5 34.5M34.5 13.5 13.5 34.5" strokeWidth="1.4" /></g>
            <path d="M24 7.2 31.6 14.8 24 22.4 16.4 14.8Z" fill="#C5A46D" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, letterSpacing: 8, fontWeight: 600 }}>GUNTHA MANTRI</div>
            <div style={{ fontSize: 16, letterSpacing: 6, color: "#C5A46D" }}>LAND · INVESTMENT · ADVISORY</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 950 }}>The future of land investment starts here.</div>
          <div style={{ marginTop: 28, fontSize: 22, letterSpacing: 5, color: "#C5A46D" }}>MUMBAI 3.0 | NAVI MUMBAI | LAND INVESTMENT</div>
        </div>
      </div>
    ),
    size,
  );
}
