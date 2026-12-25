import os,pathlib,json,re,sys,collections
repos={'elsa-core':'','elsa-studio':'s','elsa-foundation':'f','elsa-extensions':'e','elsa-foundation-studio':'fs','elsa-guides':'g','elsa-hub':'h','elsa-copilot':'c'}
D={}
for p in pathlib.Path('.').glob('elsa-*.jsonl*'):
 for row in open(p):
  try:d=json.loads(row)
  except:continue
  d['id']=repos[d['repo']]+d['num'];D[d['id']]=d
def norm(s):return re.sub(r'\s+',' ',s or '').strip()
def other(d):return d['user'] and d['user'] not in ['sfmskywalker','elsa-3-lead','elsa-4-lead','elsa-3-lead[bot]','elsa-4-lead[bot]','elsa4-triage','copilot-swe-agent'] and not d['user'].endswith('[bot]')
def short(d,l=100,meta=False):
 return (d["id"]+("+" if d.get("state")=="OPEN" else "")+" "+d["createdAt"][2:7]+" "+d['user']+' '+norm(d['title'])[:l]+(' / '+str(d['comments']['totalCount'])+' '+str(d.get('authorAssociation')) if meta else ''))
def find(pat,limit=28,body=False,old='2023',exclude='',users=True,repo='',meta=False):
 lx=[d for d in D.values() if (not users or other(d)) and d['createdAt']>=old and re.search(repo,d['id']) and re.search(pat,d['title']+(' '+d['body'] if body else ''),re.I) and not(exclude and re.search(exclude,d['title'],re.I))]
 lx.sort(key=lambda d:d['createdAt'],reverse=True)
 print(pat,len(lx));print('\n'.join(short(d,85,meta) for d in lx[:limit]))
def see(ks,n=430):
 for k in ks.split():
  if k not in D:continue
  d=D[k];print(short(d,105,True),norm(d['body'])[:n])
if __name__=='__main__':see(' '.join(sys.argv[1:]))
