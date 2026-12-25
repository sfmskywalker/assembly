const {openBrowser,url}=require('../validation/probe.cjs'), assert=require('node:assert/strict');
const out='work/combined/regression-platform/';
(async()=>{const browser=await openBrowser(),p=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce'});try{
 const requests=[],failures=[];
 p.on('pageerror',e=>failures.push(e.message.slice(0,200)));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url().slice(0,125))});
 p.on('console',e=>{if(e.type()==='error')failures.push(e.text().slice(0,160))});
 p.setDefaultTimeout(2800);
 await p.context().setOffline(true);await p.goto(url('outputs/autonomous-organizations.html'));await p.evaluate(()=>document.fonts.ready);
 const $=s=>p.locator(s);
 assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('[id]')].map(e=>e.id).filter((s,i,a)=>i!==a.indexOf(s))),[]);
 assert.equal(await $('main .features article').count(),6);
 assert.deepEqual(await p.evaluate(()=>Array.from(document.querySelectorAll('a[href^="#"]')).map(a=>a.hash).filter(h=>!document.getElementById(h.slice(1)))),[]);
 const trials=await p.evaluate(()=>{
  let count=0;const controls=Array.from(document.querySelectorAll('select'));
  const opts=controls.map(sel=>Array.from(sel.options,o=>o.value));
  for (const o of opts[0])for(const c of opts[1])for(const pr of opts[2])for(const b of opts[3]){
    controls.forEach((s,i)=>s.value=[o,c,pr,b][i]);controls[3].dispatchEvent(new Event('change',{bubbles:true}));
    const h=document.querySelector('#result h3').textContent, m=pr==='inherit'?o:pr, requires=c==='approve';
    const expected=c==='deny'?/prohibited/:b==='no'?/Hold this/:m==='reserved'?(requires?/owner chooses/:/owner decides/):m==='approve'?(requires?/both approvals/:/internal approval/):m==='consult'?(requires?/Consult, then/:/Consult first/):(requires?/Ask the client/:/can proceed/);
    if(!expected.test(h))throw Error([o,c,pr,b,h].join(' / '));
    count++;
  }
  return count;
 });assert.equal(trials,120);
 await $('#reset').click();await p.waitForFunction(()=>document.querySelector('#result h3').textContent==='Ask the client.');
 await $('#client').selectOption('none');assert.equal(await $('#result h3').innerText(),'The team can proceed.');
 await $('#project').selectOption('inherit');assert.equal(await $('#result h3').innerText(),'Consult first.');
 await $('#reset').click();
 await $('#prev').click();assert.equal(await $('#inspect h2').innerText(),'What survives a change?');await $('#nextLayer').click();
 await $('#architecture [data-layer="0"]').focus();await p.keyboard.press('ArrowDown');assert.equal(await $('#inspect h2').innerText(),'Who acts next?');
 const widths=[1440,1280,1024,900,841,820,768,650,600,430,390,375,350,320],warnings=[];
 for(const w of widths){
   const h=w<=600?844:w<=1280?768:925;
   await p.setViewportSize({width:w,height:h});
   for(let i=0;i<4;i++){
     await $('#architecture [data-layer="'+i+'"]').click();
     assert.equal(await $('#architecture [data-plate="'+i+'"].hot').count(),1);
     assert.equal(await $('#architecture [aria-pressed=true]').count(),1);
     assert.equal(await $('#counter').innerText(),'0'+(i+1)+' / 04');
   }
   await $('#architecture [data-plate="0"]').click({position:await $('#architecture [data-plate="0"]').evaluate(el=>({x:el.getBoundingClientRect().width*.46,y:el.getBoundingClientRect().height*.45}))});
   assert.equal(await $('#architecture [aria-pressed=true]').getAttribute('data-layer'),'0');
   await $('#openMap').click();assert(await $('#system').isVisible());assert(await $('#dismiss').evaluate(b=>b===document.activeElement));
   let state=await $('#system').evaluate(el=>[el.clientWidth,el.scrollWidth,el.clientHeight,el.scrollHeight]);
   if(state[1]>state[0]+1)warnings.push([w,'map',state]);
   if([1440,390,768,320,1280].includes(w))await p.screenshot({path:out+'dialog-'+w+'.png'});
   if(w>650)await p.keyboard.press('Escape');else await $('#dismiss').click();
   await p.waitForFunction(()=>document.activeElement===document.querySelector('#openMap'));
   assert(!(await $('#system').isVisible()));
   for(const i of [1,2,0]){
    const pick=' [data-choice="'+i+'"]';
    await $('#collaboration'+pick).click();assert(await $('#collaboration [data-path="'+i+'"]').isVisible());
    assert(await $('#collaboration [data-sequence="'+i+'"]').isVisible());
    const bad=await p.evaluate(()=>Array.from(document.querySelectorAll('main .timeline:not([hidden]) .shaft span')).filter(el=>el.offsetHeight>33||el.scrollWidth>el.clientWidth+1).map(el=>el.textContent));
    if(bad.length) warnings.push([w,'arrows',i,bad]);
    if([1440,390].includes(w)&&i===1)await $('.collab-grid').screenshot({path:out+'replacement-'+w+'.png'});
    await $('#trust'+pick).click();assert(await $('#trust [data-method="'+i+'"]').isVisible());assert.equal(await $('#trust [data-method]:visible').count(),1);
    if(w===1440&&i===2)await $('#trust').screenshot({path:out+'midnight.png'});
    const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    if(overflow>1)warnings.push([w,'page',i,overflow]);
   }
   const layout=await p.evaluate(()=>{
    let issues=[];const partRects=Array.from(document.querySelectorAll('main .part')).map(e=>e.getBoundingClientRect());partRects.forEach((r,i)=>{if(r.right>innerWidth||i>0&&partRects[i-1].bottom>r.top+1)issues.push(['label',i]);});
    const ctx=document.createElement('canvas').getContext('2d');
    for(let s of document.querySelectorAll('select')){let css=getComputedStyle(s);ctx.font=css.fontWeight+' '+css.fontSize+' '+css.fontFamily;let widest=Math.max(...Array.from(s.options,o=>ctx.measureText(o.label).width));if(widest>s.clientWidth-parseFloat(css.paddingLeft)-19)issues.push([s.id,Math.round(widest),s.clientWidth]);}
    for(let el of document.querySelectorAll('main h1,main h2,main button,main p,main .actor,.partname,main .source'))if(el.clientWidth&&el.scrollWidth>el.clientWidth+3)issues.push([el.className,el.textContent.slice(0,35),el.scrollWidth-el.clientWidth]);
    return issues;
   });if(layout.length)warnings.push([w,layout]);
 }
 console.log('Policy outcomes checked',trials,'viewport widths',widths.length,'unexpected network',requests,'errors',failures,'layout notes',JSON.stringify(warnings).slice(0,1400));
 assert.deepEqual(requests,[]);assert.deepEqual(failures,[]);assert.equal(warnings.length,0);
}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,600),e.stack.split('\n').filter(t=>t.includes('check.cjs')).join('').slice(0,200));process.exitCode=1});
