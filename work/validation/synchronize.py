from pathlib import Path
w=Path('work/validation')
for old,new,case in [(w/'first-ui.js',w/'case-ui.js',True),(w/'first-pass.html',Path('work/walkthrough.html'),False)]:
 s=old.read_text()
 a=s.index('try{\n const saved=JSON.parse')
 z=s.index('function save()',a)
 rev=s[a:z].replace('try{','function refresh(start){try{',1).replace('tab=saved.tab;logs=','if(start)tab=saved.tab;logs=').replace('org=saved.org;state=saved.state;positions=saved.positions','if(start){org=saved.org;positions=saved.positions}state=saved.state')
 rev=rev.replace('catch{}','catch{} }\nrefresh(true);')
 opt=('tab','logs[tab]','key',"q('#where')") if case else ("org + '/' + positions[org]",'s()','storageKey',"$('#save-status')")
 rev+='''let busy=false;
function onAction(type,dispatch){
 document.addEventListener(type,e=>{
   if(busy||!e.target.closest(type==='click'?'button':'select'))return;
   const active=ACTIVE,previous=JSON.stringify(SNAP);
   busy=true;
   const apply=()=>{
     const warn=document.getElementById('update-warning');
     warn.hidden=true;
     refresh(false);
     if(active!==ACTIVE||previous!==JSON.stringify(SNAP)){
       warn.hidden=false;
       paint('h1');
       return;
     }
     dispatch(e);
     save();
   };
   if(navigator.locks){navigator.locks.request(KEY,apply).finally(()=>{busy=false})}
   else{try{apply()}finally{busy=false}}
 });
}
try{localStorage.getItem(KEY);STATUS.textContent='Progress stays in this browser'}
catch{STATUS.textContent='Session only · Browser storage unavailable'}
'''.replace('ACTIVE',opt[0]).replace('SNAP',opt[1]).replace('KEY',opt[2]).replace('STATUS',opt[3])
 s=s[:a]+rev+s[z:]
 s=s.replace("document.addEventListener('change',e=>","onAction('change',e=>").replace("document.addEventListener('click',e=>","onAction('click',e=>")
 s=s.replace(" save();const choice=s().scenario;", " const choice=s().scenario;").replace(" save();\n if(focus)"," if(focus)").replace("$('#pass').innerHTML='';save()", "$('#pass').innerHTML=''")
 if case:
  s=s.replace("open:'Available to request'", "open:chosen?'Insufficient funds':'Available to request'")
  s=s.replace("The manager keeps the evidence and next action together. Accepting the work gives Noor no personal rights that belonged to Mira.","The manager keeps the evidence and next action together. Noor needs a separate grant to act.")
  s=s.replace('Conditional settlement could let either party check reserved assets and the release rules independently.', 'A blockchain could let either party check reserved assets and the release rules independently.')
  s=s.replace("The recipient’s response is unknown.","The recipient’s response is unknown.")
 else:
  s=s.replace('<main id="stage">','<div id="update-warning" role="status" class="status alert" hidden>This example changed in another tab. The latest version is shown. Your action was not applied.</div><main id="stage">')
 new.write_text(s)
p=w/'deliver.py'
s=p.read_text()
if 'update-warning' not in s:s=s.replace('<main id="stage"></main>','<div id="update-warning" role="status" class="status alert" hidden>This example changed in another tab. The latest version is shown. Your action was not applied.</div><main id="stage"></main>')
p.write_text(s)
