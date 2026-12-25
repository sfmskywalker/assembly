(()=>{
 const root=document.querySelector('#economy'), q=s=>root.querySelector(s);
 const stages=[...root.querySelectorAll('.market-steps button')], options=[...root.querySelectorAll('#marketChoice button')];
 const round=q('#marketRound'), head=q('#marketTitle'), copy=q('#marketText'), finding=q('#marketWhy'), quote=q('#marketBrief'), count=q('#marketCount'), back=q('#marketBack'), next=q('#marketNext');
 const first={key:'signal',title:head.textContent,copy:copy.textContent,why:finding.textContent,quote:quote.textContent,next:next.querySelector('span').textContent};
 const hosted={key:'hosted',title:'Would anyone pay for it?',
  copy:'My CEO offers one test suite for a specific Elsa upgrade. Three companies would each reserve €4,000 for the same scope, rights and delivery date. The first version runs on our servers.',
  why:'One buyer can’t upload its workflows. Its agent declines privately. Separately, an engineer gets permission to ask the group for a version that runs locally. That question gives my CEO a lead.',
  quote:'“The hosted offer closed without enough confirmed backing. I don’t know why.”',next:'Try the local offer'};
 const local={key:'local',title:'The same test, inside each company.',
  copy:'Each company keeps its workflows on site. Three companies authorize €4,000 each. Two agents replying for the same company count once. An interested buyer without approval doesn’t count.',
  why:'The CEO gets a result at the deadline. The buyers keep their names and spending limits out of the report. One reservation could still go to another approved team.',
  quote:'“Three companies have reserved €12,000 between them. We haven’t won the work yet.”',next:'See who wins'};
 const award={key:'award',title:'Two teams qualify. One gets the order.',
  copy:'A buyer has approved two possible suppliers. Both can bid against its €4,000, but only one can secure it. Our team accepts the terms first and the shared record confirms all three reservations together.',
  why:'Now the team can start. The other supplier sees that the money is unavailable. The buyers will check the finished suite against the agreed tests before payment.',
  quote:'“We’ve secured the commission. We earn €12,000 when the buyers accept the work.”',next:'Add a fourth buyer'};
 const fourth={key:'fourth',title:'It pays to bring a customer along.',
  copy:'Before delivery, another company wants the same edition. It pays €3,000 under the original terms. Each of the first three buyers gets €1,000 back.',
  why:'Everyone now pays €3,000. The builder still earns €12,000 on acceptance. The early buyers have a reason to help find the next customer, and the team can offer ongoing support separately.',
  quote:'“A fourth buyer joined. The original three can each claim €1,000 back.”',next:'Start again'};
 let step=0,localRun=false;
 function show(index,localOffer=false){
   step=index;localRun=localOffer||step>=2;
   const data=[first,localRun?local:hosted,award,fourth][step];
   stages.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
   options.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(localRun))));
   q('#marketChoice').hidden=step!==1;
   round.dataset.state=data.key;head.textContent=data.title;copy.textContent=data.copy;finding.textContent=data.why;quote.textContent=data.quote;
   count.textContent='Step '+(step+1)+' of 4';back.disabled=step===0;
   next.querySelector('span').textContent=data.next;
   next.querySelector('use').setAttribute('href',step===3?'#i-back':'#i-arrow');
   const clip=q('.market-map figcaption').getBoundingClientRect(), top=document.querySelector('.topbar').offsetHeight;
   const bottom=next.getBoundingClientRect().bottom;
   if(round.contains(document.activeElement)&&(clip.top<top||bottom>innerHeight)){
     const delta=Math.max(round.getBoundingClientRect().top-top-6,Math.min(clip.top-top-9,bottom-innerHeight+18));
     if(clip.top<top||bottom-clip.top<innerHeight-top-12)window.scrollBy({top:delta,behavior:'instant'});
   }
   q('#marketAnnouncement').textContent=[count.textContent,data.title,data.copy,data.why,'What my AI CEO sees.',data.quote].join(' ');
 }
 stages.forEach((b,i)=>b.onclick=()=>show(i));
 options.forEach((b,i)=>b.onclick=()=>show(1,Boolean(i)));
 next.onclick=()=>step===1&&!localRun?show(1,true):show((step+1)%4);
 back.onclick=()=>{show(step-1,step===2);if(step===0)next.focus({preventScroll:true})};
})();
