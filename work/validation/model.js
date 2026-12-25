const months=['January','February','March','April'];
const cases=['Every month','Changing hands','Shared budget','Learning','Outside specialist','Shared funding'];
const startCase=i=>[
 {m:1,pause:false,delivery:[0,null,null],next:false},
 {owner:'Mira',receipt:'unknown',sends:1,held:false,cleared:false,verified:false},
 {catalog:'open',recording:'open',seq:{catalog:0,recording:0}},
 {trial:'proposal',branch:'none',current:'v1',open:'v1',late:false},
 {method:'provider',offer:'draft',retired:false,alternate:false,proof:'none',settled:'none',attempt:0},
 {earlier:true,extra:'',source:'live',result:'open'}
][i];
const qualifies=v=>6000+(v.earlier?4000:0)+(v.extra==='firm'?2000:0)>=12000;
const prices={catalog:180,recording:200};
const free=v=>300-Object.keys(prices).reduce((n,k)=>n+(v[k]==='open'?0:prices[k]),0);
const who=v=>v.owner==='Manager'?'Accountable manager':v.owner;
function options(i,v){
 const out=[];
 const add=(code,label,desc,change,reason='')=>out.push({code,label,desc,change,reason});
 if(i===0){
   if(v.m<3)add('next',v.m===1?'Advance to March':'Advance to April','See what survives the boundary.',w=>w.m++);
   v.delivery.forEach((value,k)=>{
    if(k<=v.m&&value===null)add('deliver'+k,'Verify '+months[k],'Close only this report.',w=>w.delivery[k]=v.m);
   });
   if(!v.pause)add('pause','Pause new work','Keep existing promises on the calendar.',w=>w.pause=true);
   else add('resume','Resume new work','Recheck the agreement before adding work.',w=>w.pause=false);
   if(!v.next)add('renew','Accept April renewal','Simulate both parties agreeing to another month.',w=>{w.next=true;w.delivery.push(null)},v.pause?'New commitments are paused.':'');
   add('repeat','Replay February trigger','Use the same period and agreement. No second report.',()=>{});
 }
 if(i===1){
   if(v.owner==='Mira')add('leave','Mira leaves the team','The manager holds the open review and uncertain delivery.',w=>w.owner='Manager');
   if(v.owner==='Manager'){
     add('assign','Noor accepts the handover','Noor receives the report and the unresolved delivery check.',w=>w.owner='Noor');
     add('stale','Let Mira finish the review','',()=>{},'Mira’s grant ended on departure.');
   }
   if(v.owner==='Noor'&&!v.held)add('grant','Confirm Noor’s delivery authority','The role owner issues a separate grant for this report.',w=>w.held=true);
   if(v.owner!=='Mira'&&v.receipt==='unknown'){
     add('found','Recipient confirms delivery','Match the receipt to report 18 and this recipient.',w=>w.receipt='found');
     add('absent','Recipient confirms non-delivery','The recipient confirms that the first attempt failed.',w=>w.receipt='absent');
   }
   if(v.receipt!=='found')add('retry','Retry the delivery','Use the same obligation and report version.',w=>{w.sends++;w.receipt='found'},v.receipt==='unknown'?'Check the first attempt before retrying.':!v.held?'The successor needs delivery authority.':'');
   if(v.owner==='Noor'&&v.receipt==='found'&&!v.cleared)add('return','Return to independent review','Noor attaches the receipt and requests recheck.',w=>w.cleared=true,!v.held?'The role owner must confirm Noor’s authority first.':'');
   if(v.cleared&&!v.verified){
     add('review','Tess verifies the handover','An independent reviewer checks the report and receipt.',w=>w.verified=true);
     add('self','Noor verifies own submission','',()=>{},'This agreement requires a different reviewer.');
   }
 }
 if(i===2){
   for(const k of Object.keys(prices)){
    const ref=k+'-'+(v.seq[k]+(v[k]==='open'?1:0));
    const name=k==='catalog'?'catalog pilot':'recording session';
    if(v[k]==='open')add('hold-'+ref,'Reserve €'+prices[k]+' for the '+name,'Both teams initially saw €300 available.',w=>{w.seq[k]++;w[k]='held'},free(v)<prices[k]?'Only €'+free(v)+' remains available.':'');
    if(v[k]==='held'){
      add('send-'+ref,'Issue the offer · '+v.seq[k],'The recipient’s response is unknown. The money remains reserved.',w=>w[k]='unknown');
      add('release-'+ref,'Withdraw the unused reservation','No offer has gone out.',w=>w[k]='open');
    }
    if(v[k]==='unknown'){
      if(v.seq[k]>1)add('stale-'+ref,'Apply a reply to an earlier reservation','',()=>{},'The reply belongs to a different offer. Keep it as history.');
      add('accept-'+ref,'Recipient accepted offer '+v.seq[k],'Convert the hold to a commitment once.',w=>w[k]='committed');
      add('decline-'+ref,'Recipient declined offer '+v.seq[k],'The offer is conclusively closed. Release the hold.',w=>w[k]='open');
      add('expire-'+ref,'Release after a timeout','',()=>{},'An issued offer may already have been accepted.');
    }
   }
 }
 if(i===3){
   if(v.trial==='proposal')add('replay','Replay a past handover','Test the proposal against a case in which the first available reviewer wrote the change.',w=>w.trial='replay');
   if(v.trial==='replay'){
    add('hypothesis','Try selecting a different reviewer','A hypothetical choice in replay only.',w=>{w.branch='independent';w.trial='replayed'});
    add('unsafe','Use the first available reviewer','',()=>{},'The proposed rule would allow self-review.');
   }
   if(v.trial==='replayed'){
    add('trial','Trial the revised procedure','A process owner authorizes a limited test on a new case.',w=>w.trial='testing');
    add('publish','Adopt from replay','',()=>{},'A prediction cannot count as observed trial evidence.');
   }
   if(v.trial==='testing'){
    add('good','Trial returns an independent review','The reviewer requests a change. The routing worked.',w=>w.trial='evidence');
    add('bad','Trial loses a handover','Stop the trial and restore the pending request to its manager.',w=>{w.trial='failed';w.late=true});
   }
   if(v.trial==='evidence')add('adopt','Process owner adopts v2','New cases use v2. The earlier review stays with v1.',w=>{w.trial='active';w.current='v2'});
   if(v.trial==='active')add('regress','A new review goes unanswered','The agreed stop condition is reached. Route its recovery to the manager.',w=>{w.trial='rolled back';w.current='v1';w.late=true});
   if(v.late)add('recover','Independent reviewer accepts','The manager secures a replacement without dropping the pending case.',w=>{w.late=false;w.trial='recovered'});
 }
 if(i===4){
   if(v.offer==='draft'){
     add('verify','Verify the specific offer','Check the company, representative, current authority, scope, fee and dispute terms.',w=>w.offer='verified');
     add('unverified','Authority cannot be confirmed','Keep the offer on hold until the company confirms it independently.',w=>w.offer='questioned');
     add('swap',v.method==='provider'?'Compare conditional settlement':'Compare a trusted intermediary','Change the illustrative assurance method.',w=>w.method=w.method==='provider'?'ledger':'provider');
   }
   if(v.offer==='questioned')add('reissue','Obtain a fresh company confirmation','Verify the exact replacement offer, amount and recipient.',w=>w.offer='verified');
   if(v.offer==='verified')add('lapse','Representative’s authority expires','The unsigned offer must be confirmed again before work starts.',w=>w.offer='questioned');
   if(v.offer==='verified')add('fund','Confirm funding and accept','The specialist verifies sufficient locked funds for this agreement and accepts.',w=>w.offer='funded');
   if(['verified','questioned'].includes(v.offer))add('early','Start the review','',()=>{},'Funding and verified authority are both required by these terms.');
   if(v.offer==='funded'&&!v.retired&&v.settled!=='confirmed')add('replace','The hiring agent leaves','The organization remains responsible for the accepted agreement.',w=>w.retired=true);
   if(v.offer==='funded'&&v.proof==='none'){
    add('receipt','Record a delivery receipt','The agreed recipient acknowledges the exact report and invoice. The review period starts.',w=>w.proof='received');
   }
   if(v.offer==='funded'&&v.proof==='none')add('missing','Delivery deadline passes without a receipt','An unacknowledged submission and a missed delivery look alike. The agreed fallback must check.',w=>w.proof='missing');
   if(v.proof==='missing'){
     add('file','Confirm filing with the independent recipient','The specialist retained an accepted, timely filing for this report and invoice. Use the original receipt time.',w=>w.proof='received');
     add('contest','Refer the missing delivery','The neutral reviewer checks both accounts under the agreed non-delivery terms.',w=>w.proof='disputed');
     add('auto-refund','Refund on silence','',()=>{},'A missing receipt alone cannot establish that the specialist failed to deliver.');
   }
   if(v.proof==='received'){
     add('accept','Client accepts the report','The provider or contractor may now submit a release request.',w=>w.proof='accepted');
     add('dispute','Client disputes the report','Stop ordinary release and refer the evidence to the agreed reviewer.',w=>w.proof='disputed');
     add('window','Review period ends unchallenged','These sample terms allow a claim after verified expiry. No money moves on the clock alone.',w=>w.proof='eligible');
     add('pay-now','Pay on receipt alone','',()=>{},'Delivery alone does not satisfy the agreed release terms.');
   }
   if(v.proof==='received')add('incomplete','Review records disagree','The deadline passed but a timely objection may be missing. Hold the claim while reconciling records.',w=>w.proof='uncertain');
   if(v.proof==='uncertain'){
     add('reconciled','Confirm a timely objection','The agreed dispute record shows a timely objection.',w=>w.proof='disputed');
     add('no-objection','Confirm no timely objection','The parties reconcile the review record and confirm the window closed without dispute.',w=>w.proof='eligible');
     add('submit','Submit a payout claim','',()=>{},'Check the dispute record before treating silence as expiry.');
   }
   if(v.proof==='disputed'){
     if(!v.alternate)add('substitute','Reviewer is unavailable','The named alternate accepts the case at the agreed deadline. The dispute and evidence stay intact.',w=>w.alternate=true);
    add('award','Reviewer rules for the specialist','The dispute is resolved. A payout can be requested.',w=>w.proof='award');
    add('refund','Reviewer rules for the client','The dispute is resolved. A refund can be requested.',w=>w.proof='refund');
    add('window','Review period ends','',()=>{},'An open dispute prevents the ordinary timeout claim.');
   }
   if(['accepted','eligible','award','refund'].includes(v.proof)&&v.settled==='none')
     add('submit-'+(v.attempt+1),v.proof==='refund'?'Submit refund request':'Submit release request','Record an attempt. Wait for independent confirmation.',w=>{w.attempt++;w.settled='pending'});
   if(v.settled==='pending'){
     add('failed-'+v.attempt,'Confirm no transfer took place','Reconcile the failed attempt. The original entitlement remains open.',w=>w.settled='none');
     add('confirm-'+v.attempt,'Confirm settlement','Match the settlement record to this offer and beneficiary.',w=>w.settled='confirmed');
     add('submit-'+v.attempt,'Repeat the request','',()=>{},'The first outcome is unknown. Reconcile it before trying again.');
   }
 }
 if(i===5){
   if(v.result!=='open')return out;
   if(v.source==='unresolved'){
     add('restore','Reconcile all eligible commitments','The agreed independent record confirms the commitments in force at the cutoff.',w=>w.source='checked');
     add('reject','Unable to substantiate by the fallback deadline','The terms release the conditional promises. No service is launched.',w=>w.result='released');
     add('start','Treat the earlier indication as final','',()=>{},'The deadline passed with conflicting evidence. The funding condition is unverified.');
     return out;
   }
   if(v.source==='checked'){
     add('finish','Apply the verified result','Resolve the condition against the reconciled cutoff record.',w=>w.result=qualifies(w)?'activated':'released');
     return out;
   }
   if(!v.extra)add('interest','A further buyer expresses interest','An expression of interest carries no funding authority.',w=>w.extra='interest');
   if(v.extra!=='firm')add('pledge','Make the additional pledge binding','The authorized buyer commits for this service, period and funding condition.',w=>w.extra='firm');
   if(v.earlier)add('withdraw','Withdraw an earlier pledge','The agreement permits withdrawal before the cutoff. The previous indication is now stale.',w=>w.earlier=false);
   else add('restore-pledge','Replace the withdrawn pledge','A new, eligible pledge replaces the withdrawn one.',w=>w.earlier=true);
   add('duplicate','Receive the same pledge twice','The reference is already present. The duplicate adds nothing.',()=>{});
   add('conflict','Records disagree at the cutoff','Freeze the decision. Reconcile evidence effective at the cutoff before taking any action.',w=>w.source='unresolved');
   add('close','Reach the agreed cutoff','Apply the agreement to the commitments still in force. Only a verified, sufficient pool activates the service obligation.',w=>w.result=qualifies(w)?'activated':'released');
   add('early-start','Make the service unconditional now','',()=>{},'The agreement calls for a final check at the cutoff. An earlier indication can change.');
 }
 return out;
}
function applyEvent(i,v,code){
 const a=options(i,v).find(o=>o.code===code);
 if(!a||a.reason)return v;
 const w=JSON.parse(JSON.stringify(v));
 a.change(w);
 return w;
}
function fromLog(i,log){
 return log.reduce((v,event)=>applyEvent(i,v,event),startCase(i));
}
