# Founder H-1B

Local review build based on maximally0/founder-h1b at d618ad0. The original exports in `src/` and the root HTML remain intact. The preview server uses the generated `dist/` folder, including its own copy of the assets.

## Preview

Run these commands in the project directory with a current Node.js 22 or newer installation. The build has no npm dependencies.

```sh
node tools/build.mjs
node tools/check.mjs
node tools/serve.mjs
```

Use [Learn](http://localhost:4381/learn/) or [the homepage](http://localhost:4381/). The server binds to 127.0.0.1 and sets a noindex HTTP header. Rebuild after editing content. The server picks up generated files on reload. Set PORT before starting to change the port. The server is for local review only.

## What to review

| Area | Preview |
| --- | --- |
| Main reading experience | [Library and reading list](http://localhost:4381/learn/) |
| Business examples | [SaaS](http://localhost:4381/learn/businesses/saas/), [restaurant](http://localhost:4381/learn/businesses/restaurant/), [all industries](http://localhost:4381/learn/businesses/) |
| Cross-linked article families | [Professions](http://localhost:4381/learn/professions/), [situations](http://localhost:4381/learn/situations/), [comparisons](http://localhost:4381/learn/comparisons/) |
| Reference | [Questions](http://localhost:4381/answers/), [glossary](http://localhost:4381/glossary/), [resources](http://localhost:4381/resources/), [editorial policy](http://localhost:4381/about/) |
| Programs | [Webinars](http://localhost:4381/webinars/), [community](http://localhost:4381/community/), [newsletter](http://localhost:4381/newsletter/) |
| Planning | [Private questionnaire](http://localhost:4381/eligibility.html), [payroll and runway](http://localhost:4381/tools/runway/), [preparation checklist](http://localhost:4381/tools/checklist/) |
| Brand | [After Hours](http://localhost:4381/film/) |

## How the site works

- `tools/build.mjs` reads the canvas exports, wires internal links and metadata and copies local assets. On desktop the Learn link opens the library and reveals its links on hover or keyboard focus. On mobile the menu contains the same destinations. The original headline, layout, WebGL animation, trust section, marketing copy and prices remain in the source.
- `tools/library.mjs` renders crawlable HTML with canonical URLs, social metadata, article references, topic indexes, breadcrumb data, the question library, glossary and reading links. It emits `sitemap.xml`, `robots.txt`, `feed.xml` and an experimental `llms.txt` article directory. Discovery depends on actual publication, crawlers and other factors.
- Edit `content/guides.json`, `business.json`, `professions.json`, `comparisons.json` and `glossary.json` to update the collections. Situations live in `tools/situations.mjs`. Use globally unique slugs. Add a business-specific operating question and related slugs to `tools/pathways.mjs` for every new model. Reuse existing questions by linking to their articles. Give each new guide its own fact pattern, analysis and sources. The reading-list picker combines existing URLs in the browser.
- `tools/sections.mjs` contains the static supporting pages. `assets/intake.js` and `assets/library.js` handle the private tools, article navigation and local search. The consultation button opens the external Compass page. Questionnaire answers are never appended to that URL.
- `tools/check.mjs` checks the generated files, internal links, fragments, local resources, page metadata, JSON-LD syntax, sitemap and RSS. It does not check external source availability, legal accuracy or browser rendering.
- The local film uses the MP4 and JPEG under `assets/`. Keep page controls, the transcript and support for byte-range requests if hosting elsewhere.

## Before any publication

1. Obtain the approved session title, date with time zone and registration URL. The homepage links to the webinar hub without showing an unconfirmed date. Set `sessionTitle`, `sessionDate` and `registration` in `content/settings.json`. Add public recordings only with permission as objects with date, title and HTTPS url in `replays`.
2. Populate `community` and `newsletter` with the approved invite and Compass signup URLs. Check all external destinations and privacy notices. No signup or email backend is included.
3. Have independent counsel review the educational drafts, original homepage and pricing text, eligibility flow and visual claims. Prioritize portability and work-start dates, beneficiary-owners, permitted duties, the hours and wage examples, fee tables, premium processing wording, corporate structure and tax language. Verify the testimonials, logo rights, case figures, experience and approval-rate denominator with the business. The original social card also contains a price and timeline. Change the editorial status only after review.
4. Validate the production origin, existing live URL mappings, analytics consent and redirects before replacing any current site. Keep preview and alternative domains out of search. For a future approved deployment use a fresh build of `dist/` with a static host that supports nested index documents. The root HTML files are the original snapshot. The preview server's noindex header belongs only on local builds.
5. After approval, validate live canonicals and schema, inspect representative URLs in Search Console and compare search and citation visibility over time. Local testing cannot measure live rankings.

No deployment is performed by the build or test commands.
