import { cache } from "react";

export interface PostRecord {
  _id?: string;
  title: string;
  content: string;
  slug: string;
  date: string | Date;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

/** Load every post, newest first. Returns an empty list when the database is unreachable. */
export const getAllPosts = cache(async (): Promise<PostRecord[]> => {
  try {
    const { default: dbConnect } = await import("@/lib/db");
    const { default: Post } = await import("@/models/Post");

    await dbConnect();
    const posts = await Post.find({}).sort({ date: -1 }).lean();
    return JSON.parse(JSON.stringify(posts)) as PostRecord[];
  } catch (error) {
    console.error("Failed to load posts", error);
    return [];
  }
});

export const getPostBySlug = cache(
  async (slug: string): Promise<PostRecord | null> => {
    try {
      const { default: dbConnect } = await import("@/lib/db");
      const { default: Post } = await import("@/models/Post");

      await dbConnect();
      const post = await Post.findOne({ slug: slug.toLowerCase() }).lean();
      if (!post) return null;

      return JSON.parse(JSON.stringify(post)) as PostRecord;
    } catch (error) {
      console.error("Error loading post for slug", slug, error);
      return null;
    }
  },
);

export function formatPostDate(dateString: string | Date): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return String(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** ISO string that never throws on malformed dates. */
export function toIsoDate(value: string | Date | undefined): string {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime())
    ? new Date().toISOString()
    : date.toISOString();
}

export function countWords(content: string): number {
  const trimmed = content.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Render a post as a standalone markdown document for LLMs and agents. */
export function postToMarkdown(
  post: PostRecord,
  meta: { url: string; author: string; aliases: readonly string[] },
): string {
  const published = toIsoDate(post.date);
  const updated = toIsoDate(post.updatedAt ?? post.date);

  return `---
title: ${JSON.stringify(post.title)}
url: ${meta.url}
author: ${JSON.stringify(meta.author)}
author_aliases: ${JSON.stringify(meta.aliases)}
published: ${published}
updated: ${updated}
---

# ${post.title}

${post.content.trim()}
`;
}
