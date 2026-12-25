const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const model=fs.readFileSync('work/validation/model.js','utf8');
assert(fs.readFileSync('outputs/continuity.html','utf8').includes(model));
const ui=fs.readFileSync('work/validation/case-ui.js','utf8');
assert(fs.readFileSync('outputs/continuity.html','utf8').includes(ui));
const presentation=ui.slice(ui.indexOf('function line('),ui.indexOf('function paint('));
const scope={};vm.runInNewContext(model+presentation+';this.subject={cases,options,applyEvent,fromLog,startCase,free,view}',scope);
const {cases,options,applyEvent:act,fromLog:run,startCase,free}=scope.subject;
const key=JSON.stringify,eq=(a,b)=>assert.equal(key(a),key(b));
const count=[];
for(let i=0;i<cases.length;i++){
 const visited=new Map(),queue=[[startCase(i),[]]];let edges=0,guards=0,limit=0;
 while(queue.length){
   const [v,log]=queue.shift();if(visited.has(key(v)))continue;
   visited.set(key(v),log);eq(run(i,JSON.parse(key(log))),v);
   const cmds=options(i,v);
   const screen=scope.subject.view(i,v);
   assert(!/(undefined|NaN|\[object Object\])/.test(screen));
   assert(screen.includes('<h1')&&screen.includes('<aside'));
   if(i===0&&v.delivery[v.m]!==null)assert(!screen.includes('is still open.'));
   if(i===1&&v.held)assert(!screen.includes('needs a separate grant'));
   if(i===5&&v.source==='live'&&v.result==='open')assert(screen.includes('Check at cutoff'));
   assert.equal(new Set(cmds.map(c=>c.code)).size,cmds.length);
   if(i===0){
    assert.equal(v.delivery.length,3+Number(v.next));assert.equal(v.delivery[0],0);
    v.delivery.forEach((value,k)=>{if(value!==null)assert(value>=k&&value<=v.m)});
    eq(act(0,v,'repeat'),v);
    if(v.pause)eq(act(0,v,'renew'),v);
   }else if(i===1){
    assert(v.sends===1||v.sends===2);
    if(v.verified||v.cleared)assert(v.held&&v.receipt==='found'&&v.owner==='Noor');
    if(v.receipt!=='absent'||!v.held)eq(act(i,v,'retry'),v);
    if(v.owner!=='Mira')eq(act(i,v,'stale'),v);
    eq(act(i,v,'self'),v);
   }else if(i===2){
    const costs=700+(v.catalog==='open'?0:180)+(v.recording==='open'?0:200);
    assert(costs<=1000);assert.equal(free(v),1000-costs);
    for(const k of ['catalog','recording']){
      assert.equal(act(2,v,'expire-'+k+'-'+v.seq[k])[k],v[k]);
      if(v.seq[k]>1)for(const kind of ['accept','decline','send','release'])eq(act(2,v,kind+'-'+k+'-'+(v.seq[k]-1)),v);
    }
   }else if(i===3){
    assert.equal(v.open,'v1');assert.equal(v.current==='v2',v.trial==='active');
    if(v.current==='v2')assert(log.includes('hypothesis')&&log.includes('trial')&&log.includes('good')&&log.includes('adopt'));
    if(v.trial==='rolled back'||v.trial==='failed')assert(v.late&&v.current==='v1');
    eq(act(i,v,'unsafe'),v);eq(act(i,v,'publish'),v);
   }else if(i===5){
    const enough=v.earlier&&v.extra==='firm';
    if(v.result==='activated')assert(enough&&v.source!=='unresolved');
    if(v.result!=='open')assert.equal(cmds.length,0);
    if(v.source==='unresolved')eq(act(i,v,'start'),v);
    eq(act(i,v,'early-start'),v);eq(act(i,v,'duplicate'),v);
    if(v.source!=='live'){eq(act(i,v,'withdraw'),v);eq(act(i,v,'pledge'),v)}
   }else{
    if(v.proof!=='none'||v.settled!=='none')assert(v.offer==='funded');
    if(v.settled!=='none')assert(['accepted','eligible','award','refund'].includes(v.proof));
    if(['received','missing','disputed','uncertain'].includes(v.proof))eq(act(i,v,'submit-1'),v);
    if(v.attempt>1){eq(act(i,v,'confirm-1'),v);eq(act(i,v,'failed-1'),v)}
    if(v.settled==='confirmed')assert.equal(cmds.length,0);
    if(v.settled==='pending')eq(act(i,v,'submit-'+v.attempt),v);
    if(v.offer==='questioned')eq(act(i,v,'fund'),v);
   }
   for(const a of cmds){
    const copy=key(v),w=act(i,v,a.code);
    assert.equal(key(v),copy);
    if(a.reason){guards++;eq(w,v);continue;}
    if((i===2&&Math.max(w.seq.catalog,w.seq.recording)>2)||(i===4&&w.attempt>2)){limit++;continue}
    if(i===0){assert(w.m>=v.m);v.delivery.forEach((value,k)=>{if(value!==null)assert.equal(value,w.delivery[k])});if(a.code==='next')eq(w.delivery,v.delivery)}
    if(i===1&&w.sends>v.sends)assert(v.receipt==='absent'&&v.held&&a.code==='retry');
    if(i===2){
      if(a.code.startsWith('accept-'))assert.equal(free(w),free(v));
      if(a.code.startsWith('hold-'))assert(free(w)<free(v));
      if(a.code.startsWith('send-'))assert(free(w)===free(v));
      eq(act(i,w,a.code),w);
    }
    if(i===3&&(a.code==='replay'||a.code==='hypothesis'))assert.equal(w.current,v.current);
    if(i===4){
      if(a.code==='replace'){assert.equal(w.offer,v.offer);assert.equal(w.proof,v.proof);assert.equal(w.settled,v.settled)}
      if(a.code==='window')assert.equal(w.settled,'none');
      if(a.code==='substitute')assert(w.alternate&&w.proof==='disputed'&&w.settled==='none');
      if(v.proof==='missing')assert(['file','contest','replace'].includes(a.code)&&w.settled==='none');
      if(w.settled==='confirmed')assert(v.settled==='pending'&&a.code==='confirm-'+v.attempt);
      if(v.proof==='disputed')assert(['award','refund','replace','substitute'].includes(a.code));
    }
    if(i===5){
      if(a.code==='close'||a.code==='finish')assert.equal(w.result,(v.earlier&&v.extra==='firm')?'activated':'released');
      if(w.result==='activated')assert(a.code==='close'||a.code==='finish');
      if(a.code==='reject')assert.equal(w.result,'released');
    }
    edges++;queue.push([w,log.concat(a.code)]);
   }
 }
 count.push({case:cases[i],states:visited.size,events:edges,blocked:guards,beyondBound:limit});
}
const traces=[
 [5,'interest duplicate close',{result:'released'}],
 [5,'pledge withdraw duplicate close',{result:'released'}],
 [5,'pledge withdraw restore-pledge close withdraw',{result:'activated'}],
 [5,'pledge conflict start close',{source:'unresolved',result:'open'}],
 [5,'pledge conflict withdraw restore finish',{result:'activated'}],
 [5,'pledge conflict reject',{result:'released'}],
 [4,'swap verify fund replace missing file dispute substitute window award submit-1 confirm-1',{alternate:true,proof:'award',settled:'confirmed'}],
 [4,'verify fund missing auto-refund window submit-1',{proof:'missing',settled:'none'}],
 [4,'verify fund missing contest substitute refund submit-1 confirm-1',{proof:'refund',settled:'confirmed'}],
 [0,'pause next next deliver2 deliver1 resume renew deliver3',{delivery:[0,3,3,3],next:true}],
 [0,'next deliver2 repeat deliver1 repeat',{delivery:[0,2,2]}],
 [1,'leave found assign grant return review',{sends:1,verified:true}],
 [1,'leave assign grant absent retry retry return self review',{sends:2,verified:true}],
 [2,'hold-catalog-1 hold-recording-1 send-catalog-1 expire-catalog-1',{catalog:'unknown',recording:'open'}],
 [2,'hold-recording-1 hold-catalog-1 send-recording-1 accept-recording-1',{recording:'committed',catalog:'open'}],
 [2,'hold-catalog-1 send-catalog-1 decline-catalog-1 hold-catalog-2 send-catalog-2 accept-catalog-1',{catalog:'unknown'}],
 [3,'replay hypothesis trial good adopt regress recover',{trial:'recovered',current:'v1',open:'v1'}],
 [3,'replay hypothesis trial bad adopt',{trial:'failed',late:true}],
 [4,'verify fund replace receipt window submit-1 confirm-1',{proof:'eligible',settled:'confirmed',retired:true}],
 [4,'swap verify fund receipt dispute window refund submit-1 confirm-1',{proof:'refund',settled:'confirmed'}],
 [4,'verify fund receipt incomplete window submit-1',{proof:'uncertain',settled:'none'}],
 [4,'verify fund receipt accept submit-1 failed-1 submit-2 confirm-1',{settled:'pending',attempt:2}],
 [4,'swap verify lapse fund receipt window',{offer:'questioned',proof:'none'}]
];
for(const [i,actions,want] of traces){const v=run(i,actions.split(' '));for(const [k,val] of Object.entries(want))eq(v[k],val)}
console.table(count);console.log(traces.length,'directed histories passed');
fs.writeFileSync('work/validation/results.json',JSON.stringify({count,traces},null,2));
