import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} - ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social-share image (used by every page unless a page sets its own). */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B1020", color: "#F2F4FA", padding: 80 }}>
        <div style={{ display: "flex", fontSize: 52, fontWeight: 800, fontStyle: "italic" }}>
          LiftSky<span style={{ color: "#FF7300" }}>24</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            Take your brand <span style={{ color: "#FF7300", marginLeft: 20 }}>higher.</span>
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#98A2BE", marginTop: 28 }}>Websites · Apps · SEO · Social media · Ads</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 240, background: "#FF7300", borderRadius: 6 }} />
      </div>
    ),
    size
  );
}
