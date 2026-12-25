from pathlib import Path
import base64,json
root=Path(__file__).resolve().parent
art=root.parent/'brochure'
def data(f):
 return 'data:'+('font/woff2' if f.endswith('.woff2') else 'image/webp')+';base64,'+base64.b64encode((art/f).read_bytes()).decode()
glyphs=json.loads((root/'lucide-icons.json').read_text())
pictures={n:data(n+'.webp') for n in ('desk','coast','past','port','press','concert')}
pictures["flight"]="data:image/webp;base64,"+base64.b64encode((root/"paper-skies.webp").read_bytes()).decode()
sources=json.loads((root.parent/'funding-scan/evidence.json').read_text())['items']
for i in sources:
 for key in ['req','more','foot']: i.pop(key,None)
payload=json.dumps(dict(g=glyphs,img=pictures,ideas=sources),ensure_ascii=False).replace('</','<\\/')
fonts=''.join('@font-face{font-family:'+name+';font-weight:100 900;font-style:'+style+';src:url('+data(file+'.woff2')+') format("woff2");font-display:swap}' for name,style,file in [('DM','normal','dm-sans-latin-wght-normal'),('News','normal','newsreader-latin-standard-normal'),('News','italic','newsreader-latin-standard-italic')])
licenses='\n'.join(p.read_text() for p in (art/'dm-license.txt',art/'news-license.txt',root/'lucide-license.txt')).replace('--','- -')
doc='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Assembly · Product walkthrough</title><style>'''+fonts+(root/'style.css').read_text()+(root/'workspace.css').read_text()+(root/'projects.css').read_text()+(root/'iris.css').read_text()+'''</style><!--'''+licenses+'''--></head><body><div id="app"></div><dialog id="modal" aria-labelledby="modalName"></dialog><div id="notice" role="status"></div><script>const {g,img,ideas}='''+payload+';\n'+(root/'app.js').read_text()+'\n'+(root/'workspace.js').read_text()+'\n'+(root/'projects.js').read_text()+'\n'+(root/'iris.js').read_text()+'\nrender();'+'</script></body></html>'
assert '/Users/' not in doc and 'outlook.office' not in doc
target=root.parents[1]/'outputs'/'platform-walkthrough.html'
target.write_text(doc)
print(target, target.stat().st_size)
