const {openBrowser,url}=require('../validation/probe.cjs'), assert=require('node:assert/strict'), evidence=require('./evidence.json');
(async()=>{
const browser=await openBrowser(),p=await browser.newPage(), errors=[];
try {
p.setDefaultTimeout(4000);
await p.context().setOffline(true); p.on('pageerror',e=>errors.push(String(e)));
const report=url('../../outputs/fund-an-elsa-feature.html');
await p.goto(report);await p.evaluate(()=>document.fonts.ready);
assert.equal(await p.locator('details.feature').count(),5);
assert.equal(await p.locator('.cite').count(),13);
assert.deepEqual(await p.locator('.cite a').evaluateAll(a=>a.map(x=>x.href)),evidence.items.flatMap(x=>x.sources.map(t=>t.link)));
for(const x of evidence.items)assert.equal(new Set(x.sources.map(t=>t.name.toLowerCase())).size,x.sources.length);
const links=await p.locator('a').evaluateAll(a=>a.map(x=>x.href));
console.log('links',links.length);assert(links.every(l=>l.startsWith('https://github.com/elsa-workflows/')));
for(const width of [320,390,768,1120,1280]){
 await p.setViewportSize({width,height:width>400?1030:844});
 const noScroll=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
 await noScroll();
 if([390,1120].includes(width)) await p.screenshot({path:'proof-'+width+'.png'});
 await p.locator('#toggle').click(); assert.equal(await p.locator('details[open]').count(),7);await noScroll();
 if(width===1120)await p.locator('#feature-1').screenshot({path:'proof-detail.png'});
 await p.locator('#toggle').click(); assert.equal(await p.locator('details[open]').count(),0);
 await p.locator('#feature-3 summary').click();assert.equal(await p.locator('details[open]').count(),1);
 await p.locator('#feature-3 summary').press('Enter');assert.equal(await p.locator('details[open]').count(),0);
 await p.evaluate(()=>scrollTo(0,0)); console.log('verified width',width)
}
await p.goto(report+'#feature-4');await p.waitForSelector('#feature-4[open]');assert.deepEqual(errors,[]);
}finally {await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});
