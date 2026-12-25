const {chromium}=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path');
const assert=require("node:assert/strict");
const exe='/Users/sipke/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell';
(async()=>{
const browser=await chromium.launch({executablePath:exe,headless:true});
try {
const p=await browser.newPage({viewport:{width:1216,height:840}});p.setDefaultTimeout(4000);
const faults=[];p.on('pageerror',e=>faults.push(e.message));p.on('console',m=>{if(m.type()==='error')faults.push(m.text())});
p.on('request',req=>{if(!req.url().startsWith('file:')&&!req.url().startsWith('data:'))faults.push(req.url())});
await p.goto(pathToFileURL(resolve('outputs/walkthrough.html')).href);
const settled=()=>p.waitForFunction(()=>typeof busy==='undefined'||!busy);
const get=q=>p.locator(q),act=async a=>get('[data-act="'+a+'"]').click().then(settled),sc=async i=>get('#scenario').selectOption(String(i)).then(settled),tab=async t=>get('[data-org="'+t+'"]').click().then(settled),expect=async(t,q='main')=>{assert((await get(q).textContent()).includes(t),'Missing: '+t+' in '+q)},snap=async s=>p.screenshot({path:'work/checks/'+s+'.png',fullPage:true});
const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),'Overflow');
console.log(faults);await expect('Leave the review');await snap('start');await act('advance');await expect('Ready to try');await expect('replacement');await get('#customer').selectOption('1').then(settled);await act('reopen');await expect('Noor','#greet');await expect('reference retained');await snap('delivery');await act('trace');await expect('Change of implementer','details[open]');await fit();
await sc(1);await act('advance');await expect('Ready to try');assert(!((await get('main').textContent()).includes('replacement')));
await sc(2);await act('advance');await expect('still on build 41');assert.equal(await get('#customer').count(),0);await act('retry');await expect('Ready to try');
for(let option of ['once','keep']){await act('reset');await sc(3);await act('advance');await expect('Holding the merge');await act(option);await expect(option==='once'?'this build only':'older workflows unchanged')}
await tab('studio');await snap('studio');await expect('Waiting for Nera');await act('feedback');await expect('new designer');assert(await get('img').evaluate(im=>im.complete&&im.naturalWidth>0));await act('compare');await expect('First take');await act('compare');await expect('Revision');await act('approve');await expect('Approved for this use');await get('#take').selectOption('1').then(settled);await expect('fresh review');await expect('Waiting for Nera');await snap('revision');
await sc(1);await act('approve');await expect('lead review is still pending');await act('lead');await expect('Approved for this use');await sc(2);await expect('producer may choose');assert.equal(await get('[data-act="approve"]').count(),0);
await sc(1); await expect('Approved for this use');await act('reset');await act('lead');await expect('Nera’s approval is still pending');await act('approve');await expect('Approved for this use');await sc(0);await expect('Waiting for Nera');await expect('The way out is yours');
await tab('venture');await act('advance');await expect('Four paying');await expect('€40');await expect('€120');await snap('ceo');await sc(1);await act('advance');await expect('€180');await expect('€820');await expect('deferred');await sc(2);await act('advance');await expect('accepted team support');await tab('engineering');await expect('kept older workflows');await act('reset');await expect('Leave the review');
for(const w of [320,390,840,1216]){await p.setViewportSize({width:w,height:820});for(const [org,n] of [['engineering',4],['studio',3],['venture',3]]){await tab(org);await act('reset');for(let i=0;i<n;i++){await sc(i);await act('reset');await fit();await act(org==='studio'?'feedback':'advance');await fit();if(w===390&&i===0)await snap('small-'+org);await p.evaluate(()=>document.querySelectorAll('details').forEach(e=>e.open=true));await fit()}}}
assert.deepEqual(faults,[]);console.log('10 scenarios, two compatibility choices, replacement, recheck, failed deployment and retry, version changes, 2-party approval, budget arithmetic, reset and organization switching passed. Widths 320, 390, 840, 1216. No external requests or script errors.');
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
