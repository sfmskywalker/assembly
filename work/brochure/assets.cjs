const sharp=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
(async()=>{for(const n of ['coast','cave','desk','port','past','today','press','concert']){
 const image=sharp(n+'.png');const {width,height}=await image.metadata();console.log(n,width,height);
 const small=['desk','port','past','today','press','concert'].includes(n);
 if(small)image.resize({width:1100,withoutEnlargement:true});
 await image.webp({quality:n==='coast'?89:84,effort:5}).toFile(n+'.webp')
}})();
