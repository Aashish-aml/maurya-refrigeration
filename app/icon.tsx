import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1673c7",
          color: "white",
          fontSize: 44,
          fontWeight: 700,
        }}
      >
        MR
      </div>
    ),
    { ...size },
  );
}
