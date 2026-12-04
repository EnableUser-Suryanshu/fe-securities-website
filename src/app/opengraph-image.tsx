import { ImageResponse } from "next/og";

export const alt = "FE Securities, Financial Market Specialists since 1995";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#ffffff",
          borderBottom: "16px solid #1B78B3",
          color: "#0c1e31",
          fontFamily: "serif",
        }}
      >
        <svg width="150" height="105" viewBox="0 0 223 156">
          <path d="M0 0H111V30H38V66H96V95H38V156H0Z" fill="#1B78B3" />
          <path d="M111 0H223V30H148V62H207V95H148V126H223V156H111Z" fill="#239847" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>Financial market specialists since 1995</div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#3a4757", fontFamily: "sans-serif" }}>
            FE Securities Pvt. Ltd., New Delhi · NSE · BSE · CDSL · SEBI registered PMS
          </div>
        </div>
      </div>
    ),
    size,
  );
}
