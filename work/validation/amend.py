from pathlib import Path
w=Path('work/validation')
p=w/'model.js'
s=p.read_text()
s=s.replace("{catalog:'open',recording:'open'}","{catalog:'open',recording:'open',seq:{catalog:0,recording:0}}")
s=s.replace("const name=k==='catalog'?", "const ref=k+'-'+(v.seq[k]+(v[k]==='open'?1:0));\n    const name=k==='catalog'?")
for t in ['hold','release','send','accept','decline','expire']:
 s=s.replace("add('"+t+"-'+k,","add('"+t+"-'+ref,")
s=s.replace("w=>w[k]='held'","w=>{w.seq[k]++;w[k]='held'}").replace("if(v[k]==='unknown'){","""if(v[k]==='unknown'){
      if(v.seq[k]>1)add('stale-'+ref,'Apply a reply to an earlier reservation','',()=>{},'The reply belongs to a different offer. Keep it as history.');""")
s=s.replace("'Issue the offer'","'Issue the offer · '+v.seq[k]").replace("'Recipient accepted'","'Recipient accepted offer '+v.seq[k]").replace("'Recipient declined'","'Recipient declined offer '+v.seq[k]")
s=s.replace("w=>w.trial='failed'","w=>{w.trial='failed';w.late=true}")
s=s.replace("settled:'none'", "settled:'none',attempt:0")
s=s.replace("if(v.proof==='disputed'){","""if(v.proof==='received')add('incomplete','Review records disagree','The deadline passed but a timely objection may be missing. Hold the claim while reconciling records.',w=>w.proof='uncertain');
   if(v.proof==='uncertain'){
     add('reconciled','Confirm a timely objection','The agreed dispute record shows a timely objection.',w=>w.proof='disputed');
     add('no-objection','Confirm no timely objection','The parties reconcile the review record and confirm the window closed without dispute.',w=>w.proof='eligible');
     add('submit','Submit a payout claim','',()=>{},'Check the dispute record before treating silence as expiry.');
   }
   if(v.proof==='disputed'){""")
s=s.replace("add('submit',v.proof===", "add('submit-'+(v.attempt+1),v.proof===").replace("w=>w.settled='pending'","w=>{w.attempt++;w.settled='pending'}")
s=s.replace("add('failed','Provider confirms no transfer'", "add('failed-'+v.attempt,'Confirm no transfer took place'").replace("add('confirm','Confirm settlement'", "add('confirm-'+v.attempt,'Confirm settlement'").replace("add('submit','Repeat the request'","add('submit-'+v.attempt,'Repeat the request'")
p.write_text(s)
p=w/'case-ui.js'
s=p.read_text().replace("v.proof==='disputed'?'The specialist", "v.proof==='uncertain'?'An objection may be missing.':v.proof==='disputed'?'The specialist").replace("v.proof==='disputed'?'A neutral", "v.proof==='uncertain'?'The deadline passed, but the parties disagree about a timely objection. Both release and refund must wait for the agreed evidence.':v.proof==='disputed'?'A neutral")
s=s.replace("received:'Received',accepted", "received:'Received',uncertain:'Checking objections',accepted")
s=s.replace("if(logs[tab]", "if(logs[tab]")
s=s.replace("const v=fromLog", "const v=fromLog")
p.write_text(s)
