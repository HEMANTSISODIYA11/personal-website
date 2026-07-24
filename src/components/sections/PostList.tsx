import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { Tag } from "@/components/ui/Tag";

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function PostList({ posts }: { posts: PostMeta[] }) {
  return (
    <ul className="divide-y divide-line">
      {posts.map((post) => (
        <li key={post.slug} className="py-8 first:pt-0">
          <article>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingTimeMinutes} min read</span>
              {post.draft && (
                <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent">draft — dev only</span>
              )}
            </div>
            <h2 className="mt-2 font-serif text-2xl text-ink">
              <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-accent">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{post.summary}</p>
            {post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            )}
          </article>
        </li>
      ))}
    </ul>
  );
}
