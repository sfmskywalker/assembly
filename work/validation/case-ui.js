const q=x=>document.querySelector(x);
const key='responsibility-examples-2026-v2';
let tab=0,logs=cases.map(()=>[]);
function refresh(start){try{
 const saved=JSON.parse(localStorage.getItem(key));
 if(saved&&Number.isInteger(saved.tab)&&cases[saved.tab]&&Array.isArray(saved.logs)&&[5,cases.length].includes(saved.logs.length)&&saved.logs.every(l=>Array.isArray(l)&&l.every(x=>typeof x==='string'))){if(start)tab=saved.tab;logs=cases.map((_,i)=>saved.logs[i]||[]);}
}catch{} }
refresh(true);
const sections=['monthly','handover','budget','learning','specialist','funding'];
const selected=sections.indexOf(location.hash.slice(1));
if(selected>=0)tab=selected;
window.addEventListener('hashchange',()=>{const i=sections.indexOf(location.hash.slice(1));if(i>=0&&i!==tab){refresh(false);tab=i;paint('h1')}});
let busy=false;
function onAction(type,dispatch){
 document.addEventListener(type,e=>{
   if(busy||!e.target.closest(type==='click'?'button':'select'))return;
   const active=tab,previous=JSON.stringify(logs[tab]);
   busy=true;
   const apply=()=>{
     const warn=document.getElementById('update-warning');
     warn.hidden=true;
     refresh(false);
     if(active!==tab||previous!==JSON.stringify(logs[tab])){
       warn.hidden=false;
       paint('h1');
       return;
     }
     dispatch(e);
     save();
   };
   if(navigator.locks){navigator.locks.request(key,apply).finally(()=>{busy=false})}
   else{try{apply()}finally{busy=false}}
 });
}
try{localStorage.getItem(key);q('#where').textContent='Progress stays in this browser'}
catch{q('#where').textContent='Session only · Browser storage unavailable'}
function save(){
 try{localStorage.setItem(key,JSON.stringify({tab,logs}));q('#where').textContent='Example progress saved in this browser'}
 catch{q('#where').textContent='Session only · Browser storage unavailable'}
}
function line(name,val,tone=''){return `<div class="item"><span>${name}</span><strong class="${tone}">${val}</strong></div>`}
function card(label,ttl,rows,note){return `<aside class="panel"><div class="kicker">${label}</div><h2>${ttl}</h2><div class="rows">${rows}</div><p>${note}</p></aside>`}
function brief(k,h,p,d,aside){return `<div class="spread"><section class="copy"><div class="kicker">${k}</div><h1 tabindex="-1">${h}</h1><p>${p}</p><p>${d}</p></section>${aside}</div>`}
function view(i,v){
 if(i===0){
  const late=v.delivery.filter((x,k)=>k<v.m&&x===null).length;
  const done=v.delivery.every(x=>x!==null);
  const title=late?(late===1?'A report is overdue.':'Two reports are overdue.'):done?(v.next?'April is complete.':'The quarter is complete.'):v.delivery[v.m]===null?months[v.m]+' is still open.':months[v.m]+' is verified. '+months[v.delivery.indexOf(null)]+' is next.';
  const exp=v.pause?'New commitments are paused. The service manager still owns every report already promised.':v.next?'Both parties agreed to April. That adds one delivery to the agreement.':'The agreement ends in March. April needs its own renewal.';
  return brief('Aster · Monthly catalog reports · '+months[v.m],title,'One report per month, due at month end. A new month opens its own report, even when the previous one is late.',exp,
    card('Service manager · 2027','Delivery history',v.delivery.map((x,k)=>line(months[k],x===null?(k<v.m?'Overdue':k===v.m?'Due this month':'Scheduled'):x>k?'Late · '+months[x]:'Verified',k<v.m&&x===null?'rust':'')).join('')+(!v.next?line('April','No agreement'):''),
    'Replaying a monthly reminder must leave the number of reports unchanged. Late delivery keeps its original due month.'));
 }
 if(i===1){
  const title=v.verified?'The obligation is closed.':v.cleared?'Tess has the recheck.':v.owner==='Mira'?'A delivery went quiet.':v.owner==='Manager'?'The manager has the handover.':!v.held?'Noor has the work.':v.receipt==='found'?'A receipt is on file.':v.receipt==='absent'?'One retry is authorized.':'Check before sending again.';
  return brief('Engineering · Client report 18',title,'Mira sent a private report to a client. The connection dropped before the receipt arrived. A replacement needs to know whether it actually got there.',
   v.verified?'Tess checked the report and its matching receipt. The manager closed this delivery.':v.owner==='Mira'?'Mira is about to leave. Her authority ends when she goes. The report remains owed.':v.held?'Noor has authority for this report. Tess must still verify the delivery independently.':'The manager keeps the evidence and next action together. Noor needs a separate grant to act.',
   card('Report 18 · Exact version','Handover record',line('Responsible now',v.verified?'Closed':v.cleared?'Tess':who(v))+line('Noor’s grant',v.held?'Confirmed':'None')+line('Delivery attempts',v.sends)+line('Recipient evidence',({unknown:'Unknown',absent:'Not received',found:'Matched receipt'})[v.receipt])+line('Independent check',v.verified?'Verified':v.cleared?'Requested':'Outstanding'), 'The manager can check the recipient’s record while finding a replacement.'));
 }
 if(i===2){
  const chosen=Object.keys(prices).find(k=>v[k]!=='open');
  const held=chosen?v[chosen]:'none';
  const label={open:chosen?'Insufficient funds':'Available to request',held:'Reserved',unknown:'Awaiting answer',committed:'Committed'};
  return brief('Venture office · Shared resources',chosen?'One promise changes both budgets.':'Two teams see the same €300.','The catalog team needs €180. The studio needs €200 for a recording session. Either fits on its own. Together they would exceed the limit by €80.',
   ({none:'Try either team first. Check how much the other team can still promise.',held:'The first team now has a reservation. It can release it before issuing an offer.',unknown:'The offer may already have been accepted. Keep the reservation until the outcome is known.',committed:'Acceptance converts the reservation into an obligation. The same amount counts once against the limit.'})[held],
   card('Operating limit · €1,000','€'+free(v)+' still available',line('Already promised','€700')+line('Catalog · €180',label[v.catalog])+line('Recording · €200',label[v.recording]),
   'The limit applies to both teams. Only the competing commitment waits. Other agreed work continues.'));
 }
 if(i===3){
  const t=v.trial;
  const prompts={
   proposal:['Can a faster review stay independent?','The team proposes sending a replacement review to the first available engineer. A previous case puts that shortcut to the test.'],
   replay:['The author would review their own work.','The first available engineer wrote the change. The proposed shortcut conflicts with a binding requirement.'],
   replayed:['A better candidate for a trial.','In the replay you selected the next qualified independent reviewer. A quicker handover is a prediction. Only a separate trial can test it.'],
   testing:['A limited trial is running.','The authorized process owner assigned one new review to the revised procedure. The original reviewer’s verdict remains unchanged.'],
   evidence:['A change request is a valid result.','The new reviewer asked for a correction. That is evidence the handoff worked, regardless of the verdict. One trial cannot establish a lasting improvement.'],
   failed:['The trial stopped.','A request was missed. The manager owns the recovery and the standing procedure remains in force.'],
   active:['New cases use the revised procedure.','The process owner adopted v2. Earlier work keeps its original procedure. A missed acknowledgment triggers a return to v1.'],
   'rolled back':['The previous procedure is back.','An unanswered request triggered the stop rule. Its manager still owes a recheck, even though future cases return to v1.'],
   recovered:['The handover has a new owner.','An independent reviewer took the pending request. It stays open until the reviewer provides a verdict.']};
  return brief('Engineering · Practice review',prompts[t][0],prompts[t][1],'The team can improve the route to a reviewer. Each reviewer still decides the merits of the case.',
   card('Recorded case · Remains intact','Independent review',line('Historical outcome','Changes requested')+line('Replay choice',v.branch==='none'?'None':'Independent reviewer')+line('Prediction',v.branch==='none'?'None':'Faster handover')+line('Earlier open case',v.open)+line('New cases',v.current)+line('Recovery',v.late||t==='failed'?'Manager owns it':t==='recovered'?'Reviewer accepted':'None due'),
    'Replay affects no real assignment. A trial requires its own authority. Neither changes the independence rule.'));
 }
 if(i===5){
  const done=v.result!=='open',yes=v.result==='activated',hold=v.source==='unresolved',ok=qualifies(v);
  const title=done?(yes?'The service is now owed.':'The promises have lapsed.'):hold?'Two records disagree.':v.source==='checked'?'The cutoff record is ready.':ok?'Enough for now.':'Below target for now.';
  const verdict=done?(yes?'Met at cutoff':'Released'):hold?'Unverified':v.source==='live'?'Check at cutoff':ok?'Met':'Below target';
  const next=done?(yes?'The organization must now provide a year of service. Each buyer keeps the terms they accepted. Collections, delivery and renewals still need evidence.':'The agreed condition was never established in time. No buyer owes a payment. Any held funds need a separate, confirmed return.'):hold?'Earlier indications are unsafe to rely on. The agreed independent reviewer must reconcile the cutoff record or let the commitments lapse at the fallback deadline.':v.source==='checked'?'The reviewer has established which commitments counted at the deadline. The authorized service manager can apply that result.':'The organization has reserved the capacity and can commit if the condition is met at the cutoff. Until then, buyers can withdraw under the sample terms.';
  return brief('Organizer view · Conditional subscriptions',title,'Several buyers will jointly fund a year of workflow upgrade checks if eligible commitments reach €12,000. Each wants to keep its own price private.',next,
   card('Buyer view · Example result','One year of support',line('Funding condition',verdict)+line('Your commitment',done?(yes?'In force':'Released'):'Conditional')+line('Other buyers’ terms','Private')+line('Service',done?(yes?'Owed':'Not activated'):hold?'Decision held':'Conditional'),
   'An administrator could attest to the total. A private proof could let buyers check the threshold without seeing other subscriptions. Show buyers the result at cutoff only. This simulation creates no proof.'));
 }
 const ledger=v.method==='ledger',final=v.settled==='confirmed',pending=v.settled==='pending',refund=v.proof==='refund';
 const name=final?(refund?'Refund confirmed.':'Payment confirmed.'):pending?'Settlement is still unconfirmed.':v.proof==='missing'?'The receipt is missing.':v.proof==='uncertain'?'An objection may be missing.':v.proof==='disputed'?'The specialist and client disagree.':v.proof==='received'?'The report arrived.':v.proof!=='none'?(refund?'A refund can be requested.':'The specialist can claim payment.'):v.offer==='funded'?'The fee is set aside.':v.offer==='verified'?'The offer checks out.':v.offer==='questioned'?'Authority is uncertain.':'Would you take the job?';
 const funding=final?(refund?'Returned to client':'Paid to specialist'):pending?'Awaiting confirmation':v.offer==='funded'?'€700 equivalent reserved':'Unconfirmed';
 const text=final?'The provider or ledger confirmed the outcome for this exact offer. The same claim cannot be released a second time.':pending?'Someone submitted a request. Checking its outcome comes before any retry.':v.proof==='missing'?'Check whether the agreed independent recipient recorded a timely filing. Without that evidence, either party can ask the reviewer to assess what happened. Payment and refund both wait.':v.proof==='uncertain'?'The deadline passed, but the parties disagree about a timely objection. Both release and refund must wait for the agreed evidence.':v.proof==='disputed'&&v.alternate?'The agreed alternate has the private evidence. An open dispute still blocks payment or refund until a ruling.':v.proof==='disputed'?'A neutral reviewer checks the private evidence. The clock cannot settle a case with an open dispute.':v.proof==='received'?'A private receipt starts the agreed review period. It says nothing about the quality of the review or hours spent.':v.proof!=='none'?'The release condition is satisfied. A separate submission and confirmation are still needed.':v.offer==='funded'?'The agreement survives the hiring agent’s departure. The specialist can file the report and invoice directly with the agreed independent recipient.':'A company you have never worked with offers a fixed fee of €700 for an architecture review. Its AI representative sent the offer.';
 return brief('Independent specialist · Fixed fee example',name,text,ledger?'A blockchain could let either party check reserved assets and the release rules independently. The payment asset and conversion would need agreement.':'A trusted intermediary can hold the fee, record a claim and settle it under agreed terms. Both parties must accept the intermediary.',
 card('Illustrative route',ledger?'Conditional settlement':'Trusted intermediary',line('Offer authority',({draft:'Unchecked',verified:'Verified',questioned:'On hold',funded:'Verified at acceptance'})[v.offer])+line('Hiring agent',v.retired?'Departed':'In role')+line('Funding',funding)+line('Review',({none:'No receipt',missing:'Checking delivery',received:'Received',uncertain:'Checking objections',accepted:'Accepted',disputed:v.alternate?'Disputed · Alternate':'Disputed',eligible:'Window closed',award:'Specialist prevails',refund:'Client prevails'})[v.proof]),'Only the offer, review terms and funding evidence belong in the specialist’s view. The rest of the company budget stays private.'));
}
function assurance(v){
 const ledger=v.method==='ledger';
 const method=ledger?'With conditional settlement the specialist could inspect the reserved asset, permitted recipient, dispute restrictions and release conditions independently. An eligible claimant or service still has to submit a transaction.':'With a trusted intermediary both parties rely on the provider to hold the agreed funds, honor the review window and process a release or refund. Each needs a way to file directly with that provider.';
 return '<details class="terms"><summary>What can the specialist verify?</summary><p>'+method+'</p><p>In both examples the company confirms the precise offer independently. The specialist files the private review and invoice with an agreed recipient. A verified receipt starts the review period. A timely objection goes to a neutral reviewer or the named alternate.</p><p>The parties keep the claim instructions outside this workspace. Neither settlement route can judge the review’s quality.</p></details>';
}
function paint(focus){
 const i=tab,log=logs[i],v=fromLog(i,log),choices=options(i,v);
 const events=[];let prior=startCase(i);
 for(const code of log){
  const item=options(i,prior).find(a=>a.code===code&&!a.reason);
  if(!item)continue;
  events.push(item);
  prior=applyEvent(i,prior,code);
 }
 const blocked=choices.filter(a=>a.reason);
 q('nav').innerHTML=cases.map((label,j)=>`<button data-tab="${j}" aria-pressed="${i===j}">${label}</button>`).join('');
 q('main').innerHTML=view(i,v)+(i===4?assurance(v):'')+`<section class="event"><div class="row"><div class="kicker">Simulate the next event</div><span class="small">Case ${i+1} of ${cases.length}</span></div>
 <div class="actions">${choices.filter(a=>!a.reason).map((a,j)=>`<button data-event="${a.code}" class="${j?'secondary':'primary'}">${a.label}</button>`).join('')||'<span>End of this path. Reset the example to explore another outcome.</span>'}</div>
 ${blocked.map(a=>`<div class="prevent"><strong>Blocked · ${a.label}</strong> ${a.reason}</div>`).join('')}</section>
 <div class="trail"><h3>Case history</h3><div role="status">${events.length?events.slice(-1).map(a=>`<b>${a.label}</b> · ${a.desc}`).join(''):'No events simulated yet.'}</div>
 ${events.length>1?`<details><summary>Earlier events (${events.length-1})</summary><ol>${events.slice(0,-1).map(a=>`<li><strong>${a.label}.</strong> ${a.desc}</li>`).join('')}</ol></details>`:''}</div>`;
 if(focus){const el=q(focus);if(el)el.focus({preventScroll:true})}
}
onAction('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-tab')){tab=Number(b.dataset.tab);if(location.hash){try{history.replaceState(null,'','#'+sections[tab])}catch{}}paint('[data-tab="'+tab+'"]');return}
 if(b.id==='reset')logs[tab]=[];
 else if(b.dataset.event&&options(tab,fromLog(tab,logs[tab])).some(a=>a.code===b.dataset.event&&!a.reason))logs[tab].push(b.dataset.event);
 else return;
 paint('h1');if(window.innerWidth<821)q('main').scrollIntoView({block:'start'});
});
paint();
