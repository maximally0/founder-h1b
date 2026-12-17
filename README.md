# Founder H-1B

Marketing site for a concurrent H-1B that a founder's own company files for them.
Core proposition: **Keep your job. Build your company.**

Three pages, no build framework and no runtime dependencies: the HTML, CSS,
Three.js and GSAP ship as authored, so the design is not reinterpreted by a
bundler.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Landing: hero with an interactive WebGL star, trust band, how it works, the part-time wage, before/after filing, pathways, track record, what the price covers, all 13 questions, closing CTA |
| `eligibility.html` | Five-step qualification flow, captured mid-flow at step 3 of 5 |
| `pricing.html` | Itemised government fees, everything included, and what is not in the price |
| `og.html` | 1200×630 social card, authored as HTML so it can be re-exported |

## Develop

```bash
npm run dev      # builds the pages, then serves http://localhost:4173
```

## Build

```bash
npm run build    # node tools/build.mjs
```

`tools/build.mjs` reads the canvas exports in `src/`, injects page metadata
(title, description, favicon, Open Graph), rewrites canvas asset paths to
`assets/` and points cross-page links at real files. Edit `src/*.html` or the
config in `build.mjs`, never the generated pages at the repo root.

## Deploy

Output is plain static files. Point GitHub Pages at the repo root, or Netlify /
Vercel at the repository with build command `npm run build` and publish
directory `.`.

## Assets

- `assets/favicon.svg` — the star mark on a cream tile, 64 unit viewBox
- `assets/trusted/*.svg` — client logos, reused from the parent firm's published set

## Before this goes live

1. **Webinar** — the hero pill carries placeholder copy (`Thu 15 Jan, 6pm ET`,
   `Filing a concurrent H-1B`) and links to `#webinar`. Replace with the real
   session and a registration URL.
2. **Join our community** — points at `#community`. Wire it to the real Slack,
   Circle or Discord invite.
3. **Share image** — export `og.html` at 1200×630 to `assets/og.png`, then
   uncomment the `og:image` tag in `tools/build.mjs` and rebuild.
4. **Pricing page** — the $11,350 figure lives here and in the FAQ only; the
   landing deliberately leads with time and hours instead.
5. **Legal** — the disclaimers, the 99% approval rate, the eight-year claim and
   the fee schedule at November 2026 are all reproduced from the parent firm's
   published record. Have counsel confirm them, and confirm whether the parent
   firm must be named in the footer, before launch.
