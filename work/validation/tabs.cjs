const {openBrowser,url}=require('./probe.cjs'), assert=require('node:assert/strict');
(async()=>{
 const b=await openBrowser(),ctx=await b.newContext(),errors=[];
 try{
  const open=async(file='continuity')=>{let p=await ctx.newPage();p.on('pageerror',err=>errors.push(err.message));p.setDefaultTimeout(2500);await p.goto(url('outputs/'+file+'.html'));return p};
  const settled=async p=>p.waitForFunction(()=>!busy);
  const click=async(p,id)=>{await p.locator(id).click();await settled(p)};
  const select=async(p,id,n)=>{await p.selectOption(id,String(n));await settled(p)};
  const stale=p=>p.locator('#update-warning').isVisible();
  const a=await open();await click(a,'[data-tab="2"]');const c=await open();
  const catalog='[data-event="hold-catalog-1"]',studio='[data-event="hold-recording-1"]';
  await click(a,catalog);await click(c,studio);
  assert(await stale(c));await a.reload();assert((await a.locator('aside').innerText()).includes('€120 still available'));
  await click(a,'#reset');await c.reload();
  await Promise.all([click(a,catalog),click(c,studio)]);
  assert.notEqual(await stale(a),await stale(c));
  await a.reload();await c.reload();
  const result=await a.locator('aside').innerText();
  assert(/€(120|100) still available/.test(result));assert.equal(result,await c.locator('aside').innerText());
  console.log('Late and simultaneous reservation requests retained one hold and warned the second tab.');
  const d=await open('walkthrough');await click(d,'[data-org=studio]');await select(d,'#scenario',1);const e=await open('walkthrough');
  await click(d,'[data-act=lead]');await select(d,'#take',1);await click(e,'[data-act=approve]');
  assert(await stale(e));await d.reload();assert.deepEqual(await d.evaluate(()=>[s().take,s().approval,s().past]),[1,0,[[0,2]]]);
  console.log('Late approval did not transfer to the new take. Prior lead review retained.');
  await click(d,'[data-org=engineering]');await click(d,'[data-act=advance]');await click(e,'[data-act=lead]');await d.reload();
  assert.deepEqual(await d.evaluate(()=>[state.engineering[0].step,state.studio[1].approval]),[1,2]);
  assert.deepEqual(errors,[]);console.log('Concurrent edits to different cases coexisted.');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});
