# Deployment

## Pipeline

```
git push origin main
      │
      ▼
GitHub  HEMANTSISODIYA11/personal-website   (personal account — never the work account)
      │  (Vercel Git integration)
      ▼
Vercel  project: personal-website           (account: nerdyhemant0070-9991's projects)
      │  pnpm build → fully static output
      ▼
https://hemantsinghsisodiya.com             (domain registered at GoDaddy)
```

Every push to `main` deploys production. Pull requests get preview URLs
automatically.

## DNS (GoDaddy → Vercel)

Configured once in the GoDaddy DNS panel:

| Type  | Name | Value                  |
| ----- | ---- | ---------------------- |
| A     | @    | 76.76.21.21            |
| CNAME | www  | cname.vercel-dns.com   |

Vercel provisions and renews the TLS certificate automatically. If the domain
ever shows "Invalid Configuration" in Vercel → Project → Settings → Domains,
re-check these records.

## Manual deploy (rarely needed)

```bash
vercel --prod        # from the repo root, after `vercel login`
```

## Checks before pushing

```bash
pnpm exec vitest run     # content-layer tests
pnpm build               # must succeed; all routes ○/● static
```
