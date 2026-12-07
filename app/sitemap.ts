import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  const latest = posts.reduce<Date | undefined>((acc, post) => {
    const modified = new Date(post.updatedAt ?? post.date);
    return !acc || modified > acc ? modified : acc;
  }, undefined);

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/posts/${post.slug}`),
    lastModified: new Date(post.updatedAt ?? post.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: absoluteUrl(),
      lastModified: latest,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: latest,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    ...postEntries,
  ];
}
