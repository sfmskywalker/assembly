from pathlib import Path
import re,hashlib
from urllib.parse import urlsplit
root=Path('outputs')
interview=Path('../../2026-12-19/contribute-idea-2').resolve()
expected={'autonomous-organization-design-handover.md':'7664f1df0543ed2743a04f4fa014faae9fa5e02ae0105094d971edc0755ca45a','intent.md':'a006801f735a69383ab96d8a95b21c63f0769e92ae163b7b701c38286eb4f88b','idea.md':'6424f7246ad5a2a5fa186750d1824ba84c918f758346d2464de1c9dabc6a0080','research-notes.md':'9c302f1e1c903252eb21902f3003ab237465db3e3a716a3b255db0e60d4b91bf'}
for name,h in expected.items():
 p=(interview/('outputs' if 'handover' in name else 'cases/autonomous-software-engineering-organization')/name)
 assert hashlib.sha256(p.read_bytes()).hexdigest()==h,name
print('Original handover and all three source documents unchanged.')
n=0
for p in root.glob('*'):
 if p.suffix not in ('.md','.html'): continue
 txt=p.read_text()
 if p.suffix=='.md':
  links=re.findall(r'\]\(([^)]+)\)',txt)
  for group in re.findall(r'(?m)(?:^\|.*\|\n)+',txt):
   lines=group.strip().splitlines()
   assert len(lines)>=3 and '---' in lines[1] and len(set(l.count('|') for l in lines))==1,(p,lines[0])
 else:
  links=re.findall(r'href="([^"]+)"',txt)
  assert 'connect-src \'none\'' in txt
 for url in links:
  parsed=urlsplit(url)
  if parsed.scheme: continue
  target=(p.parent/parsed.path).resolve() if parsed.path else p
  assert target.exists(),(p,url)
  n+=1
  if parsed.fragment:
   if target.suffix=='.md': assert re.search(r'(?mi)^#+ '+parsed.fragment.replace('-',' ')+r'\s*$',target.read_text()),(p,url)
   else: assert "'"+parsed.fragment+"'" in re.search('const sections=\\[(.+?)\\];',target.read_text()).group(1),url
print(n,'local references and all Markdown table shapes checked.')
assert [int(n) for n in re.findall(r'^\| \*\*(\d+) ·', (root/'functional-design.md').read_text(), re.M)]==list(range(4,28))
print('Delegated decisions 04 to 27 present in order.')
