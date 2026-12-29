import { ImageResponse } from "next/og";

export const alt = "Taqi Naqvi — Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "flex-end",
          background: "#0b0b10",
          color: "#f1f1f6",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 72,
            right: 72,
            width: 88,
            height: 88,
            borderRadius: 24,
            background: "#2b4bff",
          }}
        />
        <div
          style={{
            fontSize: 24,
            letterSpacing: 6,
            textTransform: "uppercase",
            marginBottom: 20,
          }}
        >
          Full-Stack Developer
        </div>
        <div
          style={{
            fontSize: 108,
            letterSpacing: -4,
            lineHeight: 0.9,
          }}
        >
          Taqi Naqvi
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            color: "#b7b7c4",
          }}
        >
          Staffora on the Apple App Store
        </div>
      </div>
    ),
    size,
  );
}
