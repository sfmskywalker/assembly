from pathlib import Path
w=Path('work/validation')
p=w/'model.js'
s=p.read_text()
s=s.replace("retired:false,proof:'none'","retired:false,alternate:false,proof:'none'")
s=s.replace("The agreed recipient acknowledges the exact report. The review period starts.", "The agreed recipient acknowledges the exact report and invoice. The review period starts.")
s=s.replace("   if(v.proof==='received'){", """   if(v.offer==='funded'&&v.proof==='none')add('missing','Delivery deadline passes without a receipt','An unacknowledged submission and a missed delivery look alike. The agreed fallback must check.',w=>w.proof='missing');
   if(v.proof==='missing'){
     add('file','Confirm filing with the independent recipient','The specialist retained an accepted, timely filing for this report and invoice. Use the original receipt time.',w=>w.proof='received');
     add('contest','Refer the missing delivery','The neutral reviewer checks both accounts under the agreed non-delivery terms.',w=>w.proof='disputed');
     add('auto-refund','Refund on silence','',()=>{},'A missing receipt alone cannot establish that the specialist failed to deliver.');
   }
   if(v.proof==='received'){""")
s=s.replace("   if(v.proof==='disputed'){", """   if(v.proof==='disputed'){
     if(!v.alternate)add('substitute','Reviewer is unavailable','The named alternate accepts the case at the agreed deadline. The dispute and evidence stay intact.',w=>w.alternate=true);""")
p.write_text(s)
p=w/'first-ui.js'
s=p.read_text()
s=s.replace("v.proof==='uncertain'?'An objection may be missing.'", "v.proof==='missing'?'The receipt is missing.':v.proof==='uncertain'?'An objection may be missing.'")
s=s.replace("v.proof==='uncertain'?'The deadline passed", "v.proof==='missing'?'The specialist can show a timely filing with the agreed independent recipient. Without that evidence, either party can ask the reviewer to assess what happened. Payment and refund both wait.':v.proof==='uncertain'?'The deadline passed")
s=s.replace("v.proof==='disputed'?'A neutral reviewer checks", "v.proof==='disputed'&&v.alternate?'The agreed alternate has the private evidence. An open dispute still blocks payment or refund until a ruling.':v.proof==='disputed'?'A neutral reviewer checks")
s=s.replace("none:'No receipt',received:", "none:'No receipt',missing:'Checking delivery',received:")
s=s.replace("disputed:'Disputed'", "disputed:v.alternate?'Disputed · Alternate':'Disputed'")
s=s.replace("The company owes the agreed review fee under the accepted terms, even if its hiring agent leaves.","The agreement survives the hiring agent’s departure. The specialist can file the report and invoice directly with the agreed independent recipient.")
s=s.replace('The team pays for it once.', 'The same amount counts once against the limit.')
p.write_text(s)
p=w/'validate.cjs'
s=p.read_text().replace("['received','disputed','uncertain']", "['received','missing','disputed','uncertain']").replace("['award','refund','replace']", "['award','refund','replace','substitute']")
s=s.replace("if(a.code==='window')assert.equal(w.settled,'none');","""if(a.code==='window')assert.equal(w.settled,'none');
      if(a.code==='substitute')assert(w.alternate&&w.proof==='disputed'&&w.settled==='none');
      if(v.proof==='missing')assert(['file','contest','replace'].includes(a.code)&&w.settled==='none');""")
s=s.replace("const traces=[", """const traces=[
 [4,'swap verify fund replace missing file dispute substitute window award submit-1 confirm-1',{alternate:true,proof:'award',settled:'confirmed'}],
 [4,'verify fund missing auto-refund window submit-1',{proof:'missing',settled:'none'}],
 [4,'verify fund missing contest substitute refund submit-1 confirm-1',{proof:'refund',settled:'confirmed'}],""")
p.write_text(s)
p=w/'browser.cjs'
s=p.read_text().replace(" await p.addInitScript", """ await reset();await click('swap verify fund replace missing');await see('The receipt is missing');await click('file dispute substitute');await see('The agreed alternate');await click('award submit-1 confirm-1');await see('Payment confirmed');
 await reset();await click('verify fund missing contest substitute refund submit-1 confirm-1');await see('Refund confirmed');
 await p.addInitScript""")
p.write_text(s)
