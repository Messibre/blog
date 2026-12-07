import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { formatPostDate, getPostBySlug } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.shortTitle} blog post`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return renderOgImage({
    title: post?.title ?? siteConfig.title,
    kicker: post ? formatPostDate(post.date) : siteConfig.tagline,
  });
}
