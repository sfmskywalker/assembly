const $=q=>document.querySelector(q);
const scenes={engineering:['Implementer leaves mid-review','Routine review','Staging fails','Compatibility exception'],studio:['Nera · Game opening','Nera · Launch trailer','Aster · Short film'],venture:['Independent launch','Cost exceeds authority','Client asks for founder time']};
const fresh=()=>({scenario:0,step:0,customer:'Ari',outcome:'',compare:false,approval:0,take:0,checked:false,changed:false});
let org='engineering',state={engineering:fresh(),studio:fresh(),venture:fresh()};
const s=()=>state[org];
const button=(act,word,kind='primary')=>`<button class="${kind}" data-act="${act}">${word}</button>`;
const list=(title,rows)=>`<details><summary>${title}</summary><ol>${rows.map(([t,d])=>`<li><strong>${t}</strong> ${d}</li>`).join('')}</ol></details>`;
const links=(items,policies,title='How we got here')=>`<div class="lane">${list(title,items)}${list('Why this applies',policies)}</div>`;
const copy=(tag,heading,txt,rest,side)=>`<div class="spread"><section class="copy"><div class="kicker">${tag}</div><h1 tabindex="-1">${heading}</h1><p>${txt}</p>${rest}</section>${side}</div>`;
const actions=(...a)=>`<div class="actions">${a.join('')}</div>`;
const info=(t,warn=false)=>`<div class="status ${warn?'alert':''}">${t}</div>`;
const select=(id,choices,index)=>`<select id="${id}">${choices.map((v,i)=>`<option value="${i}" ${index===i?'selected':''}>${v}</option>`).join('')}</select>`;
const art=['$ART_A','$ART_B'];
function engineering(){
 const v=s(),n=v.scenario,replaced=n===0,decision=n===3&&!v.outcome,fail=n===2&&v.step===1,done=v.step>0&&!fail&&!decision;
 const rules=[['Engineering manager.','Responsible for delivery through staging. The owner is available for product decisions and policy exceptions.'],
 ['Review.','The reviewer and implementer resolve findings directly. A technical lead handles unresolved technical disagreements.'],
 ['Release.','Review, tests, merge and a verified deployment are required for staging. Production follows a separate policy.']];
 if(n===3)rules.push(['Compatibility.','Only the product owner may authorize an exception. A single exception leaves the standing rule unchanged.']);
 const preview=`<aside class="panel"><div class="kicker">${done?'Staging example · Build 42':fail?'Build 42 · Deployment failed':v.step?'Proposed change · On hold':'Expected behavior'}</div><h2>A personalized greeting</h2>
 <div class="flow"><div class="node row"><label for="customer">Look up customer</label>${done?select('customer',['Ari','Noor'],v.customer==='Ari'?0:1):'<strong>Ari</strong>'}</div>
 <div class="connector">Customer name</div><div class="node"><h3>Greet customer</h3><output id="greet" aria-live="polite">Hello, ${v.customer}!</output></div></div>
 ${done?`<p>Change the customer and reopen the example to check that the greeting still uses the lookup.</p>${actions(button('reopen','Save and reopen example','secondary'))}<div id="pass" role="status">${v.checked?info('Reopened · Customer reference retained'):''}</div>`:`<p>${fail?'Build 41 remains on staging. This shows the expected result only.':decision?'Only the compatibility choice is waiting. The team can still test new workflows.':'After reopening, a different customer should produce a different greeting.'}</p>`}</aside>`;
 const title=v.step?'Review and delivery history':'What the manager will handle';
 let hist=[['Assignment.','Keep the reference to the lookup after reopening a workflow. Check it with two different customers.']];
 if(!v.step)hist.push(['Review.','Route findings to the implementer and have the reviewer recheck the correction.'],['Delivery.','Confirm that the reviewed change is running on staging. Report any difference.']);
 if(v.step){
   hist.push(['Reviewer → implementer.','Reopening lost the customer reference. The reviewer sent the failing example directly.']);
   if(replaced)hist.push(['Change of implementer.','The manager reassigned the issue with the failing example, current work and the obligation to return it to the reviewer.']);
   if(n===3)hist.push(['Product decision.',decision?'Older workflows would change behavior. The owner has the affected example and both options.':v.outcome==='once'?'The owner allowed an exception for this build only. A wider amendment is a separate proposal.':'The owner chose to preserve behavior. The team kept a separate path for legacy workflows.']);
   if(!decision)hist.push(['Recheck.','The reviewer reopened the corrected workflow. Tests passed for Ari and Noor. The team merged the reviewed change.']);
   if(n===2)hist.push(['Deployment failed.','The manager kept the assignment open. Build 41 stayed on staging.']);
   if(done)hist.push(['Staging verified.','The manager matched build 42 to the merged change and rechecked the greeting on staging. Production was unchanged.']);
 }
 let page;
 if(!v.step)page=copy('Friday · Elsa 4 · Engineering manager','Leave the review with us.','“When I reopen the workflow, the greeting should still use the customer name from the lookup. Have it ready for me to try on staging.”',
   '<p>The team owns implementation, review, testing and staging. We’ll bring you a decision only if it needs your authority.</p>'+actions(button('advance','Delegate and see Monday’s briefing →')),preview);
 else if(fail)page=copy('Monday · Elsa 4 · Delivery still open','Staging is still on build 41.','The change passed review and tests. The deployment failed, so you can’t try the fix yet.',
   '<p>The release engineer owns the retry and will check the running build. Other reviews are moving ahead.</p>'+info('No decision needed from you.')+actions(button('retry','Simulate a successful retry →')),preview);
 else if(decision)page=copy('Monday · Elsa 4 · Product owner needed','Should older greetings change?','An older workflow can contain a saved name. Applying the new lookup to it could change who appears in a greeting.',
   '<p>We recommend preserving existing behavior. That takes an extra compatibility check. A one-time exception would let this build change those older greetings.</p>'+info('Holding the merge. Other work continues.',true)+actions(button('keep','Preserve behavior'),button('once','Grant a one-time exception','secondary')),preview);
 else page=copy('Monday · Elsa 4 · Engineering manager','Ready to try on staging.',
   'The greeting keeps its customer reference after reopening. The reviewer checked the fix and the team verified build 42 on staging.',
   (replaced?'<p>We changed implementers during review. The replacement picked up the failing example and returned the correction directly to the reviewer.</p>':'')+
   (v.outcome==='once'?'<p>The exception covers this build only. We’ve drafted a separate policy proposal. Future cases still need their own decision.</p>':v.outcome==='keep'?'<p>We kept older workflows unchanged and tested both behaviors.</p>':n===2?'<p>The release engineer retried the deployment and confirmed the running version.</p>':'')+
   info('No messages to relay. Production is unchanged.')+actions(button('trace','Inspect the handoff','secondary')),preview);
 return page+links(hist,rules,title);
}
function studio(){
 const v=s(),n=v.scenario,nera=n!==2,trailer=n===1,lead=trailer,done=v.approval===(lead?2:nera?1:0),rev=v.step>0,newArt=rev&&!v.compare;
 const track=['Coastline reveal','First step'][v.take];
 const artSide=`<figure><img alt="${newArt?'A stone wall conceals the exit. A pool reflects a sliver of sky.':'A shaft of daylight crosses the cave directly toward the sea.'}" src="${art[+newArt]}"><figcaption><span>${newArt?'Revision · Reflected sky':'First take · Direct sunlight'}</span>${rev?button('compare',newArt?'Compare original':'See revision','link'):''}</figcaption></figure>`;
 let progress=done?nera?'Approved for this use. Publication is separate.':'The producer may choose the final score.':(lead&&v.approval?'Nera approved this take. Creative lead review is still pending.':lead?'Sent directly to Nera and the creative lead.':'Waiting for Nera’s music director. Private work continues.');
 const controls=`<div class="row" style="margin-top:19px"><label for="take">Proposed score</label>${select('take',['Coastline reveal','First step'],v.take)}</div>
 <p class="small">${v.take?'The music begins when you take a step toward the horizon.':'The music begins when you first see the sea.'}</p>
 ${info(progress)}${v.changed&&nera?'<p class="small">Earlier approvals apply only to the previous take.</p>':''}`;
 const cta=actions(!rev?button('feedback','Give the producer this note →'):button('trace','Inspect the handoff','secondary'),
   done?'':button('approve',lead&&v.approval?'Simulate lead approval':'Simulate client approval','secondary'));
 const feedback='<blockquote>“Keep the quiet opening. I’d like to discover the way out for myself.”</blockquote>';
 let page=copy(rev?'Second visit · Producer':'Private preview · Producer',rev?'The way out is yours to find.':'The first glimpse of the sea.',
 rev?'A new designer picked up your note at the pool. A bend hides the exit. A glint of sky suggests where to turn.':'Waves reach you in the dark. A stripe of daylight leads straight to the shore. How does that first discovery feel?',
 (rev?'':feedback)+controls+cta,artSide);
 const history=[['Studio.','The team tried several cues and kept the alternatives available. The project still has room for a revision.'],['Producer.',`The working take is “${track}”. A private cut may use it while final approval is pending.`]];
 if(v.changed)history.push(['New take.','Any request for the previous take is superseded. Only approvals for the current take and use count.']);
 if(nera)history.push(['Client.',v.approval?'Nera approved this take for this project.':'Nera has the current take for approval.']);
 if(lead)history.push(['Creative lead.',done?'The creative lead also approved the take.':'The lead has an independent approval request.']);
 if(rev)history.push(['Replacement designer.','Received the marked scene, your reason, remaining allowance and playtest. Checked the route with sound off.']);
 return page+links(history,[['Organization default.','Director review for music can be waived by the project lead. It was waived here. Director approval for publication remains binding.'],
 ['Client agreement.',nera?'Nera retains final music approval. Its music director receives the proposed take directly.':'Aster delegates music decisions to the studio.'],
 ['Project.',trailer?'The trailer also requires the creative lead’s approval. Both reviews can happen in parallel.':nera?'This opening is a private preview. Publishing is outside the assignment.':'The producer chooses the score for this short film.'],
 ['Participation.','You can give feedback on the route without becoming the intermediary for the music review.']]);
}
function venture(){
 const v=s(),n=v.scenario,live=!!v.step,large=n===1,personal=n===2;
 const cost=large?380:180,spend=live?(large?120:180):0,receipts=live&&!large?920:0;
 const ledger=`<aside class="panel"><div class="kicker">Illustrative monthly figures</div><h2>Operating budget</h2>
 <div class="funds"><span>Authorized limit</span><strong>€1,000</strong><span>Existing commitments</span><strong>€700</strong><span>New work committed</span><strong>€${spend}</strong></div>
 <hr><div class="row"><span>Authority remaining</span><span class="balance">€${300-spend}</span></div>
 ${live?`<hr><h3>Cash collected this month</h3><div class="funds"><span>Paid subscriptions</span><strong>€${receipts}</strong><span>Operating costs</span><strong>€${700+spend}</strong><span>${large?'Shortfall':'Surplus'}</span><strong>€${Math.abs(receipts-700-spend)}</strong></div><p>Future renewals are unconfirmed.</p>`:`<p>The proposed service would add €${cost} a month. The CEO can use uncommitted funds only.</p>`}
 </aside>`;
 const mandate=[['Opportunity selection.','The CEO can choose a venture, price a subscription and launch under the company’s own identity within the mandate.'],['Protected work.','Existing commitments cannot be redirected. Remaining budget does not increase automatically when customers pay.'],['Representation.','Consult the founder before using their name, the Elsa brand or promising their time. No such use is needed in the chosen offer.']];
 const incoming=large?'The proposed service would cost €380 a month. Only €300 is available without breaking existing promises.':personal?'A prospective customer wants a monthly call with the founder. The CEO can offer team support instead.':'The CEO sees an opportunity to sell a subscription that checks product catalogs for missing information. It is unrelated to your current projects.';
 const result=large?'The CEO deferred the launch and used €120 for a private demand test. The team protected the existing work and made no sales promises.':personal?'The customer accepted team support. The CEO made no commitment on your behalf. Four customers paid for the first month.':'The CEO launched a catalog checking service. Four customers paid €230 each for the first month. Existing commitments stayed funded.';
 const page=copy(live?'CEO briefing · End of month':'Entrepreneur · CEO mandate',live?(large?'The launch can wait.':personal?'Your calendar stayed yours.':'Four paying customers.'):'Find a business we can sustain.',
 live?result:incoming,live?'<p>'+(large?'The private test generated no revenue. The CEO can explore a smaller service within the remaining allowance.':'This month’s receipts covered costs. The next test is whether those customers renew and the team can keep serving them.')+'</p>'+info('No founder decision required.')+actions(button('trace','Inspect the CEO’s reasoning','secondary')):
 '<p>The CEO may choose the business and make sales within the operating limit. Existing work stays funded.</p>'+actions(button('advance','See the CEO’s next briefing →')),ledger);
 const evidence=[['Opportunity.','Catalog checks could be sold as a recurring service. The CEO can choose a business outside the founder’s own projects.'],['Authority.',incoming]];
 if(live)evidence.push(['Decision.',result],['Evidence.',large?'No receipts. Only the smaller test is funded.':'Four first-month payments. Future renewals and the cost of serving a larger customer base remain uncertain.']]);
 return page+links(evidence,mandate,live?'How we got here':'What the CEO can investigate');
}
function paint(focus){
 const choice=s().scenario;
 document.querySelectorAll('[data-org]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.org===org)));
 $('#stage').innerHTML=`<div class="control"><label for="scenario"><span class="kicker">${org==='studio'?'Client & project':'Scenario'}</span>${select('scenario',scenes[org],choice)}</label>
 <span class="small">${org==='engineering'?'Elsa 4 · Feature delivery':org==='studio'?'Indie Game Studio · Music & level design':'Autonomous entrepreneur · Recurring revenue'}</span></div>`+({engineering,studio,venture})[org]();
 if(focus){const el=$(focus);if(el)el.focus({preventScroll:true});}
}
document.addEventListener('change',e=>{
 const v=s();
 if(e.target.id==='scenario'){state[org]={...fresh(),scenario:+e.target.value};paint('#scenario')}
 else if(e.target.id==='customer'){v.customer=+e.target.value===0?'Ari':'Noor';v.checked=false;$('#greet').textContent='Hello, '+v.customer+'!';$('#pass').innerHTML=''}
 else if(e.target.id==='take'){v.take=+e.target.value;v.approval=0;v.changed=true;paint('#take')}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.org){org=b.dataset.org;paint();return}
 const a=b.dataset.act,v=s();
 if(a==='trace'){const d=$('details');d.open=true;d.querySelector('summary').focus();d.scrollIntoView({block:'nearest'});return}
 if(a==='reset')state[org]=fresh();
 if(a==='advance'||a==='feedback'||a==='retry')v.step++;
 if(a==='reopen')v.checked=true;
 if(a==='keep'||a==='once')v.outcome=a;
 if(a==='approve')v.approval++;
 if(a==='compare')v.compare=!v.compare;
 paint(a==='compare'?'[data-act="compare"]':a==='reopen'?'[data-act="reopen"]':'h1');
 if(!['compare','reopen'].includes(a))$('.control').scrollIntoView({block:'nearest'});
});
paint();
