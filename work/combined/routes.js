const routes={
 studio:['How the team remembers my feedback','architecture',3,
 'The note stays with the exact moment in the preview, so a new designer can pick up the work.'],
 app:['Who can use the recording?','architecture',0,
 'An editor records the baker’s daughter. The team needs her permission before using her voice in the app.'],
 press:['Try the family’s approval rule','autonomy','family',
 'The press can design the pages. The family has the final say on printing its recipes. Try changing the project rule.'],
 concert:['Try the club’s budget limit','autonomy','club',
 'The team can book another night within budget. Change the available funds to see when it has to wait.'],
 engineering:['See the handoff when an agent leaves','collaboration',1,
 'The replacement needs the failing example and a way to send the fix straight back to the reviewer.'],
 venture:['How an AI CEO finds customers','economy',0,
 'The marina gave the team its first opening. Could it spot a need shared by several companies? Try a second example with Elsa.']
};
const lens=$('#storyContext');
function goToPart(id,preset,key){
 if(id==='architecture')document.querySelector('#architecture [data-layer="'+preset+'"]').click();
 if(id==='collaboration'||id==='trust'||id==='economy')document.querySelector('#'+id+' [data-choice="'+preset+'"]').click();
 if(id==='autonomy'){
   const family=preset==='family';
   $('#org').value='consult';$('#project').value='auto';
   $('#client').value=family?'approve':'none';$('#budget').value='yes';
   $('#budget').dispatchEvent(new Event('change',{bubbles:true}));
 }
 const target=document.getElementById(id);
 if(key){
   const [art,name]=stories[key];
   $('#storyContext b').textContent=name;
   $('#storyContext p').textContent=routes[key][3];
   $('#contextArt').className='visual '+art;
   target.before(lens);lens.hidden=false;
   $('#returnStory').onclick=()=>{
      lens.hidden=true;
      const card=$('#example-'+key);
      if(location.hash!=='#'+card.id)location.hash=card.id;
      card.scrollIntoView({block:'center',behavior:'instant'});
      card.querySelector('[data-story]').click();
   };
 }else lens.hidden=true;
 if(location.hash!=='#'+id)location.hash=id;
 (key?lens:target).scrollIntoView({block:'start'});
 const heading=key?lens:target.querySelector('h2');
 heading.tabIndex=-1;heading.focus({preventScroll:true});
}
$('#storyLink').onclick=e=>{
 e.preventDefault();
 const key=story.dataset.key,[,id,preset]=routes[key];
 finish(story);goToPart(id,preset,key);
};
document.querySelectorAll('.topbar a,.back,.dive').forEach(a=>a.addEventListener('click',()=>lens.hidden=true));
window.addEventListener('popstate',()=>{if(!lens.hidden&&lens.nextElementSibling?.id!==location.hash.slice(1))lens.hidden=true});
