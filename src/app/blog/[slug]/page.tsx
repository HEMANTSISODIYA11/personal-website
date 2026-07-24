import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

export const dynamicParams = false; // unknown slugs 404 at build-defined routes

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: { type: "article", publishedTime: post.date, url: `/blog/${slug}` },
  };
}

const mdxOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [
    [
      rehypePrettyCode,
      { theme: { light: "github-light", dark: "github-dark" }, keepBackground: true },
    ],
  ],
  // rehype plugin tuple typing is looser than the mdx option type expects
} as never;

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <Container>
      <article className="pt-16 sm:pt-24">
        <header>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingTimeMinutes} min read</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-ink">{post.title}</h1>
          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
        </header>
        <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-serif prose-headings:font-normal prose-a:text-accent">
          <MDXRemote source={post.body} options={{ mdxOptions }} />
        </div>
      </article>
    </Container>
  );
}
