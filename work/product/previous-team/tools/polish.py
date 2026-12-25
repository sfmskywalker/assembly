from pathlib import Path
p=Path('app.js')
s=p.read_text()
a='o.own ? link("team", "Assign") : pill("Review", "neutral"),\n            ),'
assert a in s
s=s.replace(a,a[:-1]+''' + staffConfig().members.map(p => row(e(p.name)+' · '+e(p.role),e(p.job),p.pending?pill('Invited','wait'):btn('profile:'+p.id,'View role','UserRound','txt'))).join(''),''')
p.write_text(s)
p=Path('workspace.js')
s=p.read_text()
def repl(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
repl("$('#hireNext').textContent=why?'Review limits':", """$('#hireNext').disabled=!!why;
 $('#hireNext').textContent=why?'Outside current limits':""")
repl("const name=(r.kind", "const name=(r.kind")
repl("const p=hirePolicy(r.kind),why=hireBlock(r),t=tp();", """const p=hirePolicy(r.kind),why=hireBlock(r),t=tp();
 const candidates=[...new Set([r.name,...(r.kind==='agent'?['Nika','Kai','Milo','Zoe']:['Sam','Jo','Tess','Ada']).filter(n=>!personList().some(member=>member.name===n))])];""")
repl("member(r.name,r.role+' · '+kindName(r.kind),r.kind==='human'),", """p==='reserved'?'<label>Choose a specialist for '+e(r.role)+select('candidate',Object.fromEntries(candidates.map(name=>[name,name])),r.name)+'</label>':member(r.name,r.role+' · '+kindName(r.kind),r.kind==='human'),""")
repl("reserved:'Choose '+e(r.name)", "reserved:'Confirm selection'")
repl("const p={...r,id:'specialist'", """if(expected==='reserved'&&$('#candidate'))r.name=$('#candidate').value;
 const p={...r,id:'specialist'""")
repl("function team(){","""function teamPrompt(t,c){
 const idea=leadIdea(),covered=c.members.find(p=>p.job===idea[1]);
 if (covered) return panel('How '+t.lead+' staffed this project','<p>'+e(covered.job)+'</p>'+row(e(covered.name)+' · '+e(covered.role),euro(covered.cost)+' reserved. '+(covered.pending?'Awaiting acceptance.':'The assignment is on the board.'))+actions(btn('profile:'+covered.id,'View assignment','ArrowRight','txt')));
 return panel('A decision for '+t.lead,'<p>'+idea[2]+'</p><div class="space">'+member(t.lead,t.role)+'</div>'+actions(btn(c.request?'reviewSeat':'hire:lead',c.request?'See pending request':'Explore the proposal','ArrowRight','txt')));
}
function team(){""")
repl("""${panel('A decision for '+t.lead,'<p>'+leadIdea()[2]+'</p><div class="space">'+member(t.lead,t.role)+'</div>'+actions(btn(c.request?'reviewSeat':'hire:lead',c.request?'See pending request':'Explore the proposal','ArrowRight','txt')))}""","""${teamPrompt(t,c)}""")
repl("const isLead=draft.from==='lead';","""const isLead=draft.from==='lead';
 if(!isLead&&!proposal&&c.members.length){draft.role='';draft.job=''}""")
repl("c.pr+(c.lane===2?' · Review':' · Open')", "c.pr+(c.pr===65?' · Review':c.pr===66?' · Merged':' · Open')")
repl("note('What counts as done',e(c.accept))","note('What counts as done',e(c.accept))")
repl("if(!c||!c.issue||!['sync','read'].includes(trackerMode()))return;", "if(!c||!c.issue||!['sync','read'].includes(trackerMode()))return;")
repl("return '<div class=\"staffNotice\">'","return '<div class=\"staffNotice\">'")
repl("function profile(id){","function profile(id){")
repl("const c=staffConfig(),m=personList()", "const c=staffConfig(),m=personList()")
repl("function openHire(from='founder',kind='agent')", "function openHire(from='founder',kind='agent')")
repl("if(!isLead&&!proposal&&c.members.length){draft.role='';draft.job=''}", "if(!isLead&&!proposal&&c.members.length){draft.role='';draft.job='Review the next private draft with the project lead.'}")
repl('if(!o','if(!o') if False else None
p.write_text(s)
