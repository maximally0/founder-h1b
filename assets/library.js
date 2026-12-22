const $=s=>document.querySelector(s),list=s=>Array.from(document.querySelectorAll(s))
const toggle=$('#toggle'),menu=$('#menu')
function show(on){menu.classList.toggle('open',on);toggle.setAttribute('aria-expanded',String(on));toggle.textContent=on?'×':'☰'}
toggle.onclick=()=>show(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#toggle'))show(false)})
const search=$('#search')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(menu.classList.contains('open')){show(false);toggle.focus()}}
 if(search&&e.key==='/'&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!=='INPUT'){e.preventDefault();search.focus()}
})
if(search){
 const norm=s=>s.toLowerCase().replaceAll(/[’']/g,'').replaceAll(/[^a-z0-9]+/g,'')
 const items=list('[data-item]').map(el=>[el,norm(el.textContent+' '+(el.dataset.keywords||''))])
 const noise=new Set('i can my do does a an in us on and or the if to is as start starting own me what how with may for from of are you about it want would'.split(' '))
 const tokensFor=q=>{
 const words=q.toLowerCase().replace(/h[ -]?1[ -]?b/g,'h1b').replace(/two jobs|second job|side job/g,'concurrent').replace(/self[ -]?sponsor(?:ship)?/g,'selfsponsor').replace(/limited liability company/g,'llc').trim().split(/\s+/).map(norm).filter(Boolean)
 const tokens=words.filter(t=>!noise.has(t))
 const main=tokens.filter(t=>!['business','company','startup','h1b','entrepreneur','visa'].includes(t))
 return main.length?main:tokens.length?tokens:words
 }
 const buttons=list('[data-filter]')
 let filter='All'
 function update(){
 let count=0
 const tokens=tokensFor(search.value)
 for(const [el,s] of items){
 el.hidden=!(filter==='All'||el.dataset.category===filter||el.dataset.family===filter)||!tokens.every(t=>s.includes(t)||(t.length>4&&t.endsWith('s')&&s.includes(t.slice(0,-1))))
 if(!el.hidden)count++
 }
 list('[data-hide]').forEach(e=>e.hidden=!!search.value.trim())
 $('#results').textContent=count===items.length?'':count?count+' result'+(count===1?'':'s'):'No matches. Try a shorter search or choose another topic.'
 }
 function reset(f){filter=f;for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.filter===f));update()}
 for(const b of buttons)b.onclick=()=>reset(b.dataset.filter)
 search.oninput=()=>reset('All')
 const q=new URL(location).searchParams.get('q')
 if(q){search.value=q;update()}
}
function reveal(){const d=document.getElementById(location.hash.slice(1));if(d?.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}}
window.addEventListener('hashchange',reveal)
if(location.hash)reveal()
if($('article')){
 const index=document.createElement('button'),aside=$('aside')
 const openIndex=on=>{
 aside.classList.toggle('shown',on)
 index.setAttribute('aria-expanded',String(on))
 index.innerHTML='On this page <span>'+(on?'−':'+')+'</span>'
 }
 index.onclick=()=>openIndex(!aside.classList.contains('shown'))
 aside.prepend(index);openIndex(false)
 const progress=$('#progress'),share=$('#share'),links=list('aside a')
 const paint=()=>{
 let current=links[0]
 for(const a of links){if($(a.hash).getBoundingClientRect().top<=145)current=a;a.removeAttribute('aria-current')}
 current.setAttribute('aria-current','location')
 progress.style.width=Math.min(100,scrollY/Math.max(1,$('article').getBoundingClientRect().bottom+scrollY-innerHeight)*100)+'%'
 }
 paint();window.addEventListener('scroll',paint,{passive:true});window.addEventListener('resize',paint)
 share.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);share.textContent='Link copied';setTimeout(()=>share.textContent='Copy link ↗',2000)}catch{window.prompt('Copy this link',location.href)}}
}
const form=$('#calc')
if(form){
 const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2})
 const result=$('#estimate')
 const recalc=()=>{
 if(!form.checkValidity()){result.textContent='Enter a valid number in each field. Use 0 for costs that do not apply.';return}
 const [rate,hours,extra,fixed,cash,income]=list('#calc input').map(e=>e.valueAsNumber)
 const wage=rate*hours*52/12,cost=wage*(1+extra/100)+fixed,burn=cost-income
 result.innerHTML='<small>Monthly expenses</small><strong>'+money(cost)+'</strong><p>Gross wages of '+money(wage)+' per month ('+money(wage*12)+' per year), plus '+money(cost-wage)+' per month in other costs.</p><p>'+(burn<=0?'Projected receipts cover these monthly costs.':money(burn)+' monthly cash burn. At this pace, the cash lasts about '+(cash/burn).toFixed(1)+' months.')+'</p>'
 }
 form.addEventListener('input',recalc);form.addEventListener('reset',()=>setTimeout(recalc));form.onsubmit=e=>e.preventDefault();recalc()
}
const picker=$('#steps')
if(picker){
 const boxes=list('#steps input')
 const refresh=()=>{$('#stepCount').textContent=boxes.filter(b=>b.checked).length+' of '+boxes.length+' topics prepared'}
 picker.onchange=refresh;picker.onreset=()=>setTimeout(refresh);refresh()
}

const finder=$('#finder')
if(finder){
 finder.onsubmit=e=>{
 e.preventDefault()
 const role=$('#profession').selectedOptions[0],idea=$('#idea').selectedOptions[0]
 const picks=$('#picks')
 picks.replaceChildren()
 const targets=new Set([role.value,idea.value,idea.dataset.next||role.dataset.next||'/learn/start-company/'])
 for(const url of targets){
 const row=$('#all [data-item][href="'+url+'"]')
 if(row){
 const copy=row.cloneNode(true)
 copy.removeAttribute('data-item');copy.hidden=false
 picks.append(copy)
 }else if(url==='/learn/businesses/'){
 const a=document.createElement('a')
 a.href=url;a.className='entry';a.textContent='Explore business models ↗';picks.append(a)
 }
 }
 picks.scrollIntoView({block:'nearest'})
 }
}
