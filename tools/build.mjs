import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs';
import { buildLibrary, metadata, config, esc } from './library.mjs';
mkdirSync('dist',{recursive:true});
cpSync('assets','dist/assets',{recursive:true});

// Canvas exports live in src/. This turns each into a deployable page with
// real metadata, local asset paths and working cross-page links.
const pages = [
  {
    src: 'src/landing.html',
    out: 'index.html',
    title: 'Founder H-1B — Keep your job. Build your company.',
    desc: 'Explore concurrent H-1B employment, ownership and the questions to ask before starting a business alongside your current job.',
  },
  {
    src: 'src/eligibility.html',
    out: 'eligibility.html',
    title: 'Check your eligibility — Founder H-1B',
    desc: 'Five questions on your H-1B status, your location and the company you want to build. Prepare questions for an immigration attorney.',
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
`;

for (const p of pages) {
  let html = readFileSync(p.src, 'utf8').replace('<html>', '<html lang="en">');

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
    if(config.registration && config.sessionDate) {
      html=html.replace('Thu 15 Jan, 6pm ET · with counsel',esc(config.sessionDate))
        .replace('Filing a concurrent H-1B</span>',esc(config.sessionTitle||'Filing a concurrent H-1B')+'</span>');
    }
  }

  // Preserve the canvas exports. Only the published routes, head and behavior are wired here.
  html=html.replace(/@import url\('https:\/\/fonts.googleapis.com[^']+'\);/, '@import url("/assets/vendor/fonts.css");')
    .replaceAll('https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css','/assets/vendor/phosphor.css')
    .replaceAll('https://cdn.jsdelivr.net/npm/gsap@3/dist/', '/assets/vendor/')
    .replaceAll('https://cdn.jsdelivr.net/npm/three@0.169.0/build/', '/assets/vendor/')
    .replaceAll('https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/', '/assets/vendor/')
    .replace('three/addons/environments/RoomEnvironment.js','/assets/vendor/RoomEnvironment.js')
    .replace('href="#webinar"', 'href="/webinars/"').replace('href="#community"','href="/community/"')
    .replace('href="#fees"','href="/pricing.html#fees"')
    .replace('data-name="government fees section"', 'id="fees" data-name="government fees section"')
    .replace('data-kid="12-1-1-3-2-3-1" href="#questions"', 'data-kid="12-1-1-3-2-3-1" href="/learn/employment-agreement/"')
    .replace('data-kid="12-1-1-3-2-4-1" href="#questions"', 'data-kid="12-1-1-3-2-4-1" href="/learn/payroll/"')
    .replace('data-kid="12-1-1-4-2-3-1" href="#questions"', 'data-kid="12-1-1-4-2-3-1" href="/learn/"');
  if(p.out==='index.html' || p.out==='pricing.html'){
    const learnLinks=[['/learn/','Learn'],['/learn/businesses/','Business guides'],['/learn/professions/','Profession guides'],['/learn/comparisons/','Comparisons'],['/learn/situations/','Founder scenarios'],['/answers/','All questions'],['/glossary/','Glossary'],['/tools/','Free tools'],['/webinars/','Webinars'],['/community/','Community'],['/newsletter/','Newsletter'],['/resources/','Resources'],['/film/','Brand film']]
    const [learn,...links]=learnLinks.map(([url,title])=>`<a href="${url}">${title}</a>`)
    html=html.replace('<nav aria-label="Sections"', '<nav id="sections" aria-label="Sections"')
      .replace('</nav>',`<div class="learn-access">${learn}<div class="learn-panel">${links.join('')}</div></div></nav>`)
      .replace('</header>','</header><script defer src="/assets/menu.js"></script>')
      .replace(/(<nav id="sections"[\s\S]*?<\/nav>\s*<a [^>]*>Check eligibility<\/a>)/,'$1<button type="button" aria-expanded="false" aria-controls="sections" aria-label="Site menu" id="sections-toggle">☰</button>')
      .replace('</head>','<link rel="stylesheet" href="/assets/access.css"></head>')
      .replace('href="/learn/">Questions</a>', 'href="/learn/">Founder H-1B Learn</a>')
      .replace('whether or not you hire us.</p>', 'whether or not you hire us.</p><a class="sec-link" href="/answers/">Browse all questions ↗</a>')
    if(!config.registration||!config.sessionDate){
      html=html.replace('Thu 15 Jan, 6pm ET · with counsel','Live sessions').replace('>Register <i','>Explore <i')
    }
  }
  if(p.out==='eligibility.html'){
    html=html.replace('href="index.html#questions">Questions</a>', 'href="/learn/">Learn</a>').replace(/<div class="pane-in"[\s\S]*?<\/section>/,'<div class="pane-in"></div></section><script defer src="/assets/intake.js"></script>')
      .replaceAll('We reply with whether a founder H-1B fits, and what happens next.', 'Prepare for an eligibility conversation with an independent attorney.')
      .replace('Most consultations happen within 48 hours.','Prepare your questions in about two minutes.')
      .replace('</head>','<link rel="stylesheet" href="/assets/access.css"></head>');
  }
  const path=p.out==='index.html'?'/':'/'+p.out;
  html=html.replace('</head>',metadata(path,p.title,p.desc,'learn',{},true)+'</head>');
  writeFileSync('dist/'+p.out, html);
  console.log('built', p.out);
}
buildLibrary()
