const trigger=document.querySelector('#sections-toggle')
const nav=document.querySelector('#sections')
function setOpen(value){
 nav.classList.toggle('expanded',value)
 trigger.setAttribute('aria-expanded',String(value))
 trigger.textContent=value?'×':'☰'
}
trigger.onclick=()=>setOpen(!nav.classList.contains('expanded'))
document.addEventListener('click',event=>{if(!trigger.contains(event.target))setOpen(false)})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&nav.classList.contains('expanded')){setOpen(false);trigger.focus()}
})
document.addEventListener('focusin',event=>{if(!event.target.closest('.siteBar'))setOpen(false)})

const banner=document.querySelector('.hero .event')
if(banner){
 const hero=banner.closest('.hero')
 function align(){
  hero.style.setProperty('--event-end',banner.getBoundingClientRect().bottom-hero.getBoundingClientRect().top+'px')
 }
 align()
 new ResizeObserver(align).observe(banner)
 window.addEventListener('resize',align)
}
