import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    kicker: `${siteConfig.handle} · ${siteConfig.author.fullName}`,
  });
}
