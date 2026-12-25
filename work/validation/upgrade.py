from pathlib import Path
p=Path('work/walkthrough.html')
s=Path('work/validation/original-walkthrough.html').read_text()
s=s.replace('<button class="link" data-act="reset">Reset example</button>','<a class="link" href="continuity.html">Test continuity →</a><button class="link" data-act="reset">Reset example</button>')
s=s.replace('No external actions · Reload to start over','<span id="save-status">No external actions</span>')
a=s.index('const fresh=')
b=s.index('const button=',a)
s=s[:a]+'''const fresh=(scenario=0)=>({scenario,step:0,customer:'Ari',outcome:'',compare:false,approval:0,take:0,checked:false,changed:false,past:[]});
const storageKey='organization-study-examples-r2';
let org='engineering',state={},positions={};
for(const [name,items] of Object.entries(scenes)){state[name]=items.map((_,i)=>fresh(i));positions[name]=0}
const s=()=>state[org][positions[org]];
const valid=(v,i)=>v&&v.scenario===i&&[0,1,2].includes(v.step)&&['Ari','Noor'].includes(v.customer)&&['','keep','once'].includes(v.outcome)&&[0,1,2,3].includes(v.approval)&&[0,1].includes(v.take)&&[v.changed,v.compare,v.checked].every(k=>typeof k==='boolean')&&Array.isArray(v.past)&&v.past.every(a=>Array.isArray(a)&&[0,1].includes(a[0])&&[0,1,2,3].includes(a[1]));
try{
 const saved=JSON.parse(localStorage.getItem(storageKey));
 if(saved&&Object.hasOwn(scenes,saved.org)&&Object.keys(scenes).every(k=>Array.isArray(saved.state[k])&&saved.state[k].length===scenes[k].length&&saved.state[k].every(valid)&&Number.isInteger(saved.positions[k])&&saved.state[k][saved.positions[k]])){org=saved.org;state=saved.state;positions=saved.positions}
}catch{}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify({org,positions,state}));$('#save-status').textContent='Example progress saved in this browser'}
 catch{$('#save-status').textContent='Session only · Browser storage unavailable'}
}
''' + s[b:]
s=s.replace("The project still has room for a revision.','", "The project still has room for a revision.','")
s=s.replace("'The team tried several cues and kept the alternatives available. The project still has room for a revision.'","rev?'The team used the reserved revision. Further work needs room in the agreement.':'The team kept the other cues and reserved room for a revision.'")
s=s.replace("if(v.changed)history.push", """if(nera)v.past.forEach(([take,signoffs],i)=>{
  const choices=['No approvals','Nera approved','The creative lead approved','Nera and the creative lead approved'];
  history.push(['Earlier submission '+(i+1)+'.', (take?'First step':'Coastline reveal')+' · '+choices[signoffs]+'. Replaced. These decisions cannot authorize the current submission.']);
 });
 if(v.changed&&nera)history.push""")
s=s.replace("state[org]=org==='studio'?projects[+e.target.value]:{...fresh(),scenario:+e.target.value};","positions[org]=+e.target.value;")
s=s.replace("v.take=+e.target.value;v.approval=0;", "v.past.push([v.take,v.approval]);v.take=+e.target.value;v.approval=0;")
s=s.replace("if(a==='reset'){if(org==='studio'){state.studio=projects[v.scenario]={...fresh(),scenario:v.scenario};}else state[org]=fresh();}","if(a==='reset')state[org][v.scenario]=fresh(v.scenario);")
s=s.replace("const choice=s().scenario;", "save();const choice=s().scenario;")
s=s.replace("$('#pass').innerHTML=''", "$('#pass').innerHTML='';save()")
s=s.replace('function engineering(){','function engineering(){')
s=s.replace('Change the customer and reopen the example to check that the greeting still uses the lookup.', 'Choose a customer and reopen the example to check that the greeting still uses the lookup.')
s=s.replace('Waiting for Nera’s music director. Private work continues.', 'Waiting for Nera’s music director. Private work continues.')
s=s.replace('A private cut may use it while final approval is pending.', 'A private cut may use it while final approval is pending.')
s=s.replace('No messages to relay. Production is unchanged.', 'No messages to relay. Production is unchanged.')
s=s.replace('A recipient cannot expand its own mandate.', 'A recipient cannot expand its own mandate.')
s=s.replace('h1 tabindex="-1"', 'h1 tabindex="-1"')
s=s.replace('A one-time exception would let this build change those older greetings.', 'A one-time exception would let this build change those older greetings.')
p.write_text(s)
q=Path('work/checks/check.cjs')
orig=Path('work/validation/base-tests.cjs')
if not orig.exists():orig.write_text(q.read_text())
tests=orig.read_text().replace("await act('reset');await expect('Leave the review');","await act('reset');await expect('Leave the review');").replace("await sc(i);if(org==='studio')await act('reset');", "await sc(i);await act('reset');")
q.write_text(tests)
