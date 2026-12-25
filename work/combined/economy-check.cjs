const {openBrowser,url}=require('../validation/probe.cjs'), assert=require('node:assert/strict');
const sharp=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
(async()=>{
 const b=await openBrowser(),p=await b.newPage({reducedMotion:'reduce'}),events=[],requests=[];
 try{
 await p.context().setOffline(true);p.setDefaultTimeout(2800);
 p.on('pageerror',e=>events.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 const loc=s=>p.locator(s),click=s=>loc(s).click(),src=url('outputs/autonomous-organizations.html');
 await p.goto(src);await p.evaluate(()=>document.fonts.ready);
 for(const width of [1440,390,320,901,960,1024,1101,1161,1280,840,768,620,455,360]){
   const height=width===390?844:width>840?930:760;
   await p.setViewportSize({width,height});await p.evaluate(()=>scrollTo(0,0));
   if(width<=900)await click('#menuToggle');
   await click('#siteNav a[href="#economy"]');await p.waitForFunction(()=>document.querySelector('#siteNav a[href="#economy"]').hasAttribute('aria-current'));
   const state=async(key)=>{
    assert.equal(await loc('#marketRound').getAttribute('data-state'),key);
    assert(await loc('#marketRound .scene-'+key).isVisible());
    assert.equal(await loc('#marketRound .market-scene g[class^=scene-]:visible').count(),1);
    assert.equal(await loc('#economy .market-steps [aria-pressed=true]').count(),1);
    let overs=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('#economy p,#economy button,#economy figure,#economy h3,#economy .market-copy,#economy .market-body,.topbar header .frame, #siteNav,footer .sources')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2).map(e=>[e.className,e.scrollWidth,e.clientWidth]));
    assert.deepEqual(overs,[],width+' '+key+' '+JSON.stringify(overs));
   };
   const shot=async(name,sel)=>{if(![1440,390,320].includes(width))return;
     const node=loc(sel);
     await sharp(await node.screenshot()).resize({width:Math.min(width,1150),withoutEnlargement:true}).toFile('work/combined/'+name+'-'+width+'.png')};
   await state('signal');await shot('market','#economy');
   await click('#marketNext');await state('hosted');assert((await loc('#marketBrief').innerText()).includes('without enough'));
   await click('#marketChoice button:last-child');await state('local');
   await click('#marketChoice button:first-child');await state('hosted');
   await click('#marketNext');await state('local');await shot('local','#marketRound');
   await click('#marketNext');await state('award');await click('#marketBack');await state('local');
   await click('#marketNext');await click('#marketNext');await state('fourth');
   assert((await loc('#marketText').innerText()).includes('€1,000'));await shot('rebate','#marketRound');
   await click('#marketNext');await state('signal');
   for(const [i,s] of ['signal','hosted','award','fourth'].entries()){await click('#economy [data-choice="'+i+'"]');await state(s)}
   for(const details of await loc('#economy details').all()){await details.locator('summary').click();assert(await details.locator('p').isVisible());await details.locator('summary').click()}
   await click('#economy [data-choice="0"]');console.log(width,'passed');
 }
 await p.setViewportSize({width:1230,height:940});await p.emulateMedia({media:'print'});
 assert.equal(await loc('article.sheet').count(),3);assert(await loc('.market-plate .scene-fourth').isVisible());
 assert(await loc('.print-market').evaluate(e=>e.scrollHeight<=e.clientHeight+1));
 assert.deepEqual(events,[]);assert.deepEqual(requests,[]);
 console.log('All illustrated outcomes, direct steps, two versions of the offer, replay, recovery details, print size and offline checks passed.');
 }finally{await b.close()}
})().catch(err=>{console.error(err.stack.slice(0,850));process.exitCode=1});
