from look import *
def nonowner(d):return other(d) and not re.search('codex|bot|actions|team-lead|triage|^stale$',d['user']) and not d['id'].startswith('f')
def pick(q,limit=25,since='2023',title=False,frag=False):
 g=[]
 for d in D.values():
  if not nonowner(d) or d['createdAt']<since:continue
  t=norm(d['title']+('' if title else ' '+d['body'][:5500]));m=re.search(q,t,re.I)
  if m:g.append((d,t[max(m.start()-32,0):m.end()+39]))
 g.sort(key=lambda t:t[0]['createdAt'],reverse=True)
 print(q[:24],len(g))
 for d,h in g[:limit]:print(d['id'],d['user'][:17],h[:110] if frag else norm(d['title'])[:76])
if __name__=='__main__':
 for d in sorted(D.values(),key=lambda d:d['createdAt'],reverse=True):
  if nonowner(d) and d.get('state')=='OPEN' and d['createdAt']>'2023' and re.search(r'\b(ability|feature|feat|enh|request|support|improve|enhancement|provide|allow|introduce|add|customiz\w+|implement|enable|possibility)\b',d['title'],re.I) and not re.search('bug|fail|error|exception|Add .* integration|unable',d['title'],re.I):print(d['id'],d['title'][:78])
