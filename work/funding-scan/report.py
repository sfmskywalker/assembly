from pathlib import Path
from html import escape as E
from base64 import b64encode
import json
base=Path(__file__).resolve().parents[2]
evidence=json.loads(Path('evidence.json').read_text());items=evidence['items'];totals=evidence['totals']
def link(title,url):return f'<a target="_blank" rel="noopener noreferrer" href="{E(url)}">{E(title)} ↗</a>'
def links(rows):return '<div class="refs">'+''.join(link(t,u) for t,u in rows)+'</div>'
def cite(a):
 label=a['repo'].replace('elsa-','').title()+' '+a['type'].lower()+' #'+str(a['number'])
 return f"""<div class="cite"><div>{link(label,a['link'])}<small>@{E(a['name'])} · {a['date']}</small></div><p>{E(a['text'])}</p></div>"""
def item(c):
 n=c['n']
 return f"""<details class="feature" id="feature-{n}">
 <summary><span class="rank">0{n}</span><span class="title"><span class="tag">{c['area']}</span><span class="label">{E(c['name'])}</span></span><span class="count">{c['signal']}</span><span class="plus" aria-hidden="true"></span></summary>
 <div class="inside">
 <h2>{E(c['title'])}</h2><p>{E(c['why'])}</p>
 <div class="pair"><div><h3>Who could sponsor it</h3><p>{E(c['who'])}</p></div><div><h3>What they could fund together</h3><p>{E(c['offer'])}</p></div></div>
 <h3>What people asked for</h3><div class="evidence">{''.join(cite(a) for a in c['sources'])}</div>
 <p class="note">{E(c['foot'])}</p>{links(c.get('more',[]))}
 <h3>What already exists</h3><p>{E(c['now'])}</p>{links(c['refs'])}
 <div class="test"><h3>Try it before building</h3><p>{E(c['test'])}</p><p><b>When to stop</b> · {E(c['risk'])}</p></div>
 </div></details>"""
def face(name,file,style='normal'):
 raw=b64encode((base/'work/brochure'/file).read_bytes()).decode()
 return '@font-face{font-family:'+name+';font-style:'+style+';font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,'+raw+') format("woff2")}'
fonts=face('DM','dm-sans-latin-wght-normal.woff2')+face('News','newsreader-latin-standard-normal.woff2')+face('News','newsreader-latin-standard-italic.woff2','italic')
licenses='\n'.join((base/'work/brochure'/f).read_text()for f in ['dm-license.txt','news-license.txt']).replace('--','- -')
css=(Path('report.css')).read_text()
fields=''.join(item(c)for c in items)
cut=''.join(f'<h3>{E(name)}</h3><p>{E(desc)}</p>'+links(urls)for name,desc,urls in evidence['exclusions'])
method=''.join(f'<tr><td>{r}</td><td>{v[0]:,}</td><td>{v[1]:,}</td></tr>'for r,v in totals.items())
s=f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Fund an Elsa Feature · Five sponsorship candidates</title><style>{fonts}{css}</style><!--{licenses}--></head><body>
<header><div class="wrap"><div class="brand"><svg width="35" height="32" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 36 32" aria-hidden="true"><path d="M5 24H31M18 7V24"/><g fill="currentColor"><circle cx="5" cy="24" r="3"/><circle cx="18" cy="7" r="3"/><circle cx="31" cy="24" r="3"/></g></svg> Fund an Elsa Feature</div><span>Research · 24 December 2026</span></div></header>
<main><div class="hero"><div class="wrap"><div class="tag">Elsa 3 &nbsp; / &nbsp; Pooled funding</div><h1>What would be worth <br><em>building together?</em></h1>
<p>Five needs that came up independently in the Elsa community. Each has a shared deliverable and a way to test its value before writing code.</p>
<div class="stats"><span><b>7,923</b> issues</span><span><b>1,394</b> discussions</span><span><b>8</b> repositories</span></div></div></div>
<div class="wrap paper">
 <div class="intro"><span class="tag">The shortlist</span><button hidden id="toggle">Expand all</button></div>
 <p class="hint">Ranked by the case for a first paid pilot. Counts refer to distinct authors of the linked opening posts. No company or budget has been verified.</p>
 {fields}
 <section class="next"><span class="tag">Before anyone commits</span><h2>One outcome, three independent buyers.</h2><p>Start with the exact child run. Have each operator show how they find it today. If the same improvement helps three companies, give them the same acceptance test, supported version, price and deadline. Check delivery cost, then ask each budget owner to approve a conditional order. Fewer than three matching orders means no shared build and no charge.</p></section>
 <details class="extra"><summary>What missed the cut <span class="plus" aria-hidden="true"></span></summary><div class="extraBody">{cut}</div></details>
 <details class="extra"><summary>How the requests were checked <span class="plus" aria-hidden="true"></span></summary><div class="extraBody"><p>I screened issue and discussion titles and opening text from the public Elsa repositories below, including closed threads. Long posts were limited to their first 16,000 characters for screening. I checked selected conversations, replies and source files in more detail.</p>
 <table><thead><tr><th>Repository</th><th>Issues</th><th>Discussions</th></tr></thead><tbody>{method}</tbody><tfoot><tr><th>Total</th><th>7,923</th><th>1,394</th></tr></tfoot></table>
 <h3>Independent requests</h3><p>Each feature has at least two separately authored opening posts describing the same need. Repeat posts, conversions, votes, enthusiastic replies, automated planning work and maintainer answers do not increase the count. One requester was a project member, identified above. GitHub handles cannot establish separate employers, current need or a purchasing decision.</p>
 <h3>Why this order</h3><p>I prioritized a recurring business cost, a single deliverable several teams could accept, and an inexpensive test. I lowered the priority when current features could solve the problem, when the requested versions differed, or when delivery depended on a large support commitment. The rankings reflect that judgment. The counts only include the examples cited here.</p>
 <h3>Version boundary</h3><p>The first pilot assumes Elsa 3. I checked the {link('Elsa Core source snapshot','https://github.com/elsa-workflows/elsa-core/tree/6d53b21572f289358d0f9f741f31f9114f74458d')} and related maintainer replies. The default branch can differ from installed packages. Check the buyer’s own host and edition in the first conversation. No runtime tests, outreach or sales took place.</p></div></details>
 <footer>Independent working assessment · GitHub links open online · No funding round is open</footer>
</div></main>
<script>
const parts=[...document.querySelectorAll('details')], toggle=document.querySelector('#toggle');
function update(){{toggle.textContent=parts.every(p=>p.open)?'Collapse all':'Expand all'}}
toggle.hidden=false;toggle.onclick=()=>{{let value=!parts.every(p=>p.open);parts.forEach(p=>p.open=value);update()}};
parts.forEach(p=>p.addEventListener('toggle',update));
function selectPart(){{const el=document.getElementById(location.hash.slice(1));if(el?.tagName==='DETAILS'){{el.open=true;el.scrollIntoView()}}}}
window.addEventListener('hashchange',selectPart);selectPart();
let prev=[];window.addEventListener('beforeprint',()=>{{prev=parts.map(p=>p.open);parts.forEach(p=>p.open=true)}});window.addEventListener('afterprint',()=>parts.forEach((p,i)=>p.open=prev[i]));
</script></body></html>"""
assert all(y not in s.lower() for y in ('outlook.office','/users/sipke/','file:///','script src='))
(base/'outputs/fund-an-elsa-feature.html').write_text(s)
