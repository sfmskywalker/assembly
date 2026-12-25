from pathlib import Path
from base64 import b64encode
from html import escape
import json,re
from diagram import generate
root=Path(__file__).parent
brochure=root.parent/'brochure'
out=root.parent.parent/'outputs'
def font(name):
 return 'data:font/woff2;base64,'+b64encode((brochure/name).read_bytes()).decode()
fonts=''.join(f"""@font-face{{font-family:{family};src:url('{font(file+".woff2")}') format('woff2');font-style:{style};font-weight:200 800;font-display:swap}}""" for file,family,style in [('newsreader-latin-standard-normal','News','normal'),('newsreader-latin-standard-italic','News','italic'),('dm-sans-latin-wght-normal','DM','normal')])
mark=re.search(r'<symbol id="mark".*?</symbol>',(brochure/'index.template').read_text()).group()
icons={
'arrow':'M3 12h17m-7-7 7 7-7 7',
'down':'M12 3v17m-7-7 7 7 7-7',
'up':'M12 21V4m-7 7 7-7 7 7',
'back':'M21 12H4m7 7-7-7 7-7',
'building':'M4 21V7l8-4 8 4v14M2 21h20M8 9h1m6 0h1m-8 4h1m6 0h1m-6 8v-4h4v4',
'team':'M13 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M11.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM18 3q0 5 5 5-5 0-5 5 0-5-5-5 5 0 5-5Zm-2 12q5 0 5 6',
'work':'M3 5h6v6H3zM15 14h6v6h-6zM9 8h7q2 0 2 2v4M3 17h8m-3-3 3 3-3 3',
'decision':'M3 5h5v5H3zM16 3h5v5h-5zM16 16h5v5h-5zM8 7.5h2.5q2 0 2-2H16M8 7.5h2.5q2 0 2 2v7q0 2 2 2H16',
'funds':'M3 9h18M3 15h18M7 6v6m10 0v6M13 3v3m-2 12v3',
'book':'M12 6q-4-3-10-2v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15M5 8l4 1m-4 3 4 1M15 9l4-1m-4 5 4-1',
'human':'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-1a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v1Z',
'agent':'M11 3Q10 11 2 12q8 1 9 10 1-9 9-10-8-1-9-9ZM19 2v5m-2.5-2.5h5',
'lock':'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
'check':'M4 12l5 5L20 6',
'out':'M5 19 19 5M6 5h13v13',
'route':'M4 6h16M4 12h16M4 18h16',
'close':'M5 5l14 14m0-14L5 19',
'tools':'M3 6h6v6H3zM15 13h6v6h-6zM9 9h6q3 0 3 3v1M6 12v4q0 2 3 2h2',
'seal':'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6',
'share':'M6 6h12v12H6zM18 5l3-3m-4 0h4v4M7 22H3v-4m0 4 3-3'
}
def ico(n):return f'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-{n}"/></svg>'
defs='<svg height="0" width="0" aria-hidden="true" style="position:absolute"><defs>'+mark+''.join(f'<symbol id="i-{n}" viewBox="0 0 24 24"><path d="{d}"/></symbol>' for n,d in icons.items())+'</defs></svg>'
brand='<span class="brand"><svg aria-hidden="true" viewBox="0 0 40 40"><use href="#mark"/></svg>Autonomous Organizations</span>'
layers=[
 ('People & AI agents','Roles and access','Who can do the work?', 'People and AI agents fill roles. Each role defines which records they can read, which tools they can use and what they can promise.'),
 ('Coordination','Workflows and handoffs','Who acts next?', 'A manager assigns an outcome. A workflow tracks acceptance, deadlines and reviews. The team decides how to do the work.'),
 ('Decision rights','Agreements and limits','May this action proceed?', 'Check the role’s authority, client terms, project limits and available funds. Send approval requests straight to the people who can decide.'),
 ('Shared memory','Decisions and evidence','What survives a change?', 'The brief, versions, decisions and evidence stay with the organization. A replacement with the right permissions can pick up where the last session ended.')]
