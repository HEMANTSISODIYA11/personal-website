import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * Content-access layer for blog posts.
 *
 * This is the ONLY module that knows posts are MDX files on disk.
 * If the blog ever moves to a CMS, reimplement these functions and
 * nothing else changes.
 */

export interface PostMeta {
  slug: string;
  title: string;
  date: string; // ISO "YYYY-MM-DD"
  summary: string;
  tags: string[];
  draft: boolean;
  readingTimeMinutes: number;
}

export interface Post extends PostMeta {
  /** Raw MDX body (without frontmatter). */
  body: string;
}

const POSTS_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;

class InvalidPostError extends Error {
  constructor(file: string, problem: string) {
    super(`Invalid blog post "${file}": ${problem}`);
    this.name = "InvalidPostError";
  }
}

/** Parse and validate one MDX file. Fails the build on bad frontmatter — never the visitor. */
function parsePost(filename: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf8");
  return parsePostSource(filename, raw);
}

/** Pure parsing/validation core — exported for unit tests. */
export function parsePostSource(filename: string, raw: string): Post {
  const { data, content } = matter(raw);

  if (typeof data.title !== "string" || data.title.trim() === "") {
    throw new InvalidPostError(filename, "frontmatter needs a non-empty `title`");
  }
  if (typeof data.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) {
    throw new InvalidPostError(filename, "frontmatter needs a `date` in YYYY-MM-DD format (quoted)");
  }
  if (typeof data.summary !== "string" || data.summary.trim() === "") {
    throw new InvalidPostError(filename, "frontmatter needs a non-empty `summary`");
  }

  const words = content.trim().split(/\s+/).filter(Boolean).length;

  return {
    slug: filename.replace(/\.mdx?$/, ""),
    title: data.title,
    date: data.date,
    summary: data.summary,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    readingTimeMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    body: content,
  };
}

function isPublishable(post: Post): boolean {
  // Drafts are visible in dev (for previewing) but never in production builds.
  return process.env.NODE_ENV !== "production" || !post.draft;
}

/** All publishable posts, newest first. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(parsePost)
    .filter(isPublishable)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** A single publishable post, or null if it doesn't exist (page turns this into a 404). */
export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}
