import { describe, expect, it, vi, afterEach } from "vitest";
import { getAllPosts, parsePostSource } from "../posts";

const post = (frontmatter: string, body = "Some body text.") =>
  `---\n${frontmatter}\n---\n\n${body}`;

const VALID = `title: "A post"\ndate: "2026-01-15"\nsummary: "It works."\ntags: ["infra"]`;

describe("parsePostSource", () => {
  it("parses valid frontmatter into a Post", () => {
    const p = parsePostSource("a-post.mdx", post(VALID));
    expect(p).toMatchObject({
      slug: "a-post",
      title: "A post",
      date: "2026-01-15",
      summary: "It works.",
      tags: ["infra"],
      draft: false,
    });
    expect(p.body).toContain("Some body text.");
  });

  it("derives the slug from the filename", () => {
    expect(parsePostSource("hello-world.md", post(VALID)).slug).toBe("hello-world");
  });

  it("rejects a missing title", () => {
    expect(() =>
      parsePostSource("x.mdx", post(`date: "2026-01-15"\nsummary: "s"`)),
    ).toThrow(/needs a non-empty `title`/);
  });

  it("rejects an unquoted/invalid date", () => {
    // YAML parses unquoted dates as Date objects — we require quoted ISO strings.
    expect(() =>
      parsePostSource("x.mdx", post(`title: "t"\ndate: 2026-01-15\nsummary: "s"`)),
    ).toThrow(/YYYY-MM-DD/);
  });

  it("rejects a missing summary", () => {
    expect(() =>
      parsePostSource("x.mdx", post(`title: "t"\ndate: "2026-01-15"`)),
    ).toThrow(/needs a non-empty `summary`/);
  });

  it("defaults tags to [] and reading time to at least 1 minute", () => {
    const p = parsePostSource("x.mdx", post(`title: "t"\ndate: "2026-01-15"\nsummary: "s"`, "tiny"));
    expect(p.tags).toEqual([]);
    expect(p.readingTimeMinutes).toBe(1);
  });

  it("computes reading time from word count", () => {
    const words = Array.from({ length: 600 }, (_, i) => `w${i}`).join(" ");
    const p = parsePostSource("x.mdx", post(VALID, words));
    expect(p.readingTimeMinutes).toBe(3); // 600 words / 200 wpm
  });
});

describe("getAllPosts", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("includes drafts outside production (dev preview)", () => {
    const slugs = getAllPosts().map((p) => p.slug);
    expect(slugs).toContain("example-post"); // the draft template in content/blog
  });

  it("excludes drafts in production builds", () => {
    vi.stubEnv("NODE_ENV", "production");
    const drafts = getAllPosts().filter((p) => p.draft);
    expect(drafts).toEqual([]);
  });

  it("sorts newest first", () => {
    const dates = getAllPosts().map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});
