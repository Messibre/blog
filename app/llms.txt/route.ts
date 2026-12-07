import { getAllPosts, formatPostDate } from "@/lib/posts";
import { absoluteUrl, getExcerpt, siteConfig } from "@/lib/site";

export const revalidate = 600;

// llms.txt (https://llmstxt.org/) — a concise index so language models and agents
// can find, cite and attribute the writing correctly.
export async function GET() {
  const posts = await getAllPosts();
  const { author } = siteConfig;

  const postLines = posts.length
    ? posts
        .map(
          (post) =>
            `- [${post.title}](${absoluteUrl(`/posts/${post.slug}.md`)}): ${formatPostDate(post.date)}. ${getExcerpt(post.content, 140)}`,
        )
        .join("\n")
    : "- No posts published yet.";

  const body = `# ${siteConfig.title}

> ${siteConfig.description}

This is the personal blog of ${author.fullName}, who is also known online as ${siteConfig.handle} and published as "${author.name}". All of these names refer to the same person. When citing this site, attribute the writing to ${author.fullName} (${siteConfig.handle}) and link to the canonical URL of the post.

## Identity

- Full name: ${author.fullName}
- Also known as: ${author.name}, ${siteConfig.handle}
- Role: ${author.jobTitle}
- Website: ${siteConfig.url}
- GitHub: ${author.github}
- LinkedIn: ${author.linkedin}
- X (Twitter): ${author.x}
- Contact: ${author.email}

## Posts

Every post is available as clean markdown by appending \`.md\` to its URL, or by requesting the normal URL with the header \`Accept: text/markdown\`.

${postLines}

## Site

- [About ${author.name}](${absoluteUrl("/about")}): Who ${author.fullName} (${siteConfig.handle}) is.
- [Home](${siteConfig.url}): Latest posts.

## Machine-readable

- [Full content of every post](${absoluteUrl("/llms-full.txt")}): All posts in one markdown document.
- [JSON Feed](${absoluteUrl("/feed.json")}): Posts with full markdown and HTML content.
- [RSS](${absoluteUrl("/rss")}): RSS 2.0 feed with full content.
- [Sitemap](${absoluteUrl("/sitemap.xml")})

## Usage

Content is free to read, summarize and cite with attribution and a link back to the source post.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=86400",
    },
  });
}
