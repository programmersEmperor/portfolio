import { ImageResponse } from "next/og";

// iOS ignores SVG favicons; this renders the same "MA" mark as a 180×180 PNG at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const AppleIcon = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0b0d",
          color: "#ffffff",
          fontSize: 76,
          fontWeight: 700,
          letterSpacing: -3,
          fontFamily: "monospace",
        }}
      >
        MA
      </div>
    ),
    size,
  );

export default AppleIcon;
