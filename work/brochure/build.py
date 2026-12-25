from pathlib import Path
from base64 import b64encode
import re
root=Path(__file__).parent
doc=(root/'index.template').read_text()
files={'coast':'coast.webp','cave':'cave.webp','desk':'desk.webp','port':'port.webp','phone':'past.webp','today':'today.webp','press':'press.webp','concert':'concert.webp','sound':'opening.mp3','sans':'dm-sans-latin-wght-normal.woff2','upright':'newsreader-latin-standard-normal.woff2','italic':'newsreader-latin-standard-italic.woff2'}
for name,path in files.items():
 mime={'webp':'image/webp','mp3':'audio/mpeg','woff2':'font/woff2'}[path.split('.')[-1]]
 src='data:'+mime+';base64,'+b64encode((root/path).read_bytes()).decode('ascii')
 assert doc.count('@@'+name+'@@')==1
 doc=doc.replace('@@'+name+'@@',src)
assert '@@' not in doc
licenses='\n\n'.join((root/file).read_text() for file in ('dm-license.txt','news-license.txt'))
doc=doc.replace('</head>','<!-- Embedded font licenses\n'+licenses.replace('--','—')+'\n-->\n</head>')
target=root.parent.parent/'outputs'/'what-would-you-start.html'
target.write_text(doc)
print(target, target.stat().st_size)
