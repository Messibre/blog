import { getAllPosts, formatPostDate } from "@/lib/posts";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const revalidate = 600;

// Every post in a single markdown document, so an agent can ingest the whole blog in one request.
export async function GET() {
  const posts = await getAllPosts();
  const { author } = siteConfig;

  const sections = posts
    .map(
      (post) => `---

## ${post.title}

- URL: ${absoluteUrl(`/posts/${post.slug}`)}
- Published: ${formatPostDate(post.date)}
- Author: ${author.fullName} (${siteConfig.handle})

${post.content.trim()}
`,
    )
    .join("\n");

  const body = `# ${siteConfig.title} — full content

> ${siteConfig.description}

Author: ${author.fullName}, also known as ${author.name} and ${siteConfig.handle}. Site: ${siteConfig.url}

${sections}`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=86400",
    },
  });
}
