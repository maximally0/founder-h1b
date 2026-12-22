// Editorial connections. Links are deliberate choices, independent of page order.
export const byRole={
'software-engineer':['Software engineer','saas','after-hours-code'],
'product-manager':['Product manager','marketplace','first-customer'],
'data-scientist':['Data scientist','ai-startup','employment-agreement'],
'hardware-engineer':['Hardware engineer','hardware','preorders'],
'ux-designer':['UX designer','design-studio','equity-only'],
'architect':['Architect','engineering-firm','customer-site'],
'civil-engineer':['Civil engineer','engineering-firm','remote-work'],
'mechanical-engineer':['Mechanical engineer','hardware','specialty-occupation'],
'medical-scientist':['Medical scientist','biotech','cap-exempt'],
'physician':['Physician','medical-practice','changing-hours'],
'registered-nurse':['Registered nurse','medical-practice','specialty-occupation'],
'pharmacist':['Pharmacist','pharmacy','acquisition'],
'cpa':['CPA','accounting','employment-agreement'],
'financial-analyst':['Financial analyst','fintech','funding'],
'market-researcher':['Market researcher','data-products','first-customer']
}
export const models={
'saas':['SaaS','Who responds if a customer’s sync fails during your day job?','after-hours-code','first-customer'],
'ai-startup':['AI startup','Who can access customer data to investigate a bad prediction?','employment-agreement','funding'],
'mobile-app':['Mobile app','Who will fix a broken build before an app store deadline?','after-hours-code','first-customer'],
'marketplace':['Marketplace','Who settles an urgent dispute between a buyer and a seller?','cofounder-abroad','cofounder'],
'developer-tools':['Developer tools','Who owes technical support to the first commercial sponsor?','open-source','first-customer'],
'hardware':['Hardware','Who will troubleshoot a failed manufacturing run?','preorders','funding'],
'data-products':['Data products','Who checks the rights to data being resold to a customer?','employment-agreement','first-invoice'],
'game-studio':['Game studio','Who will maintain the game once a publisher sets milestones?','equity-only','employment-agreement'],
'consulting':['Consulting','Will the client direct your work at its own office?','customer-site','specialty-occupation'],
'design-studio':['Design studio','How many rounds of revisions did you promise?','first-invoice','employment-agreement'],
'marketing-agency':['Marketing agency','Who will monitor a live campaign and change spending?','first-customer','changing-hours'],
'software-agency':['Software agency','Who signs off on the code and handles emergencies after delivery?','customer-site','first-invoice'],
'staffing':['Staffing firm','Which firm decides daily assignments and verifies hours?','customer-site','payroll'],
'accounting':['Accounting practice','Which deadlines need a named preparer or reviewer?','first-invoice','records'],
'engineering-firm':['Engineering consultancy','Who accepts responsibility for a site visit or design change?','customer-site','remote-work'],
'fractional-cto':['Fractional CTO','How much of the week goes to hiring, management and technical design?','board-seat','specialty-occupation'],
'ecommerce':['E-commerce store','Who can make a refund decision when a shipment goes missing?','preorders','cofounder'],
'amazon-fba':['Amazon FBA','Who handles a listing suspension or an inventory shortage?','cofounder-abroad','ownership-vs-work'],
'dropshipping':['Dropshipping','Who negotiates with a supplier if shipments arrive late?','cofounder-abroad','first-customer'],
'subscription-box':['Subscription boxes','Who manages the monthly cutoff and missing items?','preorders','payroll'],
'digital-products':['Digital downloads','Who updates a template or customizes a download for a buyer?','first-invoice','employment-agreement'],
'youtube':['YouTube channel','What production or posting deadlines are tied to sponsorship?','first-invoice','ownership-vs-work'],
'newsletter':['Paid newsletter','What does a subscriber expect you to deliver each week?','preorders','changing-hours'],
'podcast':['Podcast','Who records sponsored segments and manages guest releases?','first-invoice','cofounder'],
'photography':['Photography','Who is contractually committed to attend the shoot?','customer-site','first-invoice'],
'online-course':['Online course','Is ongoing instructor access included in the price?','first-customer','changing-hours'],
'tutoring':['Tutoring','Who covers rescheduled classes and student follow-up?','changing-hours','remote-work'],
'coaching':['Career coaching','Who conducts discovery calls and reviews client assignments?','first-invoice','specialty-occupation'],
'restaurant':['Restaurant','Who covers a shift if the manager calls in sick?','acquisition','ownership-vs-work'],
'rental-property':['Rental property','Who handles tenant requests and emergency repairs?','ownership-vs-work','records'],
'franchise':['Franchise','Do the operating terms require you personally on site?','acquisition','cofounder'],
'real-estate-development':['Real estate development','Who supervises contractors and approves changes to the build?','customer-site','beneficiary-owner'],
'laundromat':['Laundromat','Who handles machine breakdowns and cash collection?','acquisition','ownership-vs-work'],
'car-wash':['Car wash','Who is responsible when the wash equipment fails?','acquisition','payroll'],
'trucking-fleet':['Trucking fleet','Who dispatches drivers and reschedules delayed loads?','ownership-vs-work','payroll'],
'vending-machines':['Vending machines','Who restocks inventory and negotiates locations?','ownership-vs-work','cofounder'],
'airbnb':['Short-term rentals','Who responds to late arrivals, lockouts and refunds?','acquisition','ownership-vs-work'],
'print-on-demand':['Print on demand','Who makes or licenses the designs and handles disputes?','employment-agreement','first-invoice'],
'biotech':['Biotech startup','Where do the research rights end and the new company’s work begin?','cap-exempt','employment-agreement'],
'pharmacy':['Independent pharmacy','Who covers professional responsibilities when a shift opens?','acquisition','changing-hours'],
'dental-practice':['Dental practice','Who handles clinical coverage and urgent appointments?','acquisition','specialty-occupation'],
'medical-practice':['Medical practice','What does personal coverage mean outside scheduled hours?','changing-hours','remote-work'],
'security-saas':['Security software','Who responds when an incident is reported during work hours?','first-customer','employment-agreement'],
'fintech':['Fintech startup','Who makes decisions when a payment is disputed?','specialty-occupation','funding']
}
export const collectionsCopy={
'Software':['Software and technology','Look beyond the first release. Support obligations, data access and reliability can turn an occasional project into a regular job.'],
'Client services':['Consulting and client services','Read the scope of work as a weekly calendar. Follow each deliverable through revisions, meetings and time on a client’s premises.'],
'Commerce':['Online stores and commerce','Trace an order from checkout to a refund. Outsourcing delivery can leave a founder with customer service, design and supplier work.'],
'Media':['Media and creators','Compare what it takes to make the next edition with the commitments to a subscriber, sponsor or client.'],
'Education':['Teaching and coaching','Consider the difference between selling a recording and promising a learner your attention. A live session adds preparation and follow-up.'],
'Local businesses':['Local businesses and property','Walk through the first month of ownership. Staffing gaps and service calls can quickly turn an investment into a hands-on operating role.'],
'Healthcare':['Health and clinical businesses','Check who is responsible for patient care, staffing and the professional duties that require credentials.'],
}
const titleFor={Employment:'Compare a proposed position with the work and location it actually requires. Start with the duties, then review agreements, pay and evidence.',Changes:'Moving, traveling, changing hours or leaving a job can change the facts behind a filing. Find the decision that matches your next step.',Filing:'From the first document request through a later extension, see what each stage can tell you and which questions remain.',Money:'Estimate startup costs and separate one-time expenses from the payroll obligations that recur every month.',Ownership:'Follow the decisions around equity, voting rights, cofounders and funding that shape a startup’s proposed role.','Getting started':'Find the right first question, from owning shares and considering concurrent employment to bringing a proposal to counsel.'}
export const topicSummary=t=>titleFor[t]
export function guideLinks(a,all){
 const byName=new Map(all.map(v=>[v.slug,v]))
 const pair=(a.kind==='business'?models[a.slug]:a.kind==='profession'?byRole[a.slug]:null)
 const curated=pair?.slice(a.kind==='business'?2:1)||[]
 const peers=all.filter(b=>b.category===a.category&&a.kind===b.kind)
 const neighbor=peers[(peers.indexOf(a)+1)%peers.length]
 const inbound=all.filter(x=>models[x.slug]?.slice(2).includes(a.slug)||x.related===a.slug)
 const targets=[...curated.map(x=>byName.get(x)),byName.get(a.related),inbound[0],neighbor,...inbound,...peers,byName.get('start-company'),byName.get('immigration-consultation')]
 return [...new Set(targets)].filter(b=>b&&b!==a).slice(0,3)
}
export function readingPath(items){
 const options=(kind,map)=>items.filter(a=>a.kind===kind).map(a=>[a,map[a.slug]?.[0]||a.title]).sort(([,x],[,y])=>x.localeCompare(y)).map(([a,t])=>`<option value="${a.url}" data-next="${items.find(b=>b.slug===map[a.slug]?.[2])?.url||'/learn/start-company/'}">${t}</option>`).join('')
 return `<form class="path" id="finder"><small>Personal reading list</small><h2>Where should I start?</h2><div class="choices"><label>My profession<select id="profession"><option value="/learn/specialty-occupation/">Choose a profession</option>${options('profession',byRole)}</select></label><label>My business idea<select id="idea"><option value="/learn/businesses/">Choose a business</option>${options('business',models)}</select></label><button class="btn" type="submit">Find my guides <span>→</span></button></div><div id="picks" aria-live="polite"></div></form>`
}
