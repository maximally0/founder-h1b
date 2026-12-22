const steps=[
['Do you currently hold H-1B status?', 'If you’re unsure how your employer filed, choose the last option.', [
 ['Yes, through the cap','I was counted against the H-1B cap.','Which records confirm my cap history and remaining time?'],
 ['Yes, through a cap exemption','For example, through a qualifying university role.','Would the proposed job depend on my current position continuing?'],
 ['Another status or unsure','I need help identifying the right starting point.','What options fit my current status and employment history?']]],
['Where are you now?', 'Location and upcoming travel can affect which questions to ask.',[
 ['In the U.S.','I’m currently in the United States.','How do my current admission and travel plans affect the filing?'],
 ['Outside the U.S.','I’m abroad or planning a return.','What visa, entry or consular steps should I plan for?']]],
['Is your new company registered yet?', 'Choose the closest description, including if you are still exploring.',[
 ['Already registered','The entity has been formed.','What company and voting records should I bring for review?'],
 ['Not registered yet','I’m exploring the options.','Which formation and ownership questions should I settle first?']]],
['What are you thinking of building?', 'This helps you prepare questions about your proposed role.',[
 ['Software or a product','An app, platform or physical product.','Which product activities should I discuss before taking them on?'],
 ['A service business','Consulting, an agency or a practice.','Who would control deliverables and where would services be performed?'],
 ['Another business','A store, publication or something else.','How should I separate proposed job duties from ownership decisions?']]],
['When do you hope to start?', 'Choose a planning horizon. A target date does not authorize work.',[
 ['As soon as possible','A decision or deadline is approaching.','What needs to happen before I can begin work and how will I know?'],
 ['In the next three months','I’m comparing timing and costs.','How should I sequence the filing, wage review and payroll setup?'],
 ['Later or undecided','I’m still learning.','Which changes should prompt me to revisit this plan?']]]]
let index=0
const answers=[],el=document.querySelector('.pane-in')
function render(focus=true){
 const step=steps[index]
 document.querySelectorAll('.pstep').forEach((item,i)=>{
 item.className='pstep '+(index===i?'now':answers[i]!=null?'done':'')
 item.querySelector('.pdot').textContent=i===index||answers[i]==null?i+1:'✓'
 item.querySelector('.pstate').textContent=i===index?'Now':answers[i]!=null?'Done':''
 })
 const chips=answers.map((v,k)=>k===index?'':'<span class="achip">'+steps[k][2][v][0]+' <button type="button" data-edit="'+k+'">Change</button></span>').join('')
 el.innerHTML='<div class="segments" aria-hidden="true">'+steps.map((_,i)=>'<span class="'+(index===i?'cur':answers[i]!=null?'on':'')+'"></span>').join('')+'</div>'+(chips?'<div class="answers"><div class="alab">Your answers</div><div class="achips">'+chips+'</div></div>':'')+(step?
 `<h2 tabindex="-1" class="q">${step[0]}</h2><p class="helper">${step[1]}</p><div class="options">${step[2].map(([title,sub],i)=>`<button type="button" class="opt ${answers[index]===i?'on':''}" aria-pressed="${answers[index]===i}" data-choice="${i}"><span class="radio"></span><span><span class="lab">${title}</span><span class="sub">${sub}</span></span><span class="tick">✓</span></button>`).join('')}</div>
 <div class="actions">${index?'<button class="back">Back</button>':''}<button class="btn btn-primary" id="next" ${answers[index]==null?'disabled':''}>${index===4?'See my questions':'Continue'} →</button><span class="stepcount">Step ${index+1} of 5</span></div>`:
 `<h2 tabindex="-1" class="q">Your questions for counsel</h2><p class="helper">Here’s what to ask an independent attorney. This list is for preparation and does not determine eligibility.</p><ol style="padding-left:20px;list-style:decimal">${answers.map((v,i)=>'<li style="margin:15px 0">'+steps[i][2][v][2]+'</li>').join('')}</ol><div class="actions"><a class="btn btn-primary" href="https://compassvisas.com/get-started/">Request a consultation ↗</a><button id="reset">Start over</button></div>`)+
 '<p class="privacy">Your answers stay in this tab. Nothing is submitted or shared when you open Compass.</p>'
 if(focus)el.querySelector('h2').focus({preventScroll:true})
 if(focus&&innerWidth<961)el.scrollIntoView({block:'start'})
 el.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{index=+b.dataset.edit;render()})
 el.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
 answers[index]=+b.dataset.choice
 el.querySelectorAll('[data-choice]').forEach(other=>{other.classList.toggle('on',other===b);other.setAttribute('aria-pressed',String(other===b))})
 el.querySelector('#next').disabled=false})
 if(step)el.querySelector('#next').onclick=()=>{index++;render()}
 else el.querySelector('#reset').onclick=()=>{index=0;answers.length=0;render()}
 if(index&&step)el.querySelector('.back').onclick=()=>{index--;render()}
}
render(false)
