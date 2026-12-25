from pathlib import Path
from base64 import b64encode
s=Path('work/walkthrough.html').read_text()
for i,n in [('A',2),('B',4)]:
 s=s.replace('$ART_'+i,'data:image/png;base64,'+b64encode(Path(f'work/checks/cave-{n}.png').read_bytes()).decode())
assert '$ART_' not in s and '§' not in s
Path('outputs/walkthrough.html').write_text(s)
