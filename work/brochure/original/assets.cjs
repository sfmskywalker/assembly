const sharp=require('/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
(async()=>{for(const n of ['coast','cave','desk','port']){const image=sharp(n+'.png');const {width,height}=await image.metadata();console.log(n,width,height);await image.webp({quality:n==='coast'?89:84,effort:5}).toFile(n+'.webp')}})();
