(()=>{
 const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const system=$('#system'), opener=$('#openMap');
 opener.onclick=()=>{system.showModal();system.scrollTop=0;};
 $('#dismiss').onclick=()=>system.close();
 system.onclose=()=>opener.focus({preventScroll:true});
 system.onclick=e=>{
   const box=system.getBoundingClientRect();
   if(e.target===system&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))system.close();
 };
 const controls=all('#architecture [data-layer]'), plates=all('#architecture [data-plate]');
 let active=0;
 function selectLayer(i){
   active=(i+layers.length)%layers.length;
   const [,,heading,copy]=layers[active];
   controls.forEach((c,j)=>c.setAttribute('aria-pressed',j===active));
   plates.forEach(c=>c.classList.toggle('hot',Number(c.dataset.plate)===active));
   $('#counter').textContent='0'+(active+1)+'  /  04';
   $('#inspect h2').textContent=heading; $('#inspect p').textContent=copy;
 }
 controls.forEach((c,i)=>{
   c.onclick=()=>selectLayer(i);
   c.onkeydown=e=>{
     if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return;
     e.preventDefault();selectLayer(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1));controls[active].focus();
   };
 });
 plates.forEach(c=>c.onclick=()=>selectLayer(+c.dataset.plate));
 $('#prev').onclick=()=>selectLayer(active-1);$('#next').onclick=()=>selectLayer(active+1);
 selectLayer(0);
 function choose(section,keys,initial){
   const buttons=all(section+' [data-choice]');
   function show(i){
     buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
     for(const key of keys)all(section+' [data-'+key+']').forEach(t=>t.hidden=Number(t.dataset[key])!==i);
   }
   buttons.forEach((b,i)=>b.onclick=()=>show(i));show(initial);
 }
 choose('#collaboration',['path','sequence'],0);
 choose('#trust',['method'],1);
 function preview(){
   const override=$('#project').value,rule=override==='inherit'?$('#org').value:override,
    client=$('#client').value,approval=client==='approve', short=$('#budget').value==='no';
   const normal=$('#org').selectedOptions[0].textContent;
   let heading,body,basis=override==='inherit'?'The project inherits “'+normal+'” from the organization.':override===$('#org').value?'The project chose the same rule as the organization.':'The project has permission to replace the default of “'+normal+'” for this action.';
   if(client==='deny'){
     heading='This action is prohibited.';
     body='The client agreement rules it out. Ask the agreement owners to change the terms or propose another approach.';
     basis='A project choice cannot remove a prohibition.'+(short?' Available funds also fall short.':' Having enough money gives no extra authority.');
   }else if(short){
     heading='Hold this commitment.';
     body='Existing commitments leave too little available. Ask the budget owner for a change or reduce the scope. Independent work can continue.';
     basis='Either way, check the revised action again.'+(approval?' The client’s approval is still required.':' The decision still belongs to the designated role.');
   }else{
     [heading,body]={
       auto: approval?['Ask the client.','The team can choose a direction. The client must approve this exact action before it goes ahead.']:['The team can proceed.','The responsible role can decide. Recheck its authority and reserve the resources before acting.'],
       consult: approval?['Consult, then ask the client.','Seek the adviser’s input under the agreed response rules. The team then chooses what to propose for client approval.']:['Consult first.','Ask the named adviser. Follow the agreed response window or substitute. If neither exists and no one replies, ask the agreement owner how to proceed. The team retains the decision.'],
       approve: approval?['Collect both approvals.','Send the same proposed action and version directly to the internal approver and the client. Both must agree before it can proceed.']:['Request internal approval.','The team proposes an action. Its named approver can accept this version, decline it or request changes. Silence leaves it pending.'],
       reserved: approval?['The owner chooses first.','Prepare options for the named owner. Once the owner has chosen, send that proposal to the client for approval.']:['The owner decides.','The team can prepare options. The named owner chooses the direction. If they are unavailable, leave that choice open and carry on with independent work.']
     }[rule];
     basis+=approval?' The client’s condition still applies.':' This client adds no further condition.';
   }
   $('#result h3').textContent=heading;$('#result p').textContent=body;$('#result .why').textContent=basis;
 }
 const form=$('#policy');form.onsubmit=e=>e.preventDefault();form.onchange=preview;form.onreset=()=>setTimeout(preview,0);
 window.addEventListener('pageshow',preview);preview();
})();
