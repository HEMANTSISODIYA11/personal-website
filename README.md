# hemantsinghsisodiya.com

Personal portfolio of **Hemant Singh Sisodiya** — software engineer.
Live at [hemantsinghsisodiya.com](https://hemantsinghsisodiya.com).

Built with Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · MDX.
Fully statically generated; deployed on Vercel.

## Quick start

```bash
pnpm install
pnpm dev              # http://localhost:3000
```

```bash
pnpm exec vitest run  # unit tests (content layer)
pnpm build            # production build — every route must be static
```

## Writing content

All content lives in [`content/`](content/) — no component code involved:

- **Blog post** → copy [`content/blog/example-post.mdx`](content/blog/example-post.mdx), set `draft: false`. Filename = URL slug.
- **Video** → append an entry to [`content/videos.ts`](content/videos.ts).
- **Bio / experience / skills / socials** → edit [`content/profile.ts`](content/profile.ts).

Details: [docs/adding-content.md](docs/adding-content.md).

## Project map

| Path | Purpose |
| --- | --- |
| `content/` | All site content (posts, videos, profile) |
| `src/lib/` | Content-access layer — the only code that knows where content lives |
| `src/components/ui/` | Design-system primitives |
| `src/components/sections/` | Page sections (hero, timeline, lists…) |
| `src/app/` | Routes, SEO (sitemap/robots/RSS), theming |
| `docs/` | Design spec, content guide, deployment guide |

Design rationale and architecture decisions:
[docs/specs/2026-07-24-portfolio-design.md](docs/specs/2026-07-24-portfolio-design.md).
Deployment pipeline and DNS: [docs/deployment.md](docs/deployment.md).

---

Live at [hemantsinghsisodiya.com](https://hemantsinghsisodiya.com) since July 2026.
