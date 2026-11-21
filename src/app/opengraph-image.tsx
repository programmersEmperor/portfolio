import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OpenGraphImage = async () => {
  const portrait = await readFile(join(process.cwd(), "src/app/og-portrait.jpg"));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "72px",
          background: "radial-gradient(80% 110% at 0% 0%, #0f3a2b 0%, #0b0b0d 62%)",
          color: "#f3f4f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          {site.openToWork ? (
            <div
              style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28, fontSize: 24, color: "#9ca3af" }}
            >
              <div style={{ width: 12, height: 12, borderRadius: 999, background: "#34d399" }} />
              {site.availability}
            </div>
          ) : null}
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div style={{ marginTop: 20, fontSize: 32, color: "#7ee8b8" }}>{site.role}</div>
          <div style={{ marginTop: 8, fontSize: 26, color: "#9ca3af" }}>{site.credential}</div>
          <div style={{ marginTop: 44, fontSize: 22, color: "#6b7280" }}>
            {`${site.location.city}, ${site.location.country} · almualimi.com`}
          </div>
        </div>
        <img
          src={portraitSrc}
          alt=""
          width={380}
          height={380}
          style={{ borderRadius: 24, objectFit: "cover", border: "2px solid rgba(255,255,255,0.12)" }}
        />
      </div>
    ),
    size,
  );
};

export default OpenGraphImage;
