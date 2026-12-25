from pathlib import Path
p=Path('app.js')
s=p.read_text().replace('''      siteHeader() +
      (r === "gallery"''','''      (r==="portfolio"? `<header class="top">${logo()}<div class="flex">${link("gallery","Organization gallery","LayoutGrid","txt optional")}${link("settings","Sipke","UserRound","btn secondary")}</div></header>`:siteHeader()) +
      (r === "gallery"''')
s=s.replace("    staffingNotice() +\n    cols(", "    portfolioBrief() + staffingNotice() +\n    cols(",1)
s=s.replace('''        "Approved sources",''','''        "Organization sources",''')
p.write_text(s)
p=Path('projects.js')
s=p.read_text()
s=s.replace("function myOrganizations(){",'''function portfolioBrief(){
 const z=projectPlan(),running=z.projects.filter(p=>p.active).length,waiting=z.projects.length-running;
 if(z.projects.length===1)return '';
 return '<div class="portfolioBrief">'+icon("Layers",16)+'<span>'+running+(org().paused?' paused':' active')+' · '+waiting+' planned</span><span>In focus · '+e(z.projects[0].name)+'</span></div>'
}
function myOrganizations(){''')
s=s.replace('''<p>${z.projects.length} project${z.projects.length===1?'':'s'} · ${z.teams.length} team${z.teams.length===1?'':'s'} · ${z.groups.length} program${z.groups.length===1?'':'s'}</p>''','''<p>${z.projects.length} project${z.projects.length===1?'':'s'} · ${z.teams.length} team${z.teams.length===1?'':'s'}${z.groups.length===1?' · '+e(z.groups[0].name):z.groups.length?' · '+z.groups.length+' programs':''}</p>''')
s=s.replace("function planFields(id=-1,lead=0){","function planFields(id=-1,lead=0){")
s=s.replace('maxlength="260" name="goal"', 'maxlength="500" name="goal"').replace('maxlength="70" name="title"', 'maxlength="80" name="title"')
s=s.replace(''' <label>Accountable team${select('leadTeam',teams,String(p?.lead??lead))}</label></div>''',''' <label>Accountable team${id===0?'<input type="hidden" name="leadTeam" value="0"><input readonly value="'+teams[0]+'"><small>The original lead owns the current commitment.</small>':select('leadTeam',teams,String(p?.lead??lead))}</label></div>
 ${!p?`<div id="planningAdvice" class="space"></div><details id="manualPlan"><summary>Set team allocations myself</summary>`:''}''')
s=s.replace(''' <div id="capacityResult" aria-live="polite"></div><div role="alert" class="planError"></div>''',''' <div id="capacityResult" aria-live="polite"></div>${p?'':'</details>'}<div role="alert" class="planError"></div>''')
s=s.replace('''${p?.active?'Save changes':'Start project'}</button>''','''${!p?'Delegate planning':p.active?'Save changes':'Start project'}</button>''')
s=s.replace('''function projectInput(){
 const f=Object.fromEntries(new FormData($('#projectMaker')));return {name:f.title.trim(),goal:f.goal.trim(),lead:+f.leadTeam,group:f.program==='none'?-1:+f.program,days:projectPlan().teams.map((t,i)=>Number(f['days'+i]))}
}''','''function projectInput(){
 const f=Object.fromEntries(new FormData($('#projectMaker'))),delegated=!!$('#projectMaker #manualPlan:not([open])');
 return {name:f.title.trim(),goal:f.goal.trim(),lead:+f.leadTeam,group:f.program==='none'?-1:+f.program,days:projectPlan().teams.map((t,i)=>delegated?Number(i===+f.leadTeam):Number(f['days'+i])),delegated}
}''')
s=s.replace(''' $('#startPlan').disabled=!!status;''',''' $('#startPlan').disabled=!!status;
 if(id<0){
 const who=e(teamOwner(p.lead)),team=e(projectPlan().teams[p.lead].name);
 $('#startPlan').textContent=p.delegated?'Delegate planning':'Start project';
 $('#planningAdvice').innerHTML=p.delegated?note('Let '+who+' plan the work',status?e(status)+' Save the idea for later or choose another team.':'Reserve one day with '+team+' to scope the work and propose who else to involve. Delivery time and spending stay uncommitted.',status?'amber':''):'';
 }
''')
s=s.replace("Object.assign(p,{active:start||!!old?.active});if(old)Object.assign(old,p);else z.projects.push(p);","""Object.assign(p,{active:start||!!old?.active,delegated:start&&p.delegated});
 if(old){
  if(old.board?.filter?.startsWith('t')&&!p.days[+old.board.filter.slice(1)])old.board.filter='all';
  Object.assign(old,p);
 }else z.projects.push(p);""")
s=s.replace("event((p.active?'Scheduled ':'Planned ')", "event((p.delegated?'Delegated a first day of planning for ':p.active?'Scheduled ':'Planned ')")
s=s.replace("if(current==='projects')return redraw(p.active?'Capacity reserved':'Saved without reserving capacity');", "if(current==='projects')return redraw(p.delegated?'One day reserved for planning':p.active?'Capacity reserved':'Saved without reserving capacity');")
s=s.replace("p.active?'Active':clash?", "p.delegated?'Scoping':p.active?'Active':clash?")
s=s.replace("p.active?'Edit plan':'Schedule'", "p.delegated?'Plan delivery':p.active?'Edit plan':'Schedule'")
s=s.replace("cards:(p.seed||[]).map", """cards:(p.seed|| (p.delegated?['Scope '+p.name+' and propose a team']:[])).map""")
s=s.replace('''accept:p.goal,internal:false''','''accept:p.delegated?'Identify the smallest useful result, the teams needed and a schedule that protects current promises.':p.goal,internal:!!p.delegated''')
s=s.replace("if(old){\n  if(old.board?", """if(old){
  if(old.delegated&&!old.board)old.seed=['Scope '+old.name+' and propose a team'];
  if(old.board?""")
s=s.replace("  if(old.delegated&&!old.board)old.seed=['Scope '+old.name+' and propose a team'];", "  if(old.delegated&&!old.board)old.board=makeBoard(old);")
s=s.replace(''' if(!p.board){
  const contributors''',''' return p.board??=makeBoard(p)
}
function makeBoard(p){
  const contributors''').replace("  p.board={view:'board'", "  return {view:'board'").replace(''' }
 return p.board
}
function projectLeads''','''}
function projectLeads''')
s=s.replace('''</form>`);refreshPlan()''','''</form>`);if(!p)$('#manualPlan').addEventListener('toggle',()=>{
 const form=$('#projectMaker');
 if(!form||!$('#manualPlan'))return;
 const ix=+form.elements.leadTeam.value;
 for(const [i,t] of z.teams.entries()){
 const field=form.elements['days'+i]; field.disabled=!$('#manualPlan').open;
 if(!$('#manualPlan').open)field.value=Number(i===ix)
 }
 refreshPlan()
});refreshPlan()''')
s=s.replace('''document.addEventListener('input',ev=>{if(ev.target.closest('#projectMaker'))refreshPlan()})''','''document.addEventListener('input',ev=>{
 if(!ev.target.closest('#projectMaker'))return;
 if(ev.target.id==='leadTeam'&&$('#manualPlan:not([open])'))projectPlan().teams.forEach((t,i)=>$('#projectMaker').elements['days'+i].value=Number(i===+ev.target.value));
 refreshPlan()
})''')
p.write_text(s)
