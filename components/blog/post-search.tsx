"use client";

import { useSearchParams } from "next/navigation";
import { PostList, type Post } from "@/components/blog/post-list";
import { Empty, EmptyDescription, EmptyTitle } from "@/components/ui/empty";

interface PostSearchProps {
  posts: Post[];
}

export function PostSearch({ posts }: PostSearchProps) {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const normalizedQuery = query.toLowerCase();

  const filteredPosts = normalizedQuery
    ? posts.filter(
        (post) =>
          post.title.toLowerCase().includes(normalizedQuery) ||
          post.content.toLowerCase().includes(normalizedQuery),
      )
    : posts;

  return (
    <>
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-foreground mb-4">
          {query ? "Search Results" : "Thoughts & Writing"}
        </h1>
        <p className="text-muted-foreground leading-relaxed max-w-lg">
          {query ? (
            <>
              Showing posts matching{" "}
              <span className="text-foreground font-medium">
                &ldquo;{query}&rdquo;
              </span>
            </>
          ) : (
            "Personal reflections on engineering, technology, and building things that matter, by Meseret Birhanu Nigus (MessiBre)."
          )}
        </p>
      </div>

      {posts.length === 0 ? (
        <Empty className="py-16">
          <EmptyTitle>No posts yet</EmptyTitle>
          <EmptyDescription>The first thought awaits...</EmptyDescription>
        </Empty>
      ) : filteredPosts.length === 0 ? (
        <Empty className="py-16">
          <EmptyTitle>No matching posts</EmptyTitle>
          <EmptyDescription>
            Nothing found for &ldquo;{query}&rdquo;. Try a different search.
          </EmptyDescription>
        </Empty>
      ) : (
        <PostList posts={filteredPosts} />
      )}
    </>
  );
}