areas=[
 ('building','Set up an organization','Describe your ambition or adapt a template. Agree on roles, recurring duties, limits and what counts as success.'),
 ('team','Staff the team','Assign people and agents to roles. Grant permission to act, delegate or change policy separately. Arrange cover for absences.'),
 ('work','Direct the work','Talk to a manager or join a specialist directly. Attach feedback to the exact version. The team routes the next step.'),
 ('decision','Resolve decisions','See the recommendation, consequences and work that can continue. Approve once, request changes or amend the agreement.'),
 ('funds','Manage resources','Reserve money and people’s time across projects. Compare committed costs with cash collected before reinvesting.'),
 ('book','Return to the result','Try the work first. Inspect what passed, what failed and who owns the next action. Pause or reassign work while keeping commitments visible.')]
paths=[
 ('Direct review','The reviewer speaks directly to the specialist.','The specialist accepts a finding, corrects the work and returns it to the same reviewer. The manager checks the evidence before reporting completion.','The founder can inspect the result and the review without forwarding a single message.',[(0,1,'Delegate'),(1,2,'Assign'),(2,1,'Accept'),(2,3,'Submit'),(3,2,'Request fix'),(2,3,'Return fix'),(3,1,'Verify the revision'),(1,0,'Brief')]),
 ('Worker leaves','The work stays with the organization.','If the specialist leaves mid-review, the manager arranges cover. A replacement receives the finding, latest version and pending recheck. They need their own authority to act.','The manager remains responsible until the new specialist accepts. The handover appears in the founder’s briefing.',[(0,1,'Delegate'),(1,2,'Assign'),(2,1,'Accept'),(2,3,'Submit'),(3,2,'Request fix'),(3,1,'Report departure'),(1,2,'Reassign'),(2,1,'Accept'),(2,3,'Return fix'),(3,1,'Verify the revision'),(1,0,'Brief')]),
 ('Reserved decision','Only the affected action waits.','A reviewer spots a conflict with a binding rule. The manager sends the authorized owner one recommendation with its consequences. The owner can allow an exception for this action and version alone.','Here the founder owns the rule. Where a client holds the right, the request goes directly to that client.',[(0,1,'Delegate'),(1,2,'Assign'),(2,1,'Accept'),(2,3,'Submit'),(3,1,'Flag a policy conflict'),(1,0,'Ask owner'),(0,1,'Allow once'),(1,2,'Resume'),(2,3,'Resubmit'),(3,1,'Verify the revision'),(1,0,'Brief')])]
actors=[('Founder','Person'),('Manager','AI agent'),('Specialist','AI agent'),('Reviewer','Person')]
sources=[('Elsa Workflows','https://docs.elsaworkflows.io/'),('Cardano · Lock and Spend','https://developers.cardano.org/docs/developers/curriculum/smart-contracts/lock-and-spend/'),('Midnight · Kachina','https://docs.midnight.network/concepts/kachina')]
def ref(idx,label=None):
 n,u=sources[idx]
 return '<a class="source" href="'+u+'" target="_blank" rel="noopener noreferrer">'+(label or n)+ico('out')+'</a>'
def architecture():
 return f'''<div class="architecture">
 <div class="drawing">{generate()}</div>
 <div class="parts" role="group" aria-label="Explore the four parts of the platform">
 {''.join(f'<button type="button" class="part" data-layer="{i}" aria-pressed="{str(i==0).lower()}" aria-controls="inspect"><span class="index">0{i+1}</span><span class="partname">{a}<span>{b}</span></span></button>' for i,(a,b,_,_) in enumerate(layers))}
 </div></div>'''
def route(i):
 html='<div class="timeline" data-sequence="'+str(i)+'" '+('hidden' if i else '')+'><div class="tracks">'
 for k,(n,kind) in enumerate(actors):
  html+=f'<div class="actor">{ico("human" if kind=="Person" else "agent")}<b>{n}</b><small>{kind}</small></div>'
 html+='</div><ol>'
 for pos,(src,dst,t) in enumerate(paths[i][4]):
  tone='special' if (i==1 and pos>=5 and t in ['Reassign','Accept','Report departure']) or (i==2 and t in ['Flag a policy conflict','Ask owner','Allow once']) or (i==0 and set([src,dst])==set([2,3])) else ''
  html+=f'''<li class="step {tone}" style="--start:{min(src,dst)*25+12.5}%;--span:{abs(dst-src)*25}%">
    <span class="sr">{actors[src][0]} to {actors[dst][0]}. </span><span class="shaft {"left" if dst<src else "right"}"><span>{t}</span></span></li>'''
 return html+'</ol></div>'
def switcher(key,labels,sel=0):
 return f'<div class="switch" role="group" aria-label="{key}">'+''.join(f'<button aria-pressed="{str(i==sel).lower()}" data-choice="{i}">{t}</button>' for i,t in enumerate(labels))+'</div>'
