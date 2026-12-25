const {openBrowser,url}=require('../validation/probe.cjs');
const sharp=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const dir='work/platform/';
(async()=>{const browser=await openBrowser(),p=await browser.newPage({viewport:{width:1440,height:940},reducedMotion:'reduce'});try{
  p.on('pageerror',e=>console.log(e.message.slice(0,200)));p.on('console',e=>console.log(e.text().slice(0,200)));
  await p.goto(url('outputs/inside-the-platform.html'));await p.evaluate(()=>document.fonts.ready);
  for (const [width,height] of [[1440,940],[390,844],[900,800],[320,760]]){
    await p.setViewportSize({width,height});await p.evaluate(()=>window.scrollTo(0,0));
    const pageImg=await p.screenshot({fullPage:true,path:dir+'page-'+width+'.png'});
    await sharp(pageImg).resize({width:Math.min(width,1000)}).png().toFile(dir+'small-'+width+'.png');
    console.log(width,await p.evaluate(()=>['.hero','#capabilities','#collaboration','#autonomy','#connections','#trust','.closing'].map(s=>{let n=document.querySelector(s);return [n.offsetTop,n.offsetHeight]})))
  }
  await p.setViewportSize({width:1440,height:940});await p.emulateMedia({media:'print'});
  console.log('Print geometry',await p.evaluate(()=>Array.from(document.querySelectorAll('.sheet'),n=>({height:n.offsetHeight,overflow:n.scrollHeight-n.clientHeight,parts:Array.from(n.children,el=>[el.className,el.offsetTop-n.offsetTop,el.offsetHeight])}))).then(JSON.stringify))
  await p.pdf({printBackground:true,preferCSSPageSize:true,format:'A4',path:'outputs/inside-the-platform.pdf',tagged:true});
}finally{await browser.close()}})().catch(e=>{console.error(e.message.slice(0,450));process.exitCode=1});
