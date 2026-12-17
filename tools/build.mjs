import { readFileSync, writeFileSync } from 'node:fs';

// Canvas exports live in src/. This turns each into a deployable page with
// real metadata, local asset paths and working cross-page links.
const pages = [
  {
    src: 'src/landing.html',
    out: 'index.html',
    title: 'Founder H-1B — Keep your job. Build your company.',
    desc: 'A concurrent H-1B your own company files for you. Five hours a week at your own company, your current job untouched, filed in about three weeks.',
  },
  {
    src: 'src/eligibility.html',
    out: 'eligibility.html',
    title: 'Check your eligibility — Founder H-1B',
    desc: 'Five questions on your H-1B status, your location and the company you want to build. We reply with whether a founder H-1B fits.',
  },
  {
    src: 'src/pricing.html',
    out: 'pricing.html',
    title: 'What it costs — Founder H-1B',
    desc: 'Company formation, the petition and an independent attorney, with the five USCIS fees paid for you.',
  },
  {
    src: 'src/og.html',
    out: 'og.html',
    title: 'Founder H-1B — social card 1200x630',
    desc: 'Social sharing card. Export to assets/og.png at 1200x630.',
  },
];

const head = (p) => `<title>${p.title}</title>
  <meta name="description" content="${p.desc}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${p.title}">
  <meta property="og:description" content="${p.desc}">
  <meta name="twitter:card" content="summary_large_image">
  <!-- After exporting og.html to assets/og.png, uncomment:
  <meta property="og:image" content="https://founderh1b.com/assets/og.png"> -->`;

for (const p of pages) {
  let html = readFileSync(p.src, 'utf8');

  html = html.replace(
    /<meta name="kombai-design-canvas" content="true">/,
    head(p)
  );

  // Canvas asset proxy -> shipped assets
  html = html.replaceAll('/api/local/images/.kombai/canvas/assets/trusted/', 'assets/trusted/');
  html = html.replaceAll('../../.kombai/canvas/assets/trusted/', 'assets/trusted/');

  // Cross-page links
  html = html.replaceAll('href="#eligibility"', 'href="eligibility.html"');
  html = html.replaceAll('href="#pricing-detail"', 'href="#fees"');

  if (p.out === 'pricing.html') {
    html = html
      .replaceAll('href="#how"', 'href="index.html#how"')
      .replaceAll('href="#questions"', 'href="index.html#questions"')
      .replaceAll('href="#pricing"', 'href="pricing.html"')
      .replaceAll('href="#top"', 'href="index.html"');
  }

  if (p.out === 'eligibility.html') {
    html = html
      .replaceAll('href="#questions"', 'href="index.html#questions"')
      .replaceAll('href="#top"', 'href="index.html"');
  }

  if (p.out === 'index.html') {
    html = html.replaceAll('href="#pricing"', 'href="pricing.html"');
  }

  writeFileSync(p.out, html);
  console.log('built', p.out);
}
