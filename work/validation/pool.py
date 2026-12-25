from pathlib import Path
w=Path('work/validation')
p=w/'model.js'
s=p.read_text().replace("'Outside specialist'];","'Outside specialist','Shared funding'];").replace("attempt:0}\n][i];","attempt:0},\n {earlier:true,extra:'',source:'live',result:'open'}\n][i];\nconst qualifies=v=>6000+(v.earlier?4000:0)+(v.extra==='firm'?2000:0)>=12000;")
s=s.replace(" return out;\n}",""+(w/'pool-model.txt').read_text()+" return out;\n}")
p.write_text(s)
p=w/'first-ui.js'
s=p.read_text().replace(" const ledger=v.method", (w/'pool-view.txt').read_text()+" const ledger=v.method")
s=s.replace("saved.logs.length===cases.length", "[5,cases.length].includes(saved.logs.length)").replace("logs=saved.logs;","logs=cases.map((_,i)=>saved.logs[i]||[]);")
s=s.replace('function save(){',"""const sections=['monthly','handover','budget','learning','specialist','funding'];
const selected=sections.indexOf(location.hash.slice(1));
if(selected>=0)tab=selected;
function save(){""")
s=s.replace('tab=Number(b.dataset.tab);paint',"""tab=Number(b.dataset.tab);if(location.hash){try{history.replaceState(null,'','#'+sections[tab])}catch{}}paint""")
s=s.replace("function paint(focus){","""function assurance(v){
 const ledger=v.method==='ledger';
 const method=ledger?'With conditional settlement the specialist could inspect the reserved asset, permitted recipient, dispute restrictions and release conditions independently. An eligible claimant or service still has to submit a transaction.':'With a trusted intermediary both parties rely on the provider to hold the agreed funds, honor the review window and process a release or refund. Each needs a way to file directly with that provider.';
 return '<details class="terms"><summary>What can the specialist verify?</summary><p>'+method+'</p><p>In both examples the company confirms the precise offer independently. The specialist files the private review and invoice with an agreed recipient. A verified receipt starts the review period. A timely objection goes to a neutral reviewer or the named alternate.</p><p>The parties keep the claim instructions outside this workspace. Neither settlement route can judge the review’s quality.</p></details>';
}
function paint(focus){""").replace("q('main').innerHTML=view(i,v)+", "q('main').innerHTML=view(i,v)+(i===4?assurance(v):'')+")
p.write_text(s)
p=w/'deliver.py'
s=p.read_text().replace('.trail h3{margin-bottom:5px}', '.trail h3{margin-bottom:5px}\n.terms{border-top:1px solid var(--line)}.terms p{margin:0 0 16px;max-width:85ch;font-size:15px}')
p.write_text(s)
p=w/'validate.cjs'
s=p.read_text().replace('i<5;i++','i<cases.length;i++').replace("   }else{\n    if(v.proof", """   }else if(i===5){
    const enough=v.earlier&&v.extra==='firm';
    if(v.result==='activated')assert(enough&&v.source!=='unresolved');
    if(v.result!=='open')assert.equal(cmds.length,0);
    if(v.source==='unresolved')eq(act(i,v,'start'),v);
    eq(act(i,v,'early-start'),v);eq(act(i,v,'duplicate'),v);
    if(v.source!=='live'){eq(act(i,v,'withdraw'),v);eq(act(i,v,'pledge'),v)}
   }else{
    if(v.proof""")
s=s.replace("    edges++;queue.push", """    if(i===5){
      if(a.code==='close'||a.code==='finish')assert.equal(w.result,(v.earlier&&v.extra==='firm')?'activated':'released');
      if(w.result==='activated')assert(a.code==='close'||a.code==='finish');
      if(a.code==='reject')assert.equal(w.result,'released');
    }
    edges++;queue.push""")
s=s.replace("const traces=[", """const traces=[
 [5,'interest duplicate close',{result:'released'}],
 [5,'pledge withdraw duplicate close',{result:'released'}],
 [5,'pledge withdraw restore-pledge close withdraw',{result:'activated'}],
 [5,'pledge conflict start close',{source:'unresolved',result:'open'}],
 [5,'pledge conflict withdraw restore finish',{result:'activated'}],
 [5,'pledge conflict reject',{result:'released'}],""")
p.write_text(s)
p=w/'browser.cjs'
s=p.read_text().replace(" await b.close();await launch(base);"," await switchTo(5);await click('interest duplicate pledge withdraw');await see('Below target');await switchTo(4);\n await b.close();await launch(base);")
s=s.replace(" console.log('All 5 interrupted", " await switchTo(5);await see('Below target');await click('restore-pledge conflict');await see('Unverified');await click('restore finish');await see('The service is now owed.');await switchTo(3);\n console.log('All 6 interrupted")
s=s.replace('i<5;i++','i<6;i++').replace("submit-2 confirm-2'][i]","submit-2 confirm-2','interest duplicate pledge withdraw conflict reject'][i]").replace(" await reset();await click('unverified", " await switchTo(4);await reset();await click('unverified")
s=s.replace(' await p.addInitScript',""" await p.goto(url(base)+'#specialist');await p.reload();await p.locator('.terms summary').click();await see('specialist');await shape();
 await switchTo(5);await reset();await click('pledge');await see('Enough for now');await click('withdraw close');await see('promises have lapsed');await shape();
 await p.goto(url(base));await p.reload();
 await p.addInitScript""")
s=s.replace('Verified new paths at', 'Verified six new paths at')
p.write_text(s)
