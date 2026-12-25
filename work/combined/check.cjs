const {openBrowser,url}=require('../validation/probe.cjs'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const src='outputs/autonomous-organizations.html',tmp=fs.mkdtempSync(path.join(os.tmpdir(),'partner-proof-')),copy=path.join(tmp,'Proposal for Joey and Redmer.html');
fs.copyFileSync(src,copy);
(async()=>{
 const browser=await openBrowser(),p=await browser.newPage({reducedMotion:'reduce'}),events=[],requests=[];
 try{
  await p.context().setOffline(true);
  p.on('request',r=>{if(!r.url().startsWith('data:'))requests.push(r.url().split('#')[0])});
  p.on('console',m=>{if(m.type()==='error')events.push(m.text().slice(0,200))});
  p.on('pageerror',e=>events.push(e.message.slice(0,180)));
  p.setDefaultTimeout(3200);
  await p.goto(url(copy));await p.evaluate(()=>document.fonts.ready);
  const el=s=>p.locator(s);
  assert.equal(await el('main').count(),1);assert.equal(await el('h1').count(),1);
  assert(await el('#invitation .small').innerText().then(s=>s.toLowerCase().includes('joey & redmer')));
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('use[href^="#"],a[href^="#"],[aria-controls],[aria-labelledby]')].flatMap(e=>{
    const ids=(e.getAttribute('aria-controls')||e.getAttribute('aria-labelledby')||e.getAttribute('href').slice(1)).split(/\s+/);
    return ids.filter(id=>!document.getElementById(id));
  })),[]);
  assert.equal(await p.evaluate(async()=>{
    const css=getComputedStyle(document.querySelector('#vision'));
    const images=['coast','cave','desk','port','today','phone','press','concert'].map(k=>{const img=new Image();img.src=css.getPropertyValue('--'+k).trim().replace(/^url\(['"]?/,'').replace(/['"]?\)$/,'');return img});
    await Promise.all(images.map(i=>i.decode()));
    return images.filter(i=>i.naturalWidth>300&&i.naturalHeight>300).length;
  }),8);
  const cases={studio:['architecture','3'],app:['architecture','0'],press:['autonomy','Ask the client.'],concert:['autonomy','The team can proceed.'],engineering:['collaboration','1'],venture:['economy','0']};
  const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.querySelectorAll('dialog[open],.topbar header .frame,#siteNav,#sectionIndex,#storyContext')].every(e=>e.scrollWidth<=e.clientWidth+1)));
  for(const [w,h] of [[1440,900],[901,740],[820,960],[390,844],[320,640]]){
   await p.setViewportSize({width:w,height:h});
   await p.evaluate(()=>scrollTo(0,0));await fit();
   const trigger=w<=900?'#menuToggle':'#platformToggle';
   await el(trigger).click();await fit();await p.keyboard.press('Escape');
   assert.equal(await el(trigger).getAttribute('aria-expanded'),'false');
   for(const id of ['architecture','capabilities','collaboration','autonomy','connections','trust']){
     await el(trigger).click();await el('#sectionIndex a[href="#'+id+'"]').click();
     await p.waitForFunction(k=>location.hash==='#'+k,id);
     assert.equal(await el(trigger).getAttribute('aria-expanded'),'false');
     const delta=await el('#'+id).evaluate(e=>e.getBoundingClientRect().top-document.querySelector('.topbar').getBoundingClientRect().bottom);
     assert(Math.abs(delta)<3,[id,delta,w].join(' '));
   }
   if(w<=900)await el(trigger).click();
   await el('#siteNav a[href="#invitation"]').click();
   assert(await el('#inviteTitle').evaluate(e=>e.getBoundingClientRect().top>document.querySelector('.topbar').offsetHeight-3));
   for(const [key,[section,expected]] of Object.entries(cases)){
     await el('[data-story='+key+']').click();
     assert.equal(await el('#story').getAttribute('data-key'),key);
     await el('#storyLink').click();await p.waitForFunction(()=>!document.querySelector('#storyContext').hidden);
     assert.equal(await el('dialog[open]').count(),0);
     assert.equal(await el('#storyContext').evaluate(e=>e.nextElementSibling.id),section);
     const state=section==='architecture'?await el('#architecture [data-layer][aria-pressed=true]').getAttribute('data-layer'):section==='autonomy'?await el('#result h3').innerText():await el('#'+section+' .switch [aria-pressed=true]').getAttribute('data-choice');
     assert.equal(state,expected);
     if(key==='concert'){await el('#budget').selectOption('no');assert.equal(await el('#result h3').innerText(),'Hold this commitment.')}
     await fit();await el('#returnStory').click();assert.equal(await el('#story[open]').getAttribute('data-key'),key);
     await p.keyboard.press('Escape');assert(await el('#storyContext').isHidden());
   }
   await el('.back').click();assert(await p.evaluate(()=>scrollY<2));
   console.log(w,'navigation, 6 contextual links and 6 returns passed.');
  }
  await p.emulateMedia({reducedMotion:'no-preference'});await p.setViewportSize({width:1280,height:840});
  await el('[data-story=engineering]').click();await el('#storyLink').click();
  await p.waitForFunction(()=>Math.abs(document.querySelector('#storyContext').getBoundingClientRect().top-document.querySelector('.topbar').offsetHeight)<2);
  await p.waitForTimeout(100);
  await el('#returnStory').click();assert(await el('#story[open]').isVisible());await p.keyboard.press('Escape');
  assert.deepEqual(events,[]);assert.deepEqual([...new Set(requests)],[url(copy)]);
  console.log('Offline copy opened in an empty directory, all 8 images decoded, no other files or network requests, no console or page errors.');
 }finally{await browser.close();fs.rmSync(tmp,{recursive:true,force:true})}
})().catch(err=>{console.error(err.message.slice(0,400),err.stack.split('\n').filter(l=>l.includes('check.cjs')).join('').slice(0,240));process.exitCode=1});
