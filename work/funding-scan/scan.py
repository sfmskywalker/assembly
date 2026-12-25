import os,subprocess,json,time,pathlib,concurrent.futures,sys
def api(query,**args):
 cmd=['gh','api','graphql','-f','query='+query]
 for k,v in args.items(): cmd+=['-F',k+'='+str(v)]
 for i in range(4):
  r=subprocess.run(cmd,capture_output=True,timeout=110)
  try:
   obj=json.loads(r.stdout)
   if not obj.get("errors"):return obj['data']
   err=str(obj.get("errors"))[:400]
  except: err=r.stderr.decode()[:340]
  time.sleep(2**i)
 raise Exception(err)
def load(repo,kind):
 file=pathlib.Path(repo+'-'+kind+'.jsonl')
 if file.exists():return
 j=kind=='discussions'
 fields='category{name} isAnswered upvoteCount' if j else 'state stateReason'
 query='query($repo:String!,$cursor:String){repository(owner:"elsa-workflows",name:$repo){'+kind+'(first:100,after:$cursor,orderBy:{field:CREATED_AT,direction:DESC}){totalCount pageInfo{endCursor hasNextPage} nodes{number author{login} authorAssociation title url createdAt updatedAt body comments{totalCount} '+fields+'}}}}'
 args={'repo':repo};n=0
 with open(str(file)+'.partial','w') as f:
  while True:
   data=api(query,**args)['repository'][kind]
   for d in data['nodes']:
    n+=1;d['body']=d['body'][:16000];d['repo']=repo;d['kind']=kind;d['user']=(d.get('author') or {}).get('login','');d['num']=('D' if j else 'I')+str(d['number'])
    f.write(json.dumps(d,ensure_ascii=False)+'\n')
   f.flush();print(repo,kind,n,data['totalCount'],flush=True)
   if not data['pageInfo']['hasNextPage']: break
   args['cursor']=data['pageInfo']['endCursor'];time.sleep(.18)
 os.rename(str(file)+'.partial',file)
if __name__=='__main__':
 jobs=[(s,'discussions') for s in ['elsa-studio','elsa-core','elsa-foundation','elsa-guides','elsa-copilot']]+[(s,'issues') for s in ['elsa-studio','elsa-core','elsa-extensions','elsa-foundation','elsa-foundation-studio','elsa-hub','elsa-copilot','elsa-guides']]
 with concurrent.futures.ThreadPoolExecutor(3) as pool:
  work=[pool.submit(load,*a) for a in jobs]
  for f in work:
   try:f.result()
   except Exception as e: print('ERROR',str(e),flush=True)
