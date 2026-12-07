import { Suspense } from "react";
import { BlogHeader } from "@/components/blog/header";
import { BlogFooter } from "@/components/blog/footer";
import { PostList } from "@/components/blog/post-list";
import { PostSearch } from "@/components/blog/post-search";
import { JsonLd } from "@/components/seo/json-ld";
import { formatPostDate, getAllPosts, toIsoDate } from "@/lib/posts";
import { blogNode } from "@/lib/schema";
import { absoluteUrl, getExcerpt, schemaIds, siteConfig } from "@/lib/site";

// Posts are rendered on the server so crawlers and AI agents receive the full list
// in the initial HTML. Incremental regeneration keeps it fresh; creating a post also
// revalidates this page immediately.
export const revalidate = 300;

export default async function BlogPage() {
  const rawPosts = await getAllPosts();

  const posts = rawPosts.map((post) => ({
    _id: post._id,
    title: post.title,
    slug: post.slug,
    content: post.content,
    date: formatPostDate(post.date),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        isPartOf: { "@id": schemaIds.website },
        about: { "@id": schemaIds.person },
        mainEntity: { "@id": schemaIds.blog },
        inLanguage: "en",
      },
      {
        ...blogNode(),
        blogPost: rawPosts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          url: absoluteUrl(`/posts/${post.slug}`),
          description: getExcerpt(post.content),
          datePublished: toIsoDate(post.date),
          dateModified: toIsoDate(post.updatedAt ?? post.date),
          author: { "@id": schemaIds.person },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <JsonLd data={jsonLd} />
      <BlogHeader />

      <main className="flex-1 w-full px-6 md:px-8 py-8 md:py-12">
        {/* Notebook margin effect container */}
        <div className="max-w-2xl mx-auto relative">
          {/* Left margin line */}
          <div
            className="absolute left-0 md:-left-8 top-0 bottom-0 w-px bg-notebook-line hidden md:block"
            aria-hidden="true"
          />

          {/* Content area */}
          <div className="md:pl-8">
            {/* The fallback is the full post list, so the prerendered HTML is never empty. */}
            <Suspense
              fallback={
                <>
                  <div className="mb-12">
                    <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-foreground mb-4">
                      Thoughts &amp; Writing
                    </h1>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">
                      Personal reflections on engineering, technology, and
                      building things that matter, by Meseret Birhanu Nigus
                      (MessiBre).
                    </p>
                  </div>
                  <PostList posts={posts} />
                </>
              }
            >
              <PostSearch posts={posts} />
            </Suspense>
          </div>
        </div>
      </main>

      <BlogFooter />
    </div>
  );
}
