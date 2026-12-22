import {guideLinks,readingPath,topicSummary,collectionsCopy,models} from './pathways.mjs'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {extras,definitions} from './editorial.mjs'
import {sections} from './sections.mjs'
export const config=JSON.parse(readFileSync('content/settings.json','utf8'))
const base=config.origin
export const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const routes=new Set(),titleSet=new Set()
const write=(name,str)=>writeFileSync('dist/'+name,str)
const imgURL=key=>'/assets/'+key+'.webp'
export function metadata(path,title,desc,pic='learn',schema={},existing=false){
 const url=base+path,image=base+(existing?'/assets/og.png':path==='/film/'?'/assets/film-poster.jpg':imgURL(pic)),art=schema['@type']==='Article'
 const graph=[{'@type':'Organization','@id':base+'/#publisher',name:'FounderH1B',alternateName:'Founder H-1B',url:base+'/',parentOrganization:{'@type':'Organization',name:'Compass Visas',url:'https://compassvisas.com/'},logo:base+'/assets/favicon.svg'}, {'@type':'WebSite','@id':base+'/#site',name:'Founder H-1B',url:base+'/',publisher:{'@id':base+'/#publisher'}},{'@type':'WebPage',name:title,description:desc,url,image,isPartOf:{'@id':base+'/#site'},...schema}]
 const trail=[]
 if(path.startsWith('/learn/') && path!=='/learn/')trail.push(['/learn/','Learn'])
 for(const [slug,label] of [['businesses','Business guides'],['professions','Profession guides'],['comparisons','Comparisons'],['situations','Founder scenarios']]){
  const href='/learn/'+slug+'/'
  if(path.startsWith(href)&&path!==href)trail.push([href,label])
 }
 if(art&&path.startsWith('/learn/businesses/'))trail.push(['/learn/businesses/sector/'+slug(schema.articleSection)+'/',schema.articleSection])
 if(art&&trail.length===1)trail.push(['/learn/topics/'+slug(schema.articleSection)+'/',schema.articleSection])
 if(path.startsWith('/tools/')&&path!=='/tools/')trail.push(['/tools/','Free tools'])
 if(path!=='/')graph.push({'@type':'BreadcrumbList',itemListElement:[['/','Founder H-1B'],...trail,[path,title]].map(([p,n],i)=>({'@type':'ListItem',position:i+1,item:base+p,name:n}))})
 if(path!='/og.html'){
 if(routes.has(path)||titleSet.has(title))throw Error('Duplicate page '+path)
 routes.add(path);titleSet.add(title)}
 return `<link rel="canonical" href="${url}"><link rel="alternate" type="application/rss+xml" title="Founder H-1B Learn" href="/feed.xml">
 ${existing?'':`<title>${esc(title)} | Founder H-1B</title><meta name="description" content="${esc(desc)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="${art?'article':'website'}"><meta name="twitter:card" content="summary_large_image">`}
 <meta property="og:url" content="${url}"><meta property="og:site_name" content="Founder H-1B"><meta property="og:image" content="${image}"><meta name="twitter:image" content="${image}"><meta name="robots" content="${path==='/og.html'?'noindex':'max-image-preview:large'}">
 <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>`
}
const navbar=[['/learn/','Learn'],['/learn/businesses/','Business guides'],['/webinars/','Webinars'],['/community/','Community'],['/pricing.html','Pricing']]
const footer=[['Explore',...navbar],['Library',['/answers/','All questions'],['/glossary/','Glossary'],['/learn/professions/','By profession'],['/learn/comparisons/','Compare options'],['/resources/','Resources']],['More',['/tools/','Free tools'],['/newsletter/','Newsletter'],['/film/','Brand film'],['/about/','About & editorial policy'],['https://compassvisas.com/privacy/','Compass privacy policy']]]
const logo='<a href="/" class="brand" aria-label="Founder H-1B home"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M12 1 L14.7 8.28 L22.46 8.6 L16.37 13.42 L18.47 20.9 L12 16.6 L5.53 20.9 L7.63 13.42 L1.54 8.6 L9.3 8.28 Z" fill="#E4745C"/></svg><span>Founder<em>H-1B</em></span></a>'
export const link=(u,t)=>`<a class="arrow" href="${esc(u)}">${esc(t)} <span aria-hidden="true">↗</span></a>`
export const button=(u,t)=>`<a class="btn" href="${esc(u)}">${esc(t)} <span>→</span></a>`
export const art=(name,alt='',priority=false)=>`<img class="art" width="1536" height="1024" src="${imgURL(name)}" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`
export const band=(body,cls='')=>`<section class="band ${cls}"><div class="wrap">${body}</div></section>`
export const headline=(s,other='')=>`<div class="line"><h2>${esc(s)}</h2>${other}</div>`
export const hero=(tag,t,d,pic,extra='')=>band(`<div class="split"><div><small>${esc(tag)}</small><h1>${esc(t)}</h1><p class="deck">${esc(d)}</p>${extra}</div>${art(pic,'',true)}</div>`,'hero')
export const search=(label='Search the library')=>`<label class="search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg><input aria-label="${label}" id="search" type="search" placeholder="${label}"><kbd>/</kbd></label>`
export function page(path,title,desc,body,pic='learn',schema={}){
 const folder='dist'+path
 mkdirSync(folder,{recursive:true})
 const navigation=navbar.map(([u,n])=>`<a href="${u}"${path===u?' aria-current="page"':''}>${n}</a>`).join('')
 write(path.slice(1)+'index.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/assets/library.css"><link rel="preload" href="/assets/vendor/font-3.woff2" as="font" type="font/woff2" crossorigin>
${metadata(path,title,desc,pic,schema)}<script defer src="/assets/library.js"></script></head><body>
<a class="skip" href="#main">Skip to content</a><header><div class="wrap bar">${logo}<nav id="menu">${navigation}<a class="mobile" href="/answers/">All questions</a><a class="mobile" href="/tools/">Tools</a></nav><a class="btn" href="/eligibility.html">Check eligibility</a><button class="mobile" id="toggle" aria-controls="menu" aria-expanded="false" aria-label="Navigation menu">☰</button></div><div id="progress"></div></header>
<main id="main">${body}</main>
<footer class="wrap"><div class="foot"><div>${logo}<p>For people exploring a business alongside their H-1B job.</p>${link('/feed.xml','Follow via RSS')}</div>${footer.map(([t,...links])=>'<div><b>'+t+'</b>'+links.map(([u,n])=>'<a href="'+u+'">'+n+'</a>').join('')+'</div>').join('')}</div>
<p class="legal">FounderH1B is an educational initiative from Compass Visas. Compass coordinates services with independent immigration attorneys. General information only. Discuss your facts with qualified counsel before acting.</p></footer></body></html>`)
}
const collections={guides:['Learn',''],business:['Business guides','businesses/'],profession:['Profession guides','professions/'],compare:['Comparisons','comparisons/'],scenario:['Founder scenarios','situations/']}
const cover=a=>a.kind==='business'?({Software:'roles','Client services':'community',Media:'webinars',Education:'learn',Healthcare:'time'}[a.category]||'business'):a.kind==='profession'?'roles':a.kind==='compare'?'pathways-rails':({Employment:'roles',Money:'money',Filing:'time',Changes:'time',Ownership:'community'}[a.category]||'learn')
function read(name){
 let file='content/'+name+'.json'
 return JSON.parse(readFileSync(file,'utf8'))
}
const group=(items,key)=>[...new Set(items.map(x=>x[key]))]
const resultCount='<p id="results" aria-live="polite"></p>'
const filters=groups=>`<div class="filters">${['All',...groups].map((t,i)=>`<button data-filter="${esc(t)}" aria-pressed="${i===0}">${esc(t)}</button>`).join('')}</div>`
const row=a=>`<a class="entry" data-item data-keywords="${esc([a.summary,a.slug,...a.sections.map(x=>x.title),...a.questions.map(q=>q.q)].join(' '))}" data-family="${collections[a.kind][0]}" data-category="${esc(a.category)}" href="${a.url}"><small>${esc(a.category)}</small><h3>${esc(a.title)}</h3><span>${a.minutes} min &nbsp; ↗</span></a>`
const listing=items=>'<div class="listing">'+items.map(row).join('')+'</div>'
const feature=a=>`<a class="feature" href="${a.url}">${art(a.image)}<div><small>${esc(a.category)} · ${a.minutes} min</small><h3>${esc(a.title)}</h3></div></a>`
const intro=(tag,t,d)=>`<small>${tag}</small><h1>${t}</h1><p class="deck">${d}</p>`
const crumbs=(label,url)=>`<div class="crumb"><a href="/learn/">Learn</a> <span>/</span> <a href="${url}">${esc(label)}</a></div>`
function article(a,all){
 const [label,section]=collections[a.kind],related=guideLinks(a,all)
 const toc=[...a.sections.map(x=>x.title),'Questions','Sources']
 const context=related
 const next=context.find(b=>b.kind==='guides'||b.kind==='scenario')||context[0]
 const prompt=a.kind==='business'?`<div class="decision"><small>For your operating plan</small><h3>${esc(models[a.slug][1])}</h3>${link(next.url,next.title)}</div>`:''
 const sections=a.sections.map(({title,text},i)=>`<section id="s${i}"><h2>${esc(title)}</h2>${text.split(/\n+/).map(p=>'<p>'+esc(p)+'</p>').join('')}</section>`).join('')
 const faqs=a.questions.map(({q,a:answer},i)=>`<details id="question-${i+1}"><summary>${esc(q)}</summary><p>${esc(answer)}</p></details>`).join('')
 const sourceLinks=a.sources.map(s=>'<li>'+link(s.url,s.name)+'</li>').join('')
 const sub=a.kind==='business'?'/learn/businesses/sector/'+slug(a.category)+'/':a.kind==='guides'?'/learn/topics/'+slug(a.category)+'/':'/learn/'+section
 const head=`<div class="wrap"><div class="articleTitle">${crumbs(['guides','business'].includes(a.kind)?a.category:label,sub)}<h1>${esc(a.title)}</h1><p class="deck">${esc(a.summary)}</p><div class="byline"><span><a href="/about/">Founder H-1B editorial team</a> &nbsp; · &nbsp; ${a.minutes} min read</span> <button id="share">Copy link ↗</button></div></div></div>`
 const body=`<div class="wrap reading"><aside><small>On this page</small>${toc.map((t,i)=>'<a href="#s'+i+'">'+esc(t)+'</a>').join('')}</aside><article>${art(a.image,'',true)}${sections}${prompt}<section id="s${toc.length-2}"><h2>Questions</h2>${faqs}</section><section id="s${toc.length-1}"><h2>Sources</h2><ul>${sourceLinks}</ul><p class="note">Examples are illustrative. Your circumstances can change the answer. Confirm individual questions with an independent attorney.</p></section>
 <div class="end">${link('/eligibility.html','Prepare for a consultation')}${link('/webinars/','Explore webinars')}</div></article></div>`
 page(a.url,a.title,a.summary,head+body+band(headline('Keep reading',link('/learn/','All guides'))+listing(related),'tint'),a.image,{'@type':'Article',headline:a.title,articleSection:a.category,inLanguage:'en-US',publisher:{'@id':base+'/#publisher'},author:{'@id':base+'/#publisher'},citation:a.sources.map(s=>s.url),mainEntityOfPage:base+a.url})
}
export function buildLibrary(){
 const all=[]
 for(const [kind,items] of Object.entries({guides:read('guides'),business:read('business'),...extras})){
 for(const a of items){
 if(!/^[a-z0-9-]+$/.test(a.slug)||!a.sources.length||!a.sections.length||!a.questions.length||a.sources.some(x=>!x.url.startsWith('https://')))throw Error(a.slug)
 a.kind=kind;a.image=cover(a);a.url='/learn/'+collections[kind][1]+a.slug+'/';a.minutes=Math.max(1,Math.ceil(JSON.stringify(a).split(/\s+/).length/210));all.push(a)
 }}
 const seen=new Set()
 for(const a of all){
 if(seen.has(a.slug))throw Error('Ambiguous article slug '+a.slug)
 seen.add(a.slug)
 }
 for(const a of all)if(a.related&&!seen.has(a.related))throw Error('Broken related guide '+a.related)
 for(const a of all.filter(a=>a.kind==='business')){
 if(!models[a.slug]||models[a.slug].slice(2).some(t=>!seen.has(t)))throw Error('Missing business references for '+a.slug)
 }
 const core=all.filter(x=>x.kind==='guides')
 const businesses=all.filter(a=>a.kind==='business')
 const sectors=group(businesses,'category')
 const categoryPath=t=>'/learn/businesses/sector/'+slug(t)+'/'
 const categoryLinks='<div class="shelf">'+sectors.map(c=>link(categoryPath(c),c)).join('')+'</div>'
 const structuredList=items=>({'@type':'CollectionPage',mainEntity:{'@type':'ItemList',numberOfItems:items.length,itemListElement:items.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.title,url:base+a.url}))}})
 for(const c of sectors){
 const subset=businesses.filter(a=>a.category===c)
 const [t,d]=collectionsCopy[c]||[c,'A close look at the daily work behind a '+c.toLowerCase()+' business.']
 const matrix=subset.map(a=>'<a href="'+a.url+'" class="entry"><small>'+esc(models[a.slug][0])+'</small><h3>'+esc(models[a.slug][1])+'</h3><span>Read guide ↗</span></a>').join('')
 page(categoryPath(c),t+' on an H-1B',d,band(crumbs('Business guides','/learn/businesses/')+intro('Field guide',esc(t),esc(d))+matrix)+band(headline('Other industries')+categoryLinks,'tint'),'business',structuredList(subset))
 }
 const groups={
 business:['Business guides','What are you building?','A consulting contract, a software subscription and a neighborhood shop create different responsibilities. Explore the decisions behind each business.','business'],
 profession:['Profession guides','From your day job to your own company.','Compare the skills you use today with the actual work a new business would need.','roles'],
 compare:['Side by side','Compare your options.','See where similar terms lead to different decisions for an H-1B founder.','pathways-rails'],
 scenario:['Founder scenarios','What happens next?','A first customer, a cofounder offer or a move across state lines. Explore the questions behind a change of plans.','time']}
 for(const [k,[t,h,d,pic]] of Object.entries(groups)){
 const items=all.filter(a=>a.kind===k)
 page('/learn/'+collections[k][1],t+' for H-1B founders',d,hero(t,h,d,pic)+band(headline('Browse '+t.toLowerCase(),search())+filters(group(items,'category'))+resultCount+listing(items))+(k==='business'?band(headline('Browse by industry')+categoryLinks,'tint'):''),pic,structuredList(items))
 }
 const cats=group(core,'category')
 for(const t of cats){
 const subset=core.filter(a=>a.category===t)
 page('/learn/topics/'+slug(t)+'/',t+' for H-1B founders',topicSummary(t),band(crumbs('Topic collections','/learn/#topics')+intro('Collection',t,topicSummary(t))+listing(subset)+link('/learn/','Back to Learn')),subset[0].image,structuredList(subset))
 }
 const paths=Object.entries(groups).map(([k,[t,h,d,pic]])=>`<a class="feature" href="/learn/${collections[k][1]}">${art(pic)}<div><small>${all.filter(a=>a.kind===k).length} articles</small><h3>${t} ↗</h3></div></a>`).join('')
 const first=core[0]
 const lead=`<div class="wrap mast"><div class="line"><h1>Learn<span>.</span></h1>${search('Search all guides')}</div><div class="shelf">${[['/learn/#all','All articles'],['/learn/businesses/','Businesses'],['/learn/professions/','Professions'],['/learn/comparisons/','Comparisons'],['/learn/situations/','Scenarios'],['/answers/','Questions'],['/glossary/','Glossary']].map(([u,t])=>'<a href="'+u+'">'+t+'</a>').join('')}</div></div>
 <div class="wrap lead" data-hide><a class="book" href="${first.url}">${art('learn','Open glass book with a silver bookmark',true)}</a><div><small>Start here &nbsp; / &nbsp; The founder guide</small><h2><a href="${first.url}">Starting a company on an H-1B</a></h2><p>There’s a difference between owning a business and working for it. Start with the decisions that matter before you set up your company.</p>${button(first.url,'Read the guide')}</div></div>`
 const topics=`<div id="topics" data-hide>${band(headline('Choose a starting point')+'<div class="four">'+paths+'</div>','tint')}${band(headline('Essential reading',link('/tools/','Free tools'))+'<div class="featured">'+[core[1],core[4],core[6]].map(feature).join('')+'</div>')}</div>`
 page('/learn/','Starting a business on an H-1B · Learn','Independent reading paths through H-1B ownership, concurrent employment, payroll and founder decisions.',lead+topics+band(readingPath(all),"finderBand")+band('<div id="all">'+headline('All articles')+filters([...cats,...Object.values(collections).slice(1).map(x=>x[0])])+resultCount+listing(all)+'</div>')+band(headline('Browse by topic')+'<div class="shelf">'+cats.map(c=>link('/learn/topics/'+slug(c)+'/',c)).join('')+'</div>','tint'),'learn',structuredList(all))
 for(const a of all)article(a,all)
 const qa=all.flatMap(a=>a.questions.map(({q,a:answer},i)=>`<details id="${a.slug}-${i+1}" data-item data-category="${collections[a.kind][0]}"><summary>${esc(q)}</summary><p>${esc(answer)}</p>${link(a.url+'#question-'+(i+1),a.title)}</details>`))
 page('/answers/','H-1B founder questions and answers','Search questions about ownership, company setup, costs and taking on a second role.',band('<div class="narrow">'+intro('Founder H-1B Answers','What’s on your mind?',qa.length+' questions, with a complete guide behind each answer.')+search('Search questions and answers')+filters(Object.values(collections).map(x=>x[0]))+resultCount+qa.join('')+'</div>'),'learn',{'@type':'FAQPage',mainEntity:all.flatMap(a=>a.questions.map(({q,a})=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}})))})
 page('/glossary/','H-1B and startup glossary','Common immigration and company terms in plain English.',band('<div class="narrow">'+intro('Reference','The founder glossary.','Look up an acronym or follow a term into a practical guide.')+search('Search terms')+resultCount+definitions.map(([t,d,u])=>`<details data-item id="${slug(t)}"><summary>${esc(t)}</summary><p>${esc(d)}</p>${link('/learn/'+u+'/','Related guide')}</details>`).join('')+'</div>'),'learn',{'@type':'CollectionPage',mainEntity:{'@type':'DefinedTermSet',hasDefinedTerm:definitions.map(([t,d])=>({'@type':'DefinedTerm',name:t,description:d,url:base+'/glossary/#'+slug(t)}))}})
 sections()
 write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...routes].map(p=>'<url><loc>'+base+p+'</loc></url>').join('\n')+'</urlset>')
 write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
 write('feed.xml','<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Founder H-1B Learn</title><link>'+base+'/learn/</link><description>Guides for founders on an H-1B</description>'+all.map(a=>'<item><title>'+esc(a.title)+'</title><link>'+base+a.url+'</link><guid>'+base+a.url+'</guid><description>'+esc(a.summary)+'</description></item>').join('')+'</channel></rss>')
 write('llms.txt','# Founder H-1B\n\n> Educational resources about starting a company while employed on an H-1B. General information only.\n\n'+Object.keys(collections).map(k=>'## '+collections[k][0]+'\n'+all.filter(a=>a.kind===k).map(a=>'- ['+a.title+']('+base+a.url+')').join('\n')).join('\n\n'))
 console.log(routes.size,'pages,',all.length,'articles,',qa.length,'questions')
}
