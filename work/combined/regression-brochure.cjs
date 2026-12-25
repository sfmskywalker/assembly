const {openBrowser,url}=require('../validation/probe.cjs'), assert=require('node:assert/strict');
const sharp=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
(async()=>{let b=await openBrowser(),p=await b.newPage({reducedMotion:'reduce'}),problems=[],net=[];
const checkFit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('dialog[open]')].every(d=>d.scrollWidth<=d.clientWidth+1)),'overflow at '+p.viewportSize().width);
const shot=async n=>p.screenshot({path:'work/combined/regression-brochure/'+n+'.png'});
try{p.setDefaultTimeout(4000);p.on('pageerror',e=>problems.push(e.message.slice(0,200)));p.on('console',e=>{if(e.type()==='error')problems.push(e.text().slice(0,180))});p.on('request',r=>{if(!/^(data:|file:)/.test(r.url()))net.push(r.url().slice(0,60))});
await p.context().setOffline(true);await p.goto(url('outputs/autonomous-organizations.html'));await p.evaluate(()=>document.fonts.ready);
assert(await p.evaluate(()=>[...document.fonts].every(f=>f.status==='loaded')));
await p.waitForFunction(()=>document.querySelector('#sea').duration===17);
for(const [width,height] of [[1440,855],[1280,720],[1024,780],[820,960],[768,900],[700,400],[430,885],[390,844],[375,664],[320,640]]){
 await p.setViewportSize({width,height});await p.evaluate(()=>scrollTo(0,0));await checkFit();
 if(width===1440||width===390||width===768||width===320)await shot('start-'+width);
 await p.click('#watch');await p.waitForFunction(()=>document.querySelector('#sea').currentTime>.17);await p.click('#toggle');assert(await p.evaluate(()=>document.querySelector('#sea').paused));await checkFit();
 await p.click('#volume');assert(await p.evaluate(()=>document.querySelector('#sea').muted));await p.click('#volume');
 if(width===1440||width===390)await shot('cave-'+width);
 await p.locator('#bar').evaluate(el=>{el.value='10';el.dispatchEvent(new Event('input',{bubbles:true}))});
 await p.waitForSelector('#scene.coast');if(width===390||width===1440)await shot('opening-'+width);
 await p.click('#next');await p.waitForSelector('#story[open]');await checkFit();
 if(width===1440||width===390)await shot('story-'+width);
 assert((await p.locator('#storyTitle').innerText()).includes('designer'));
 const order=['studio','app','press','concert','engineering','venture'];
 const titles=['designer','first loaf','bag twice','last train','wait','berth'];
 assert.deepEqual(await p.locator('[data-story]').evaluateAll(ls=>ls.map(b=>b.dataset.story)), order);
 for(let i=1;i<order.length;i++){
   await p.click('#more');await checkFit();assert((await p.locator('#storyTitle').innerText()).includes(titles[i]));
   assert((await p.locator('#storyLabel').innerText()).includes((i+1)+' / 6'));
   if([1,2,3].includes(i)&&[1440,390].includes(width))await shot('story-'+order[i]+'-'+width);
   if(i===1){
     assert(await p.locator('#storyArt.today').count()===1);
     await p.click('#timeSwitch');await checkFit();assert.equal(await p.locator('#storyArt.today').count(),0);
     assert((await p.locator('#storyTitle').innerText()).includes('tram driver'));
     if([1440,390].includes(width))await shot('story-past-'+width);
     await p.click('#timeSwitch');assert.equal(await p.locator('#storyArt.today').count(),1);
   }else assert(await p.isHidden('#timeSwitch'));
   if(i===2){await p.click('#previous');assert((await p.locator('#storyTitle').innerText()).includes('first loaf'));await p.click('#more')}
 }
 await p.click('#more');assert.equal(await p.locator('dialog[open]').count(),0);
 for(const id of order){await p.click('[data-story='+id+']');await p.keyboard.press('Escape');assert(await p.evaluate(id=>document.activeElement.dataset.story===id,id))}
 await p.click('#example-app .visual');assert((await p.locator('#storyTitle').innerText()).includes('first loaf'));await p.click('#story .dismiss');
 const gallery=p.locator('.stories');
 if(width===1440||width===768||width===390)await gallery.screenshot({path:'work/combined/regression-brochure/gallery-'+width+'.png'});
 await p.click('.back');await p.click('#watch');await p.keyboard.press('Escape');assert(await p.evaluate(()=>document.querySelector('#sea').paused&&document.activeElement.id==='watch'));
 console.log('Checked',width,height);
}
await p.setViewportSize({width:1280,height:800});
await p.click('#watch');await p.waitForFunction(()=>document.querySelector('#toggle').getAttribute('aria-label')==='Replay',{},{timeout:20000});assert(await p.evaluate(()=>document.querySelector('#sea').ended||document.querySelector('#sea').currentTime>16.9));
await p.click('#toggle');await p.waitForFunction(()=>document.querySelector('#sea').currentTime<.9&&!document.querySelector('#sea').paused);await p.click('#movie .dismiss');
assert.deepEqual(problems,[]);assert.deepEqual(net,[]);console.log('Audio end and restart, mute, pause, seek, modal navigation, scroll, no overflow, no runtime errors and no network requests passed.');
}finally{console.log(problems,net);await b.close()}})().catch(e=>{console.error(e.message.slice(0,650));process.exitCode=1});
