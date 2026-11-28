import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} · ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen que se muestra al compartir el enlace en WhatsApp, Facebook, etc. */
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
          padding: "0 80px",
          background: "linear-gradient(135deg, #0F2942 0%, #17385a 100%)",
          color: "#ffffff",
        }}
      >
        <svg width="220" height="92" viewBox="0 0 240 100" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round">
          <rect x="14" y="22" width="88" height="62" rx="26" />
          <rect x="138" y="22" width="88" height="62" rx="26" />
          <path d="M102 46c10-9 26-9 36 0" />
        </svg>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 36, letterSpacing: -2 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 40, marginTop: 16, color: "#dbe6f1", maxWidth: 900 }}>
          Dona marcos ópticos o solicita uno gratis
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 18, background: "#047857" }} />
      </div>
    ),
    size,
  );
}
