# Adding Content

Content never requires touching component code. Commit + push to `main` and
Vercel redeploys the site automatically.

## Publish a blog post

1. Copy the template:
   ```bash
   cp content/blog/example-post.mdx content/blog/my-post-slug.mdx
   ```
   The filename becomes the URL: `/blog/my-post-slug`.
2. Edit the frontmatter:
   ```yaml
   ---
   title: "My post title"
   date: "2026-08-01"        # quoted, YYYY-MM-DD — unquoted dates fail the build
   summary: "One or two sentences shown in lists, RSS, and search results."
   tags: ["aws", "postgres"] # optional
   draft: false              # true = visible in `pnpm dev` only, never deployed
   ---
   ```
3. Write the body in Markdown/MDX — headings, code fences (syntax highlighted),
   tables, blockquotes all work. See the template for examples.
4. Preview locally with `pnpm dev`, then commit and push.

Bad frontmatter fails `pnpm build` with a message naming the file and the
problem — fix and rebuild.

## Publish a video

Append an entry to `content/videos.ts`:

```ts
{
  title: "How consistent hashing works",
  youtubeId: "abc123XYZ",   // from youtube.com/watch?v=abc123XYZ
  date: "2026-08-01",
  description: "A whiteboard walkthrough of consistent hashing.",
},
```

The `/videos` grid, thumbnail, and link render automatically.

## Update profile / experience / skills

Everything lives in `content/profile.ts` — hero copy, the readout stats,
experience entries, skills, education, social links. Edit and push.

## Replace the resume

Overwrite `public/resume.pdf` with the new file (keep the same name).
