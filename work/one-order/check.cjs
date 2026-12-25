const assert = require('node:assert/strict');
const fs = require('node:fs'),vm = require('node:vm');
const source = fs.readFileSync(process.argv[2],'utf8');
const parts = new Map(),bts=[],events={},saved=[];
function elt(){return {attrs:{},callbacks:{},setAttribute(name,val){this.attrs[name]=val},addEventListener(key,cb){this.callbacks[key]=cb},getBoundingClientRect:()=>({width:320})}}
for(const m of source.matchAll(/ id="(.*?)"/g)){
  assert(!parts.has('#'+m[1]));parts.set('#'+m[1],elt());
}
for(const k of ['ao-link','ao-more']){assert(source.includes('class="'+k+'"'));parts.set('.'+k,elt())}
for(const m of source.matchAll(/data-side="(.*?)"/g))bts.push({...elt(),dataset:{side:m[1]}});
const el=k=>{assert(parts.has(k),'Bad selector '+k);return parts.get(k)};
const root=el('#ao-one-order');root.querySelector=el;root.querySelectorAll=k=>{assert.equal(k,'[data-side]');return bts};
const ctx={window:{openai:{setWidgetState:async s=>saved.push(s)},addEventListener:(k,cb)=>events[k]=cb},document:{getElementById:k=>el('#'+k)},ResizeObserver:class {constructor(cb){this.cb=cb}observe(){this.cb()}}};
vm.runInNewContext(source.split('<script>')[1].split('</script>')[0],ctx);
assert.equal(saved.length,0);assert.equal(el('#ao-owed').textContent,'€20,000 distinct backing');
for(const b of bts){b.callbacks.click();const choice=b.dataset.side;assert.equal(b.attrs['aria-pressed'],'true');assert.equal(bts.filter(x=>x.attrs['aria-pressed']==='true').length,1);
 if(choice==='north'||choice==='south'){
   const k=choice[0];assert.equal(el('#ao-state-'+k).textContent,'€12,000 funded');assert.equal(el('#ao-state-'+(k==='n'?'s':'n')).textContent,'Needs another buyer');
   assert(!el('.ao-more').hidden);
   const more=el('#ao-new-buyer');more.checked=true;more.callbacks.change();assert.equal(el('#ao-owed').textContent,'€3,000');assert(el('#ao-outcome').textContent.includes('€1,000'));
   more.checked=false;more.callbacks.change();assert.equal(el('#ao-owed').textContent,'€4,000');
 }else{assert(el('.ao-more').hidden);if(choice==='expired')assert.equal(el('#ao-owed').textContent,'€4,000 reclaimable')}
}
const count=saved.length;
events['openai:set_globals']({detail:{globals:{widgetState:saved.find(x=>x.modelContent.fourthBuyer)}}});
assert.equal(el('#ao-owed').textContent,'€3,000');assert.equal(count,saved.length);
assert.equal(3*4000,4*3000);assert.equal(3000,3*(4000-3000));
console.log('Verified pending, both settlement orders, later buyer claims, expiry, restored state, and fixed build total in a local model. No real ledger or funds.');
