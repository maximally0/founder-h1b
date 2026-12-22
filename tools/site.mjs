const groups=[
 ['Founder H-1B',['/','Overview'],['/#how','How it works'],['/#economics','Timeline'],['/#pathways','Pathways'],['/pricing.html','Pricing'],['/pricing.html#fees','Government fees'],['/eligibility.html','Check eligibility']],
 ['Learn',['/learn/','All guides'],['/learn/#finder','Personal reading list'],['/learn/businesses/','By business'],['/learn/professions/','By profession'],['/learn/situations/','Founder scenarios'],['/learn/comparisons/','Compare options'],['/learn/#topics','Topic collections']],
 ['Tools & resources',['/tools/','Free tools'],['/tools/runway/','Payroll & runway'],['/tools/checklist/','Filing checklist'],['/answers/','Questions & answers'],['/glossary/','Glossary'],['/resources/','Official resources'],['/feed.xml','RSS feed']],
 ['Connect',['/webinars/','Webinars'],['/community/','Community'],['/newsletter/','Newsletter'],['/about/','About & editorial policy'],['https://compassvisas.com/get-started/','Contact Compass'],['https://compassvisas.com/privacy/','Privacy policy']]
]
const top=[['/#how','How it works'],['/learn/','Learn'],['/tools/','Tools'],['/webinars/','Webinars'],['/community/','Community'],['/pricing.html','Pricing']]
const logo='<a class="wordmark" href="/" aria-label="Founder H-1B home"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="#E4745C" d="M12 1 L14.7 8.28 L22.46 8.6 L16.37 13.42 L18.47 20.9 L12 16.6 L5.53 20.9 L7.63 13.42 L1.54 8.6 L9.3 8.28 Z"/></svg><span>Founder<em>H-1B</em></span></a>'
const anchor=([url,title])=>`<a href="${url}">${title}</a>`
export const sharedHead='<link rel="stylesheet" href="/assets/site.css"><script defer src="/assets/menu.js"></script>'
export function header(path){
 const active=path.startsWith('/learn/')||['/glossary/','/answers/'].includes(path)?'/learn/':path.startsWith('/tools/')?'/tools/':path
 return `<header class="siteHead" id="top"><div class="siteWidth siteBar">${logo}
 <button id="sections-toggle" type="button" aria-controls="sections" aria-expanded="false" aria-label="Site menu">☰</button>
 <nav id="sections" aria-label="Main navigation">${top.map(([url,t])=>`<a href="${url}"${url===active?' aria-current="'+(path===url?'page':'true')+'"':''}>${t}</a>`).join('')}<div class="moreMobile">${[groups[1][3],groups[2][4],groups[2][6],groups[3][3]].map(anchor).join('')}</div></nav>
 <a class="siteCTA" href="/eligibility.html">Check eligibility</a></div><div id="progress"></div></header>`
}
export function footer(path){
 const extra=path==='/'||path==='/pricing.html'?' Every case is reviewed by an independent immigration attorney before anything is filed. Attorney advertising. Prior results do not guarantee a similar outcome. USCIS fee amounts as of November 2026.':''
 return `<footer class="siteFoot"><div class="siteWidth"><div class="siteColumns"><div>${logo}<p>For people exploring a business alongside their H-1B job.</p></div>${groups.map(([title,...items])=>'<div><strong>'+title+'</strong>'+items.map(anchor).join('')+'</div>').join('')}</div>
 <div class="siteFine"><p>FounderH1B is an educational initiative from Compass Visas. Compass coordinates services with independent immigration attorneys. General information only. Consult qualified counsel about your circumstances.${extra}${path==='/'?' Approval rate and case counts reflect work-visa petitions filed to date.':''}</p><span>© 2026 Founder H-1B</span></div></div></footer>`
}
export const explore=`<section class="homeLearn"><div class="siteWidth"><div><small>Founder H-1B Learn</small><h2>What are you thinking of building?</h2><p>Start with your profession and the business you have in mind. Find the guides and questions that fit your plans.</p><a class="siteCTA" href="/learn/#finder">Find my guides →</a></div><div>${[['/learn/','Explore the library'],['/learn/businesses/','Browse business ideas'],['/learn/situations/','Explore founder scenarios'],['/tools/runway/','Estimate payroll and runway'],['/webinars/','Join a live session']].map(([url,t])=>'<a href="'+url+'">'+t+'<span>↗</span></a>').join('')}</div></div></section>`
