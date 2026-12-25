from look import *
from scan import api
import time,os
def collect(keys):
 out=pathlib.Path("responses")
 out.mkdir(exist_ok=True)
 keys=list(dict.fromkeys(k for k in keys if k in D and D[k]['comments']['totalCount'] and not (out/(k+'.json')).exists()))
 for z in range(0,len(keys),8):
  group=keys[z:z+8]
  def get(ks):
   query=['query {']
   for key in ks:
    d=D[key];kind='issue' if d['kind']=='issues' else 'discussion'
    q='author{login} createdAt url body'
    if kind=='discussion':q+=' replies(first:25){nodes{author{login} url body createdAt}}'
    query.append(key+':repository(owner:"elsa-workflows",name:"'+d['repo']+'"){r:'+kind+'(number:'+str(d['number'])+'){comments(first:65){totalCount nodes{'+q+'}}}}')
   data=api(" ".join(query)+"}")
   for k in ks:
    c=data[k]['r']['comments'];(out/(k+'.json')).write_text(json.dumps(c,ensure_ascii=False))
   print(' '.join(ks),flush=True)
  try:get(group)
  except Exception as e: print('ERROR',group,e,flush=True)
  time.sleep(.28)
def replies(k):
 p=pathlib.Path('responses')/(k+'.json')
 if not p.exists():return []
 return [e for row in json.loads(p.read_text())['nodes'] for e in [row]+(row.get('replies') or {}).get('nodes',[]) ]
def report(ls,n=210,maxrows=9):
 for k in ls.split():
  print(k, D.get(k,{}).get('title','')[:64])
  for c in replies(k)[:maxrows]:
   print(' ',(c.get('author') or {}).get('login',''),c['createdAt'][:10],norm(c['body'])[:n])
if __name__=='__main__':collect(sys.argv[1:])
