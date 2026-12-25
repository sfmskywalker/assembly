const {openBrowser,url}=require('../validation/probe.cjs'),sharp=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
(async()=>{let b=await openBrowser(),p=await b.newPage({viewport:{width:1440,height:870}});
try{
await p.goto(url('outputs/what-would-you-start.html'));await p.emulateMedia({media:'print'});
for(const key of ['coast','cave','desk','port','phone','press','concert']){
 const img=await sharp('work/brochure/'+(key==='phone'?'past':key)+'.png').resize(key==='coast'?1942:1050).jpeg({quality:90,chromaSubsampling:'4:4:4'}).toBuffer();
 await p.evaluate(async([name,s])=>{const im=new Image();im.src=s;await im.decode();document.documentElement.style.setProperty('--'+name,'url("'+s+'")')},[key,'data:image/jpeg;base64,'+img.toString('base64')]);
}
await p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
await p.pdf({format:'A4',printBackground:true,preferCSSPageSize:true,path:'outputs/what-would-you-start.pdf'});
}finally{await b.close()}
})().catch(err=>{console.error(err.message.slice(0,200));process.exit(1)});
