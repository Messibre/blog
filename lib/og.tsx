import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface OgOptions {
  title: string;
  kicker: string;
}

/** Social share card in the blog's notebook palette. */
export function renderOgImage({ title, kicker }: OgOptions) {
  const fontSize = title.length > 70 ? 56 : title.length > 40 ? 68 : 84;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 96px",
          background: "#1a1915",
          color: "#e8e4d9",
          borderLeft: "6px solid #c4736f",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#c4736f",
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            display: "flex",
            fontSize,
            lineHeight: 1.1,
            fontWeight: 700,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            color: "#a39e92",
          }}
        >
          <span>{siteConfig.shortTitle}</span>
          <span>{siteConfig.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
