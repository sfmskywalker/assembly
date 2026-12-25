const {openBrowser,url}=require('../validation/probe.cjs'),sharp=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const dir='work/combined/';
(async()=>{let b=await openBrowser(),p=await b.newPage({reducedMotion:'reduce'});try{
p.on('pageerror',err=>console.log(err.message.slice(0,200)));p.on('console',e=>console.log(e.text().slice(0,140)));p.setDefaultTimeout(2500);
await p.goto(url('outputs/autonomous-organizations.html'));await p.evaluate(()=>document.fonts.ready);
for(const [width,height] of [[1440,900],[390,844],[320,660],[960,768]]){
 await p.setViewportSize({width,height});
 const shot=async n=>sharp(await p.screenshot()).resize(Math.min(width,1152)).toFile(dir+n+'-'+width+'.png');
 const move=async sel=>p.evaluate(s=>document.querySelector(s).scrollIntoView(),sel);
 await move('#top'); await shot('start');
 await p.click(width>900?'#platformToggle':'#menuToggle');await shot('menu');await p.keyboard.press('Escape');
 if([390,1440].includes(width)){
   for(const [section,s] of Object.entries({join:'#ambition',tech:'#architecture',close:'.challenge',letter:'#invitation'})){
    await move(s); await p.waitForTimeout(70); await shot(section);
   }
   await p.click('[data-story=engineering]');await shot('story');
   await p.click('#storyLink');await p.waitForTimeout(90); await shot('jump');
 }
 console.log(width,await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,document.querySelector('#platform .chapter-heading').getBoundingClientRect().width,document.querySelector('.topbar').offsetHeight,document.querySelector('#vision .hero').offsetHeight,document.querySelectorAll('h1').length]));
}
await p.setViewportSize({width:1440,height:940});await p.emulateMedia({media:'print'});
console.log('Print geometry',await p.evaluate(()=>['header','main','#platform','.print','.sheet','#extras','#letter'].map(k=>[k,Math.round(document.querySelector(k).getBoundingClientRect().top+scrollY),document.querySelector(k).offsetHeight])));
await p.pdf({printBackground:true,preferCSSPageSize:true,format:'A4',path:dir+'print.pdf'});
}finally{await b.close()}})().catch(e=>{console.error(e.message.slice(0,450));process.exitCode=1});
