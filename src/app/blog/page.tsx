import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { EmptyState } from "@/components/ui/EmptyState";
import { PostList } from "@/components/sections/PostList";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on backend systems, infrastructure, and the things that break at scale.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Container>
      <div className="pt-16 sm:pt-24">
        <Eyebrow>Blog</Eyebrow>
        <h1 className="mt-5 font-serif text-4xl text-ink">Writing</h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">
          Notes on backend systems, infrastructure, and the things that break at scale.
        </p>
      </div>
      <div className="mt-12">
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <EmptyState
            status="0 posts · queue warming up"
            title="First posts are in the pipeline"
            body="Deep dives from real production work — migrations, incidents, and architecture decisions. Subscribe to the RSS feed to catch the first one."
            action={{ label: "RSS feed", href: "/rss.xml" }}
          />
        )}
      </div>
    </Container>
  );
}
