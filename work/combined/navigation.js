(()=>{
 const $=s=>document.querySelector(s), bar=$('.topbar'),nav=$('#siteNav'),
       mobile=$('#menuToggle'),more=$('#platformToggle'),mobileQuery=matchMedia('(max-width:900px)');
 function close(){mobile.setAttribute('aria-expanded','false');more.setAttribute('aria-expanded','false')}
 function toggle(b){const on=b.getAttribute('aria-expanded')==='true';close();if(!on)b.setAttribute('aria-expanded','true')}
 mobile.onclick=()=>toggle(mobile);
 more.onclick=()=>toggle(more);
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'){
     const trigger=[mobile,more].find(b=>b.getAttribute('aria-expanded')==='true');
     if(trigger){close();trigger.focus({preventScroll:true})}
   }
 });
 document.addEventListener('click',e=>{if(!e.target.closest('.topbar')||e.target.closest('a'))close()});
 document.addEventListener('focusin',e=>{if(!bar.contains(e.target))close()});
 mobileQuery.addEventListener('change',close);
 const parts=['idea','teams','architecture','capabilities','collaboration','autonomy','connections','trust','economy','invitation'].map(k=>document.getElementById(k));
 const anchors=[...nav.querySelectorAll('a[href]')],line=$('#readline');
 let selected=-1,queued=false;
 function update(){
   queued=false;
   const max=document.documentElement.scrollHeight-innerHeight;
   const progress=Math.max(0,Math.min(1,scrollY/Math.max(1,max)));
   line.style.transform='scaleX('+progress+')';
   let index=-1;
   parts.forEach((s,i)=>{if(s.getBoundingClientRect().top<=bar.offsetHeight+Math.min(innerHeight*.23,156))index=i});
   if(progress>.998)index=parts.length-1;
   if(index===selected)return;
   selected=index;
   const active=index<0?'':parts[index].id;
   for(const a of anchors){
     const key=a.getAttribute('href').slice(1);
     let current=key===active;
     if(a.classList.contains('chapter-link')&&key==='architecture')current=index>=2&&index<8;
     if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
   }
 }
 function paint(){if(!queued){queued=true;requestAnimationFrame(update)}}
 addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);addEventListener('load',paint);
 if('ResizeObserver' in window)new ResizeObserver(paint).observe(document.querySelector('main'));
 update();
})();
