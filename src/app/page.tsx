import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { EmptyState } from "@/components/ui/EmptyState";
import { Hero } from "@/components/sections/Hero";
import { PostList } from "@/components/sections/PostList";
import { getAllPosts } from "@/lib/posts";

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <Container>
      <Hero />

      <section className="mt-24">
        <div className="flex items-baseline justify-between">
          <Eyebrow>Writing</Eyebrow>
          <Link href="/blog" className="font-mono text-xs text-accent hover:underline">
            all posts →
          </Link>
        </div>
        <div className="mt-6">
          {latestPosts.length > 0 ? (
            <PostList posts={latestPosts} />
          ) : (
            <EmptyState
              status="0 posts · queue warming up"
              title="Writing lands here soon"
              body="Notes on backend systems, infrastructure, and the things that break at scale. First posts are in the pipeline."
              action={{ label: "Get in touch meanwhile", href: "/contact" }}
            />
          )}
        </div>
      </section>
    </Container>
  );
}
