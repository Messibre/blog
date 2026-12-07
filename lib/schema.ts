import { absoluteUrl, authorProfiles, schemaIds, siteConfig } from "@/lib/site";

/** The author as a Person entity, including every alias so search engines and LLMs resolve them to one identity. */
export function personNode() {
  const { author } = siteConfig;
  return {
    "@type": "Person",
    "@id": schemaIds.person,
    name: author.name,
    givenName: author.givenName,
    familyName: author.familyName,
    alternateName: [author.fullName, siteConfig.handle],
    jobTitle: author.jobTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    mainEntityOfPage: absoluteUrl("/about"),
    image: absoluteUrl("/logo.png"),
    email: `mailto:${author.email}`,
    sameAs: authorProfiles,
    knowsAbout: [
      "Software engineering",
      "Web development",
      "Programming",
      "Technology",
    ],
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": schemaIds.website,
    url: siteConfig.url,
    name: siteConfig.title,
    alternateName: [
      siteConfig.shortTitle,
      `${siteConfig.handle} Blog`,
      `${siteConfig.author.fullName} Blog`,
    ],
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": schemaIds.person },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function blogNode() {
  return {
    "@type": "Blog",
    "@id": schemaIds.blog,
    url: siteConfig.url,
    name: `${siteConfig.shortTitle} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    inLanguage: "en",
    isPartOf: { "@id": schemaIds.website },
    author: { "@id": schemaIds.person },
    publisher: { "@id": schemaIds.person },
  };
}

export function breadcrumbNode(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Inline author reference used inside article-level nodes. */
export function authorRef() {
  return {
    "@type": "Person",
    "@id": schemaIds.person,
    name: siteConfig.author.name,
    alternateName: [siteConfig.author.fullName, siteConfig.handle],
    url: siteConfig.url,
    sameAs: authorProfiles,
  };
}
