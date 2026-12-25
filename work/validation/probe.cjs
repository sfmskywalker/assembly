const {chromium}=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path');
const executablePath='/Users/sipke/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell';
const openBrowser=()=>chromium.launch({executablePath,headless:true});
module.exports={chromium,executablePath,openBrowser,url:(file)=>pathToFileURL(resolve(file)).href};
if(require.main===module) (async()=>{
const b=await openBrowser(),p=await b.newPage();
try{
await p.goto(module.exports.url(process.argv[2]||'work/validation/original.html'));p.setDefaultTimeout(2500);
const settled=()=>p.waitForFunction(()=>typeof busy==='undefined'||!busy);
const btn=async a=>p.locator('[data-act="'+a+'"]').click().then(settled),sc=i=>p.selectOption('#scenario',String(i)).then(settled),tab=t=>p.locator('[data-org='+t+']').click().then(settled),read=sel=>p.locator(sel).textContent();
await sc(3);await btn('advance');await btn('once');console.log("Closed exception:",await read('h1'));await sc(1);await sc(3);console.log("After switching examples:",await read('h1'));
await tab('studio');await sc(1);await btn('approve');console.log('After one approval:',await read('main .status'));await p.selectOption('#take','1').then(settled);console.log('New take:',await read('main .status'));await btn('approve');await btn('lead');console.log('Evidence of two previous takes:',await read('details:first-child'));await btn('feedback');console.log('Revision history:',await read('details:first-child'));await p.reload();console.log('Reload:',await read('h1'));await tab('studio');await sc(1);console.log('Trailer after reload:',await read('main .status'));
} finally {await b.close()}
})()
