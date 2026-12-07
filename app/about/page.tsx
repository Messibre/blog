import type { Metadata } from "next";
import Link from "next/link";
import { BlogHeader } from "@/components/blog/header";
import { BlogFooter } from "@/components/blog/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbNode, personNode } from "@/lib/schema";
import { absoluteUrl, schemaIds, siteConfig } from "@/lib/site";

const description = `${siteConfig.author.fullName}, also known as ${siteConfig.handle}, is a software engineer who writes about engineering, technology and building things that matter.`;

export const metadata: Metadata = {
  title: `About ${siteConfig.author.name} (${siteConfig.handle})`,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    url: absoluteUrl("/about"),
    title: `About ${siteConfig.author.fullName} (${siteConfig.handle})`,
    description,
    firstName: siteConfig.author.givenName,
    lastName: siteConfig.author.familyName,
    username: siteConfig.handle,
  },
};

export default function AboutPage() {
  const { author } = siteConfig;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${absoluteUrl("/about")}#webpage`,
        url: absoluteUrl("/about"),
        name: `About ${author.fullName} (${siteConfig.handle})`,
        description,
        isPartOf: { "@id": schemaIds.website },
        mainEntity: { "@id": schemaIds.person },
        inLanguage: "en",
      },
      personNode(),
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={jsonLd} />
      <BlogHeader />

      <main className="flex-1 w-full px-6 md:px-8 py-8 md:py-12">
        <article className="max-w-2xl mx-auto">
          <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-foreground mb-6">
            About {author.name}
          </h1>

          <div className="space-y-4 text-foreground/90 leading-relaxed">
            <p>
              I&apos;m <strong>{author.fullName}</strong>, a{" "}
              {author.jobTitle.toLowerCase()}. Online I go by{" "}
              <strong>{siteConfig.handle}</strong>, and I publish as{" "}
              <strong>{author.name}</strong>.
            </p>
            <p>
              This blog is where I think in public about engineering,
              technology, and building things that matter. Read the{" "}
              <Link
                href="/"
                className="underline underline-offset-4 decoration-notebook-line hover:decoration-foreground"
              >
                latest posts
              </Link>{" "}
              or follow along by{" "}
              <Link
                href="/rss"
                className="underline underline-offset-4 decoration-notebook-line hover:decoration-foreground"
              >
                RSS
              </Link>
              .
            </p>
          </div>

          <h2 className="font-[family-name:var(--font-playfair)] text-xl text-foreground mt-10 mb-3">
            Elsewhere
          </h2>
          <ul className="space-y-2 text-foreground/90">
            <li>
              <a
                href={author.github}
                rel="me noopener noreferrer"
                target="_blank"
                className="underline underline-offset-4 decoration-notebook-line hover:decoration-foreground"
              >
                GitHub — {siteConfig.handle}
              </a>
            </li>
            <li>
              <a
                href={author.linkedin}
                rel="me noopener noreferrer"
                target="_blank"
                className="underline underline-offset-4 decoration-notebook-line hover:decoration-foreground"
              >
                LinkedIn — {author.fullName}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${author.email}`}
                className="underline underline-offset-4 decoration-notebook-line hover:decoration-foreground"
              >
                {author.email}
              </a>
            </li>
          </ul>
        </article>
      </main>

      <BlogFooter />
    </div>
  );
}
