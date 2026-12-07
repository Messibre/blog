// Central site configuration used across metadata, sitemap, robots, RSS, llms.txt and structured data.

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Meseret Birhanu",
  /** Every name and handle the author is known by — used for entity SEO and structured data. */
  alternateNames: ["MessiBre", "Meseret Birhanu Nigus"],
  handle: "MessiBre",
  shortTitle: "Meseret Birhanu (MessiBre)",
  title: "Meseret Birhanu (MessiBre) — Software Engineering Blog",
  tagline: "Thoughts & Writing",
  description:
    "Meseret Birhanu Nigus, also known as MessiBre, writes about software engineering, web development and building technology that matters. Read his essays, notes and ideas.",
  url: normalizeUrl(
    process.env.NEXT_PUBLIC_SITE_URL || "https://meseret-birhanu.vercel.app",
  ),
  author: {
    name: "Meseret Birhanu",
    fullName: "Meseret Birhanu Nigus",
    givenName: "Meseret",
    familyName: "Birhanu",
    jobTitle: "Software Engineer",
    email: "messibre21@gmail.com",
    github: "https://github.com/Messibre",
    linkedin: "https://linkedin.com/in/meseret-birhanu-nigus",
    x: "https://x.com/MessiBre21",
  },
  locale: "en_US",
  themeColor: { light: "#f4f1ea", dark: "#1a1915" },
  keywords: [
    "Meseret Birhanu",
    "Meseret Birhanu Nigus",
    "MessiBre",
    "Messibre",
    "Meseret Birhanu blog",
    "Meseret Birhanu software engineer",
    "MessiBre blog",
    "MessiBre GitHub",
    "software engineering",
    "technology blog",
    "personal blog",
    "programming",
    "web development",
    "engineering perspectives",
  ],
} as const;

export const siteUrl = siteConfig.url;

/** Profiles that identify the same person; used for `sameAs` and `rel="me"` links. */
export const authorProfiles: string[] = [
  siteConfig.author.github,
  siteConfig.author.linkedin,
  siteConfig.author.x,
];

/** Stable JSON-LD node identifiers shared across every page. */
export const schemaIds = {
  website: `${siteConfig.url}/#website`,
  blog: `${siteConfig.url}/#blog`,
  person: `${siteConfig.url}/#person`,
} as const;

/** Build an absolute URL from a site-relative path. */
export function absoluteUrl(path = ""): string {
  if (!path) return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Strip common markdown syntax and collapse whitespace into a plain-text excerpt. */
export function getExcerpt(content: string, maxLength = 160): string {
  const plainText = toPlainText(content);

  if (plainText.length <= maxLength) return plainText;
  return `${plainText.slice(0, maxLength).trim()}…`;
}

/** Convert markdown into collapsed plain text. */
export function toPlainText(content: string): string {
  return content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#*_~>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
