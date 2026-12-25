from pathlib import Path
p=Path("iris.js")
s=p.read_text()
s=s.replace('''const irisImg=()=>`<img src="${img.flight}"''','''const irisImg=()=>`<img width="1672" height="941" src="${img.flight}"''')
s=s.replace('''if(!explicit&&(!example||unsure)){''','''const request=/\\b(?:see what|try|make|build|start|take it|develop|come up with|let[’']s|put together|get to work|explore|run with|surprise me|go ahead|take this|work on|create|design|turn this|sketch|prototype|please)\\b/i.test(q);
  if(!explicit&&(!example||unsure||!request)){''')
s=s.replace('''example?"I’ll keep that between us. Nobody’s booked and the project stays as it was."''','''example?"I’ll keep that as a thought for now. I haven’t booked any time or changed the project."''')
s=s.replace('''const t=irisThread(),q=raw.trim();
 if(!q||irisReplay)return;''','''const t=irisThread(),q=raw.trim();
 if(!q||irisReplay)return;
 if(!t.launched&&t.held&&/^(go ahead|yes|start|try again|give it a go|let[’']s do it|please do)[.! ]*$/i.test(q))explicit=true;''')
s=s.replace('''if(reason){t.turns.push([explicit?"Try to fit it in now.":q,reason])''','''if(reason){t.turns.push([explicit&&q===pitch?"Try to fit it in now.":q,reason])''')
s=s.replace('''else {t.hadPreflight=explicit;t.blocked''','''else {t.preflight=explicit?(q===pitch?"Go ahead with a private study.":q):"";t.blocked''')
s=s.replace('''t.hadPreflight?"Go ahead with a private study.":t.pitch''','''t.preflight||t.pitch''')
s=s.replace('''if(!p?.active||!art''','''if(!p?.active||!art''').replace('''||teamOwner(2)!==t.design||p.lead!==0''','''||teamOwner(2)!==t.design||teamOwner(1)!==t.test||p.lead!==0''')
s=s.replace('''task=["Review the next pass against Sipke’s direction",q]''','''task=["Review the next pass against Sipke’s direction",q]''')
s=s.replace('''if(log)log.scrollTop=follow?log.scrollHeight:top;''','''if(log){
  log.scrollTop=follow?log.scrollHeight:top;
  const study=log.querySelector('.flightStudy');
  if(follow&&study&&t.replies.length===0){
   const hidden=log.getBoundingClientRect().top+12-study.getBoundingClientRect().top;
   if(hidden>0)log.scrollTop-=hidden;
  }
 }''')
s=s.replace('''t.finished&&!irisReplay?btn("iris:replay","Replay","RotateCcw","txt")''','''t.finished&&!irisReplay?btn("iris:replay","Replay","RotateCcw","txt")''')
s=s.replace('''const z=projectPlan(),p=t.launched&&irisProject();''','''const z=projectPlan(),p=t.launched&&irisProject();''')
s=s.replace('''${link('projects','Projects & teams','ArrowRight')}</div></aside>''','''${p?link('projects','Projects & teams','ArrowRight'):link('rules','Studio agreement','ArrowRight')}</div></aside>''')
s=s.replace('''<div class="irisDate">Later that afternoon</div>''','''<div class="irisDate">Later that afternoon</div>''')
s=s.replace('''function mountIris(follow=true,top=0){''','''// Let the sample team finish while the founder is on the board. Never
// replace a live editing dialog, a paused studio or another organization.
function watchIrisBoard(){
 const t=org().iris;
 if(!t?.launched||t.finished||t.interrupted||org().paused||!['brief','work'].includes(current))return;
 const complete=()=>{
  if(current==='iris'||s.current!==1||org().iris!==t||t.finished||org().paused)return;
  if($('#modal').open||document.querySelector('.task.dragging')){
   irisTimer=setTimeout(complete,600);return;
  }
  catchUpIris();save();
  if(!t.finished)return;
  if(current==='work'&&projectPlan().active===t.id){
   const holder=document.createElement('div');holder.innerHTML=work();
   for(const name of ['.board','.boardFoot','.irisReturn']){
    const el=$(name),replacement=holder.querySelector(name);
    if(el&&replacement)el.replaceWith(replacement);
   }
  }else if(current==='brief'&&$('.irisReturn'))$('.irisReturn').outerHTML=irisReturn();
 };
 irisTimer=setTimeout(complete,Math.max(30,t.launched+irisTime[3]+30-Date.now()));
}
function mountIris(follow=true,top=0){''')
p.write_text(s)
p=Path("app.js")
s=p.read_text().replace('''  current = r;
  if(s.current===1) catchUpIris();''','''  current = r;
  if(r!=='iris')irisReplay=0;
  if(s.current===1) catchUpIris();''').replace('''  if (r==="iris") mountIris();''','''  if (r==="iris") mountIris();
  else if(s.current===1)watchIrisBoard();''')
p.write_text(s)
