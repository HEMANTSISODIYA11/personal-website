# Design Spec — Personal Portfolio Website

**Date:** 2026-07-24
**Owner:** Hemant Singh Sisodiya
**Status:** Approved (site map + architecture approved in brainstorming session)

## Purpose

Professional-but-simple personal portfolio at **hemantsinghsisodiya.com**, hosted on Vercel.
Positions Hemant as a **Software Engineer** (backend/infra focus). Hosts blog posts and
YouTube videos over time; designed for future interactive features (meeting booking).

## Decisions Made

| Decision | Choice | Why |
|---|---|---|
| Design phase | HTML-in-code (no Figma) | Figma authoring not possible programmatically; the built site is the living design artifact |
| Blog workflow | MDX files in repo | Zero cost, version-controlled, developer-native |
| Visual direction | Minimal & editorial, light + dark toggle | "Professional but simple"; ages well |
| Stack | Next.js 16 (App Router, SSG) + TypeScript + Tailwind CSS v4 + MDX | Vercel-native, best extensibility for future interactivity |
| V1 scope | All pages ship; Blog & Videos launch with designed empty states | Site structure complete from day one, content added incrementally |
| Hosting | Vercel, personal account (nerdyhemant0070-9991s-projects) | User's existing account |
| GitHub | HEMANTSISODIYA11 (personal) — **never** the keychain work account | Personal project boundary |

## Site Map

```
/            Home     — hero (name, role, 2-line intro), highlights strip
                        (impact numbers from Keychain/Navi), latest posts
                        (empty state), CTA links
/about       About    — narrative bio, experience timeline (Keychain → Navi →
                        SuperPe → Samsung), skills by category, education,
                        resume download
/blog        Blog     — post list w/ tags + reading time; designed empty state
/blog/[slug]          — MDX render, syntax highlighting, per-post metadata
/videos      Videos   — video card grid from data file; designed empty state
/contact     Contact  — email, LinkedIn, GitHub; reserved slot for future
                        meeting booking (Cal.com embed)
```

Global: header nav + theme toggle, footer with socials, per-page SEO metadata,
sitemap, RSS feed for blog.

## Content Facts (source: CV + user)

- **Name:** Hemant Singh Sisodiya — **Role:** Software Engineer
- **Email (public contact):** contacthemant108@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/hemant-singh-sisodiya-a202a0207/
- **GitHub:** https://github.com/HEMANTSISODIYA11
- **YouTube:** none yet (Videos page ships with empty state)
- **Education:** B.E. Computer Science, BITS Pilani (2019–2023), 8.68/10
- **Experience:** Keychain (SWE, Aug 2025–present) · Navi Technologies (SWE,
  Jul 2023–Aug 2025) · SuperPe (intern, Jan–Jun 2023) · Samsung R&D (intern,
  May–Jul 2022). Full bullet details in `content/profile.ts` (sourced from CV).
- **Skills:** Java/Kotlin/Spring Boot, Go, Python, C++, Terraform; Kafka, Redis,
  Scylla, MySQL, Docker, Airflow; AWS (Lambda, SQS/SNS, EC2/ECS, RDS/Aurora,
  DynamoDB, DMS); observability (Grafana, Loki, Tempo, Prometheus).
- **Award:** Navi Spearhead — top performer, Oct '24 quarter.

## Architecture

**Principle: content is data, not code.** All site content lives in `content/`;
components render whatever the content layer provides. Adding a post/video never
touches component code.

```
content/
  blog/*.mdx          blog posts (frontmatter: title, date, summary, tags, draft)
  videos.ts           video entries (title, youtubeId, date, description)
  profile.ts          bio, experience, skills, education, socials, site metadata
src/
  app/                thin route files (compose lib + components)
  components/
    ui/               primitives (Container, Tag, ThemeToggle, EmptyState, …)
    sections/         page sections (Hero, ExperienceTimeline, PostList, …)
  lib/
    posts.ts          getAllPosts(), getPostBySlug() — the ONLY module that
                      knows posts are files; swap for CMS later without
                      touching pages
    videos.ts         getAllVideos()
docs/                 this spec, how-to guides
```

**Design tokens:** one CSS-variables theme block (light + dark) in
`globals.css`; components use semantic tokens (`bg-surface`, `text-muted`),
never raw colors. Theme toggle sets `data-theme` attribute, persisted in
localStorage, no flash-of-wrong-theme (inline script in `<head>`).

**Rendering:** everything statically generated at build time (`generateStaticParams`
for posts). No server runtime needed for v1.

**Error handling:** invalid/missing frontmatter fails the build with a clear
message (fail fast at build, never at visitor time). Draft posts (`draft: true`)
excluded from production builds.

**Testing:** unit tests (Vitest) for the content layer (frontmatter parsing,
draft filtering, sorting, slug resolution). Pages verified via `next build`
(type-checked, all routes must render).

## Extensibility Roadmap (designed-for, not built)

1. **Meeting booking** — Contact page has a reserved section; drop in Cal.com
   embed component later.
2. **Newsletter** — footer slot reserved.
3. **Projects page** — `content/projects.ts` follows the same pattern as videos.
4. **CMS migration** — replace `src/lib/posts.ts` internals only.

## Deployment

1. GitHub repo `HEMANTSISODIYA11/personal-website` (public) — pushed from the
   personal gh account (switch, push, switch back).
2. Vercel project on user's personal account, auto-deploy from `main`.
3. Custom domain `hemantsinghsisodiya.com` — DNS at GoDaddy: A record
   `76.76.21.21` + `www` CNAME `cname.vercel-dns.com` (user action or
   Vercel-guided).

## Out of Scope (v1)

Comments, analytics beyond Vercel's default, search, i18n, CMS, auth.
