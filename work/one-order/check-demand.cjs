const assert=require('node:assert/strict'), vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync(process.argv[2],'utf8'),ids=new Map(),events={},saved=[];
for(const [,id] of src.matchAll(/ id="([^"]+)"/g)){assert(!ids.has(id));ids.set(id,{dataset:{},addEventListener(evt,f){this[evt]=f}})}
const el=id=>{assert(ids.has(id),id);return ids.get(id)};
for(const [,id,html] of src.matchAll(/<select[^>]+id="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g))el(id).options=[...html.matchAll(/value="([^"]+)"/g)].map(([,value])=>({value}));
el('ao-demand-views').querySelector=q=>el(q.slice(1));
const window={addEventListener:(evt,handler)=>events[evt]=handler,openai:{setWidgetState:async s=>saved.push(s)}};
vm.runInNewContext(src.split('<script>')[1].split('</script>')[0],{document:{getElementById:el},window});
assert.equal(saved.length,0);
const role=el('dv-role'),offer=el('dv-case');
const vals=()=>[0,1,2].map(i=>el('dv-v'+i).textContent);
assert.equal(role.value,'ceo');assert.equal(offer.value,'local');
const results=new Set();
for(const scene of offer.options){offer.value=scene.value;offer.change();
 for(const opt of role.options){role.value=opt.value;role.change();
 const view=vals();assert(view.every(Boolean));results.add(view.join(' '));
 if(role.value==='ceo')assert(!/buyer c|€4,000|A and B|workflow|another team/i.test(view.join(' ')));
 if(role.value==='verifier')assert(!/inside our environment/.test(view.join(' ')));
 if(role.value==='buyer'&&offer.value==='hosted')assert(view[0].includes('No reply'));
 }}
assert.equal(results.size,9);assert.equal(saved.length,12);
events['openai:set_globals']({detail:{globals:{widgetState:{modelContent:{view:'buyer',round:'taken'}}}}});
assert(vals()[0].includes('approved team'));assert.equal(saved.length,12);
console.log('Nine simulated viewpoints and saved-view restore verified. No live users, ledger operations or funds.');
