const {chromium,executablePath,url}=require('./probe.cjs'), assert=require('node:assert/strict'), fs=require('node:fs');
const folder=fs.mkdtempSync(process.cwd()+'/work/validation/chrome-');
const base='outputs/continuity.html';let b,p;
const errs=[], requests=[];
async function launch(target){
 b=await chromium.launchPersistentContext(folder,{headless:true,executablePath,viewport:{width:1200,height:855}});
 p=b.pages()[0]||await b.newPage();
 p.on('pageerror',e=>errs.push(e.message));p.on('request',req=>{if(!/^(file|data):/.test(req.url())) requests.push(req.url())});
 p.setDefaultTimeout(2200);await p.goto(url(target));
}
const settled=()=>p.waitForFunction(()=>typeof busy==='undefined'||!busy);
const read=async s=>p.locator(s).innerText(),see=async t=>assert((await read('main')).includes(t),'Missing: '+t+' in '+await read('main'));
const switchTo=async i=>p.locator('[data-tab="'+i+'"]').click().then(settled);
const shape=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth&&Array.from(document.querySelectorAll('button')).every(el=>el.getBoundingClientRect().right<=window.innerWidth+1)),'overflow');
const click=async str=>{for(const n of str.split(' ')){await p.locator('[data-event="'+n+'"]').click().then(settled);await shape()}};
const reset=async()=>p.locator('#reset').click().then(settled);
const shot=async n=>p.screenshot({path:'work/validation/'+n+'.png',fullPage:true});
(async()=>{
try{
 await launch(base);
 await click('pause next repeat');await see('A report is overdue');await see('New commitments are paused');await shot('months');
 await switchTo(1);await click('leave assign');await see('Noor has the work');await see('Check the first attempt');await shot('transfer');
 await switchTo(2);await click('hold-recording-1 send-recording-1');await see('€100 still available');await see('Only €100 remains');await shot('budget');
 await switchTo(3);await click('replay hypothesis');await see('replay');await see('A prediction');await shot('learn');
 await switchTo(4);await click('swap verify fund replace receipt dispute');await see('neutral reviewer');await see('An open dispute');await shot('review');
 await switchTo(5);await click('interest duplicate pledge withdraw');await see('Below target');await switchTo(4);
 await b.close();await launch(base);
 await see('Departed');await see('Disputed');await see('Conditional settlement');await click('award submit-1');await see('unconfirmed');await p.reload();await click('confirm-1');await see('Payment confirmed');
 await switchTo(0);await see('A report is overdue');await click('deliver2 next deliver1 resume renew deliver3');await see('Late · April');await see('April is complete');
 await switchTo(1);await click('found grant return review');await see('The obligation is closed');await see('Tess checked');
 await switchTo(2);await click('decline-recording-1 hold-recording-2 send-recording-2');await see('different offer');await click('accept-recording-2');await see('€100 still available');
 await switchTo(3);await click('trial good adopt regress');await see('Manager owns it');await click('recover');await see('Reviewer accepted');
 await switchTo(5);await see('Below target');await click('restore-pledge conflict');await see('Unverified');await click('restore finish');await see('The service is now owed.');await switchTo(3);
 console.log('All 6 interrupted cases restored across a closed and reopened browser. Matched receipt, expiry, disputed claim, old reply and rollback branches checked.');
 await p.getByText('First walkthrough',{exact:false}).click();await p.locator('[data-org=studio]').click().then(settled);await p.selectOption('#scenario','1').then(settled);await p.locator('[data-act=lead]').click().then(settled);
 await b.close();await launch('outputs/walkthrough.html');await see('Nera’s approval is still pending');await p.selectOption('#take','1').then(settled);await p.locator('details').first().locator('summary').click();await see('creative lead approved');await see('fresh review');
 await p.getByText('Test continuity',{exact:false}).click();await see('Reviewer accepted');
 for(const w of [320,390,840,1200]){
   await p.setViewportSize({width:w,height:820});
   for (let i=0;i<6;i++){
    await switchTo(i);await reset();await shape();
    await click(['next next repeat deliver1 deliver2','leave absent assign grant retry return review','hold-catalog-1 send-catalog-1 decline-catalog-1 hold-recording-1','replay hypothesis trial bad recover','verify fund receipt incomplete reconciled refund submit-1 failed-1 submit-2 confirm-2','interest duplicate pledge withdraw conflict reject'][i]);await shape();
    if(w===390&&i===4)await shot('phone');
   }
 }
 await switchTo(4);await reset();await click('unverified reissue lapse reissue fund replace receipt window submit-1');await see('unconfirmed');await click('confirm-1');await see('Payment confirmed');
 await reset();await click('swap verify fund replace missing');await see('The receipt is missing');await click('file dispute substitute');await see('The agreed alternate');await click('award submit-1 confirm-1');await see('Payment confirmed');
 await reset();await click('verify fund missing contest substitute refund submit-1 confirm-1');await see('Refund confirmed');
 await p.goto(url(base)+'#specialist');await p.reload();await p.locator('.terms summary').click();await see('specialist');await shape();
 await switchTo(5);await reset();await click('pledge');await see('Enough for now');await click('withdraw close');await see('promises have lapsed');await shape();
 await p.goto(url(base));await p.reload();
 await p.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get:()=>{throw new Error('Storage disabled')}})});
 await p.reload();assert((await read('footer')).includes('Session only'));await click('next');await see('A report is overdue');
 assert.deepEqual(errs,[]);assert.deepEqual(requests,[]);console.log('Verified six new paths at 320, 390, 840 and 1200 px, separate progress, local links, storage-disabled fallback, no network requests and no uncaught errors.');
} finally {if(b)await b.close();fs.rmSync(folder,{recursive:true,force:true})}
})().catch(err=>{console.error(err);process.exit(1)})
