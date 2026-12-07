import { getAllPosts, toIsoDate } from "@/lib/posts";
import { absoluteUrl, getExcerpt, siteConfig } from "@/lib/site";

export const revalidate = 600;

// JSON Feed 1.1 (https://www.jsonfeed.org/) — structured posts for agents and readers.
export async function GET() {
  const posts = await getAllPosts();
  const author = {
    name: siteConfig.author.fullName,
    url: absoluteUrl("/about"),
  };

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: siteConfig.title,
    home_page_url: siteConfig.url,
    feed_url: absoluteUrl("/feed.json"),
    description: siteConfig.description,
    language: "en",
    authors: [author],
    items: posts.map((post) => ({
      id: absoluteUrl(`/posts/${post.slug}`),
      url: absoluteUrl(`/posts/${post.slug}`),
      title: post.title,
      summary: getExcerpt(post.content, 200),
      content_text: post.content,
      date_published: toIsoDate(post.date),
      date_modified: toIsoDate(post.updatedAt ?? post.date),
      authors: [author],
      tags: [siteConfig.handle, siteConfig.author.name],
      _markdown_url: absoluteUrl(`/posts/${post.slug}.md`),
    })),
  };

  return new Response(JSON.stringify(feed), {
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=86400",
    },
  });
}
