const {openBrowser,url}=require('../validation/probe.cjs');
(async()=>{
 const b=await openBrowser(),p=await b.newPage({viewport:{width:1350,height:1100},deviceScaleFactor:2,reducedMotion:'reduce'});
 try{
  await p.goto(url('outputs/inside-the-platform.html'));await p.evaluate(()=>document.fonts.ready);
  await p.locator('#openMap').click();
  await p.addStyleTag({content:`
    #system::backdrop{background:#fbf8ef;backdrop-filter:none}
    #system{border-radius:0;max-height:none;width:1100px}
    .map-head{padding:36px 46px 25px}.map-head .label{font-size:11.5px}.map-head h2{font-size:47px;margin-top:16px}
    .map-head .brand{font-size:23px}.map-head .brand svg{width:37px;height:37px}
    .map-body{padding:0 46px 32px}.map-body p,.map-check{font-size:16px}.map-body h3{font-size:26px;margin-bottom:7px}
    .bridge{height:48px}.bridge strong{font-size:14px}.map-core{padding:25px 28px}
    .map-pair>div{padding:19px 21px}.map-pair>div>.icon{width:27px;height:27px}
    .map-foot{font-size:14px!important;margin-top:21px;padding-top:16px;border-top:1px solid var(--line);line-height:1.5}
    .map-check{padding-top:17px;margin-top:19px}
  `});
  await p.evaluate(()=>{document.querySelector('#dismiss').replaceWith(document.querySelector('header .brand').cloneNode(true));document.querySelector('#map-title').textContent='How the platform works';});
  const map=p.locator('#system');
  if(await map.evaluate(el=>el.clientHeight!==el.scrollHeight||el.clientWidth!==el.scrollWidth))throw Error('System map clipped');
  await map.screenshot({path:'outputs/platform-architecture.png',animations:'disabled'});
 }finally{await b.close()}
})().catch(err=>{console.error(err.message.slice(0,320));process.exit(1)});
