import { ImageResponse } from "next/og";

export const alt = "ForLokMedia. Connecting Local Influence with Local Business.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "#ffc42e",
          color: "#0d1d42",
        }}
      >
        <div style={{ fontSize: 44 }}>ForLokMedia</div>
        <div style={{ fontSize: 88, lineHeight: 1.05, letterSpacing: -3 }}>
          Connecting local influence with local business.
        </div>
        <div style={{ fontSize: 32 }}>A product of Forlok Technologies</div>
      </div>
    ),
    size,
  );
}
