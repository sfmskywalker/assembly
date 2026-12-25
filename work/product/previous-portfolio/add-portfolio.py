from pathlib import Path
src=Path('previous-portfolio')
def swap(a,b):
 global code
 assert a in code,a
 code=code.replace(a,b)
code=(src/'app.js').read_text()
swap('["brief", "Briefing", "BookOpen"],','["brief", "Briefing", "BookOpen"],\n  ["projects","Projects & teams","FolderKanban"],')
code=code[:code.index('function portfolio()')]+'function portfolio(){return myOrganizations()}\n'+code[code.index('function menu('):]
swap('  replay,\n  obligations,','  projects:projectOverview,\n  replay,\n  obligations,')
swap('  current = r;','''  if (r==='projects' && (n==='studio'||n==='ventures')) s.current=n==='studio'?1:0;
  if (r==='work' && n==='primary')projectPlan().active=0;
  if (['work','team','sources','rules'].includes(r) && n==='studio')projectPlan().active=0;
  current = r;''')
swap('  if (workspaceAction(k, v) !== false) return;','  if (planNavigation(k,v)!==false)return;\n  if (workspaceAction(k, v) !== false) return;')
swap('  if (workspaceSubmit(f.id, v) !== false) return;', '''  if (f.id==='groupMaker')return createPlanningGroup(v);
  if (f.id==='projectMaker')return projectCommit(v,ev.submitter);
  if (workspaceSubmit(f.id, v) !== false) return;''')
swap('    head("Founder briefing · " + e(o.name), e(o.project)) +','''    '<div class="teamHeader">'+head("Founder briefing · " + e(o.name), e(o.project))+link('projects','Projects & teams','FolderKanban','btn secondary')+'</div>' +''')
swap('    \'<div class="mb">\' +\n    trackerPanel()', '''    projectControls()+'<div class="mb">' +
    trackerPanel()''')
swap('    org().tlog.unshift(t);','    org().tlog.unshift(extraBoard() ? activeProject().name+" · "+t : t);')
swap('      Object.assign(o, v);\n      event("Updated the profile', '      Object.assign(o, v);\n      projectPlan().projects[0].goal=o.goal;\n      event("Updated the profile')
swap('<label>Project goal<textarea name="goal"', '<label>First project goal<textarea name="goal"')
swap('!o.feed && x.k === "research" ? "sources" : "work"', '!o.feed && x.k === "research" ? "sources" : "work/primary"')
swap('link("work", "Open the responsibility", "Layers")','link("work/primary", "Open the responsibility", "Layers")')
Path('app.js').write_text(code)
code=(src/'workspace.js').read_text()
swap('function room() {','function room() {if(extraBoard())return secondaryRoom();return primaryRoom()}\nfunction primaryRoom(){')
swap('  return room().staff;', '  return primaryRoom().staff;')
swap('function personList() {','function personList() {\n if(extraBoard())return projectLeads();')
swap('function profile(id) {','function profile(id) {\n if(extraBoard()&&id.startsWith("t"))return teamDetails(+id.slice(1));')
swap('link("work", "View work", "Layers")','link("work/primary", "First project", "Layers")')
swap('  return `<div class="teamHeader">${head("Organization", "People & agents")}', '''  return `<div class="teamHeader">${head("Organization", "People & agents")}''')
swap('tabChoice("people:list", "Directory", "ListTree", !chart)}','tabChoice("people:list", "Directory", "ListTree", !chart)}${btn("planTab:teams","Teams","Users","switchItem")}')
swap('const repoLabel = () => workspaces[org().t][0];','''const repoLabel = () => extraBoard()?workspaces[org().t][0].split('/')[0]+'/project-'+ (projectPlan().active+1):workspaces[org().t][0];''')
swap('  if (w.tracker === "off") return "off";','  if (w.tracker === "off") return "off";\n  if(taskPlanning())return "hold";')
swap('    !org().paused &&\n    (!c.issue','    !org().paused && !taskPlanning() &&\n    (!c.issue')
swap('head("Project board", e(o.project))','head("Project board", e(activeProject().name))')
swap('<p class="limit">${e(o.goal)}</p>${workBar()}', '''<p class="limit">${e(activeProject().goal)}</p>${projectControls()}${taskPlanning()?note("Planned · No days reserved","You can prepare a backlog. Schedule this project before starting work.","amber"):""}${workBar()}''')
swap('${staffingNotice()}${workDetails()}','${extraBoard()?projectDetails():staffingNotice()+workDetails()}')
swap('  if (!p || p.pending || p.vacant || org().paused) return false;', '  if (!p || p.pending || p.vacant || org().paused||taskPlanning()&&lane!==0) return false;')
swap('  const message = org().paused','  const message = taskPlanning()?"Schedule this project before moving work out of the backlog.":org().paused')
swap('room().filter === "all" ? "lead" : room().filter','room().filter === "all" ? (extraBoard()?"t"+activeProject().lead:"lead") : room().filter')
swap('Use a private project for ${e(o.project)}.', 'Use a private project for ${e(activeProject().name)}.')
swap('e(workspaces[o.t][1]) + " · Status','e(extraBoard()?activeProject().name:workspaces[o.t][1]) + " · Status')
swap('    case "assigned":\n      w.filter', '    case "assigned":\n      if(current==="team")projectPlan().active=0;\n      w.filter')
Path('workspace.js').write_text(code)
code=(src/'build.py').read_text()
swap("+(root/'workspace.css').read_text()+","+(root/'workspace.css').read_text()+(root/'projects.css').read_text()+")
swap("+(root/'workspace.js').read_text()+'\\nrender();'", "+(root/'workspace.js').read_text()+'\\n'+(root/'projects.js').read_text()+'\\nrender();'")
Path('build.py').write_text(code)
Path('review.cjs').write_text((src/'review.cjs').read_text().replace('portfolio brief work','portfolio brief projects work').replace('"gallery",','"gallery", "projects","portfolio",'))
Path('journey.cjs').write_text((src/'journey.cjs').read_text().replace('count(), 37','count(), 38'))
