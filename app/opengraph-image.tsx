import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mehdi HBOUT | IT Transformation & Consulting";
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
          justifyContent: "center",
          background: "#102E47",
          padding: 80,
        }}
      >
        <div
          style={{
            color: "#C5A46D",
            fontSize: 24,
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          IT Transformation & Consulting
        </div>
        <div
          style={{
            color: "#F5F7FA",
            fontSize: 72,
            marginTop: 24,
            fontWeight: 500,
          }}
        >
          Mehdi HBOUT
        </div>
        <div style={{ color: "#D5DDE6", fontSize: 28, marginTop: 20 }}>
          Senior IT Project Lead · Casablanca
        </div>
      </div>
    ),
    size
  );
}