def areas_html():
 return ''.join(f'<article>{ico(k)}<h3>{title}</h3><p>{body}</p></article>' for k,title,body in areas)
methods=[
 ('Intermediary','Independent custody','Who holds the money?','If payment needs protection, both parties can choose an intermediary to hold the fee, receive claims and release or return funds under agreed terms.','An independent provider’s funding record and the agreed route to release, refund or dispute.','Both parties rely on the provider to safeguard the funds, keep evidence and remain available.'),
 ('Cardano','Conditional settlement','Are the funds set aside?','A smart contract could lock the agreed asset under specific spending conditions. A claimant or authorized service submits a transaction when those conditions are met. A deadline alone moves no money.','The asset reserved for this agreement, its release rules and, later, the confirmed settlement.','An agreed recipient still establishes delivery. A neutral reviewer handles contested quality. A timely dispute must block routine release.'),
 ('Midnight','Private verification','Was the agent authorized?','With a zero-knowledge proof, a company could show that a specific offer fits the agent’s mandate while keeping the wider budget private.','A proof of the agreed statement against a particular record and rule, with only the required facts disclosed.','Someone still has to establish the authority, freshness and completeness of the inputs. A proof about a budget does not reserve funds.')]
def method_html(i):
 name,kind,heading,body,show,trust=methods[i]
 return f'''<article class="method" data-method="{i}" {'hidden' if i!=1 else ''}><div><p class="label">{kind}</p><h3>{heading}</h3><p>{body}</p></div><div class="verification"><h4>{ico('seal')}What the other party can check</h4><p>{show}</p><h4>{ico('human')}Where trust remains</h4><p>{trust}</p></div></article>'''
def prepare():
 s=(root/'platform.html').read_text()
 s=s.replace('@@SYSTEM@@',(root/'system.inc').read_text())
 s=s.replace('@@PRINT@@',(root/'print.inc').read_text())
 pm=architecture().replace('id="','id="pr-').replace('href="#','href="#pr-').replace('url(#','url(#pr-').replace('aria-controls="inspect"','')
 s=s.replace('@@PRINTMAP@@',pm).replace('@@PRINTROUTE@@',route(0))
 css=(root/'platform.css').read_text()+'\n'+(root/'print.css').read_text()
 js=(root/'platform.js').read_text()
 parts={'FONTS':fonts,'CSS':css,'DEFS':defs,'BRAND':brand,'DIAGRAM':architecture(),'AREAS':areas_html(),'LAYERHEADER':layers[0][2],'LAYERBODY':layers[0][3],'LAYERDATA':json.dumps(layers,ensure_ascii=False),'JS':js,'ROUTES':''.join(route(i) for i in range(3)),'PATHS':''.join(f'<article data-path="{i}" {"hidden" if i else ""}><h3>{r[1]}</h3><p>{r[2]}</p><p class="annotation">{r[3]}</p></article>' for i,r in enumerate(paths)),'ROUTEBUTTONS':switcher('Handoff path',[r[0] for r in paths]),'METHODBUTTONS':switcher('Assurance option',[m[0] for m in methods],1),'METHODS':''.join(method_html(i) for i in range(3)),'REFS':' '.join(ref(i) for i in range(3)),'ELSA':ref(0),'PRINTLAYERS':''.join(f'<div><h3>{c}</h3><p>{d}</p></div>' for a,b,c,d in layers),'PRINTMETHODS':''.join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a,b in [('Trusted intermediary','A provider can confirm funds, take claims and settle disputes under agreed terms. Both parties depend on its records and availability.'),('Cardano','Locked assets could back a promise. A claimant still submits a qualifying release or refund transaction. A timely dispute must block routine release.'),('Midnight','A proof could show an offer fits a private mandate. It relies on current, trustworthy records and reserves no money.')])}
 for k,v in parts.items():s=s.replace('@@'+k+'@@',v)
 s=re.sub(r'@@icon:(\w+)@@',lambda m:ico(m.group(1)),s)
 assert '@@' not in s
 lic='\n'.join((brochure/f).read_text() for f in ('dm-license.txt','news-license.txt'))
 s=s.replace('</head>','<!-- Embedded font licenses\n'+lic.replace('--','—')+'\n-->\n</head>')
 (out/'inside-the-platform.html').write_text(s)
if __name__=='__main__':prepare()
