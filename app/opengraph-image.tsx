import { ImageResponse } from "next/og"
import fs from "fs"
import path from "path"

export const alt = "Wolvexis Technologies — Engineering Tomorrow. Together."
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

function getLogoDataUri(): string | null {
  try {
    const logoPath = path.join(
      process.cwd(),
      "public",
      "Comapny logo",
      "01_primary_horizontal_transparent.png"
    )
    const buffer = fs.readFileSync(logoPath)
    return `data:image/png;base64,${buffer.toString("base64")}`
  } catch {
    return null
  }
}

export default function OpenGraphImage() {
  const logoSrc = getLogoDataUri()

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #060B18 0%, #0B1F44 55%, #1B1245 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Tag & Real Company Logo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#FFFFFF",
              borderRadius: "20px",
              padding: "16px 28px",
            }}
          >
            {logoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoSrc}
                alt="Wolvexis Technologies"
                height={76}
                style={{ objectFit: "contain" }}
              />
            ) : (
              <div style={{ fontSize: "24px", fontWeight: 800, color: "#0B1F44" }}>
                WOLVEXIS TECHNOLOGIES
              </div>
            )}
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(212, 175, 106, 0.5)",
              color: "#D4AF6A",
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.12em",
            }}
          >
            ENTERPRISE ENGINEERING
          </div>
        </div>

        {/* Main Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            Engineering Tomorrow. Together.
          </div>
          <div style={{ fontSize: "24px", color: "#CBD5E1", lineHeight: 1.45, fontWeight: 400 }}>
            Custom Enterprise Software • Cloud Architectures • Next.js &amp; TypeScript Platforms • Engineering Mentorship
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94A3B8",
          }}
        >
          <div>www.wolvexistechnologies.cloud</div>
          <div style={{ color: "#D4AF6A", fontWeight: 600 }}>Indore, India &bull; Global Delivery</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
