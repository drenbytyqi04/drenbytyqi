import { ImageResponse } from "next/og";
import { getDictionary, hasLocale } from "@/dictionaries";
import { site } from "@/lib/site";

export const alt = "Dren Bytyqi — Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(hasLocale(lang) ? lang : "sq");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 75% 70%, #5a1640 0%, #1f1f21 55%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, color: "#e3b64b", display: "flex" }}>{`{/} ${site.brand}`}</div>
        <div style={{ fontSize: 96, fontWeight: 600, marginTop: 30, display: "flex" }}>{site.name}</div>
        <div style={{ fontSize: 38, color: "#c9c9cc", marginTop: 24, maxWidth: 950, display: "flex" }}>{t.hero.tagline}</div>
      </div>
    ),
    size,
  );
}
