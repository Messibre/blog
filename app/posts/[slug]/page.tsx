import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogHeader } from "@/components/blog/header";
import { BlogFooter } from "@/components/blog/footer";
import { PostView } from "@/components/blog/post-view";
import { JsonLd } from "@/components/seo/json-ld";
import {
  countWords,
  formatPostDate,
  getAllPosts,
  getPostBySlug,
  toIsoDate,
} from "@/lib/posts";
import { authorRef, breadcrumbNode } from "@/lib/schema";
import {
  absoluteUrl,
  getExcerpt,
  schemaIds,
  siteConfig,
  toPlainText,
} from "@/lib/site";

export const revalidate = 600;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post not found",
      description: "The requested post could not be found.",
      robots: { index: false, follow: false },
    };
  }

  const description = getExcerpt(post.content);
  const url = absoluteUrl(`/posts/${post.slug}`);

  return {
    title: post.title,
    description,
    authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
    keywords: [...siteConfig.keywords, post.title],
    alternates: {
      canonical: `/posts/${post.slug}`,
      types: {
        "text/markdown": [{ url: `/posts/${post.slug}.md`, title: post.title }],
      },
    },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description,
      publishedTime: toIsoDate(post.date),
      modifiedTime: toIsoDate(post.updatedAt ?? post.date),
      authors: [siteConfig.author.fullName],
      siteName: siteConfig.shortTitle,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const description = getExcerpt(post.content);
  const url = absoluteUrl(`/posts/${post.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description,
        datePublished: toIsoDate(post.date),
        dateModified: toIsoDate(post.updatedAt ?? post.date),
        url,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        image: absoluteUrl(`/posts/${post.slug}/opengraph-image`),
        inLanguage: "en",
        wordCount: countWords(toPlainText(post.content)),
        articleBody: toPlainText(post.content),
        keywords: siteConfig.keywords.slice(0, 6).join(", "),
        isPartOf: { "@id": schemaIds.blog },
        author: authorRef(),
        publisher: { "@id": schemaIds.person },
        copyrightHolder: { "@id": schemaIds.person },
      },
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: post.title, path: `/posts/${post.slug}` },
      ]),
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={jsonLd} />
      <BlogHeader />

      <main className="flex-1 w-full px-6 md:px-8 py-8 md:py-12">
        <div className="max-w-2xl mx-auto relative">
          <div
            className="absolute left-0 md:-left-8 top-0 bottom-0 w-px bg-notebook-line hidden md:block"
            aria-hidden="true"
          />

          <div className="md:pl-8">
            <PostView
              post={{
                _id: post._id,
                title: post.title,
                content: post.content,
                slug: post.slug,
                date: formatPostDate(post.date),
              }}
              backHref="/"
            />
          </div>
        </div>
      </main>

      <BlogFooter />
    </div>
  );
}
