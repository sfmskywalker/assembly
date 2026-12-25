const {openBrowser,url}=require('./probe.cjs'), assert=require('node:assert/strict');
(async()=>{const b=await openBrowser(),p=await b.newPage({viewport:{width:1170,height:840}}),link=url('outputs/continuity.html');
try{
 p.setDefaultTimeout(2300);const act=async selector=>{await p.locator(selector).click();await p.waitForFunction(()=>!busy)};
 await p.goto(link);await act('[data-event=next]');await p.goto(link+'#funding');await p.reload();await act('[data-event=pledge]');
 assert.equal(await p.locator('h1').innerText(),'Enough for now.');assert((await p.locator('.event').innerText()).includes('Case 6 of 6'));assert((await p.locator('aside').innerText()).includes('Check at cutoff'));await p.screenshot({path:'work/validation/funding.png',fullPage:true});
 await p.goto(link+'#specialist');await p.waitForFunction(()=>tab===4);await act('[data-event=swap]');await p.locator('.terms summary').click();await p.screenshot({path:'work/validation/specialist.png',fullPage:true});
 await act('[data-tab="5"]');await p.reload();assert.equal(await p.locator('h1').innerText(),'Enough for now.');
 assert.equal(await p.locator('#update-warning').isVisible(),false);await act('[data-tab="0"]');assert.equal(await p.locator('h1').innerText(),'A report is overdue.');console.log('Direct links and restored individual case histories passed.');
}finally{await b.close()}})().catch(e=>{console.error(e.message.slice(0,320));process.exit(1)});
