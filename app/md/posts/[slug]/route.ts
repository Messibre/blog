import { getPostBySlug, postToMarkdown } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const revalidate = 600;

// Markdown twin of every post. Reached through `/posts/<slug>.md` or by sending
// `Accept: text/markdown` to `/posts/<slug>` (see proxy.ts).
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const post = await getPostBySlug(slug.replace(/\.md$/, ""));

  if (!post) {
    return new Response("# Not found\n\nThis post does not exist.\n", {
      status: 404,
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }

  const canonical = absoluteUrl(`/posts/${post.slug}`);
  const body = postToMarkdown(post, {
    url: canonical,
    author: siteConfig.author.fullName,
    aliases: [siteConfig.author.name, siteConfig.handle],
  });

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=86400",
      Vary: "Accept",
      // The HTML page is the canonical document; keep this copy out of search results.
      "X-Robots-Tag": "noindex",
      Link: `<${canonical}>; rel="canonical"`,
      "X-Markdown-Tokens": String(Math.ceil(body.length / 4)),
    },
  });
}
