"""Compose both offline editions into one document, without frames or external assets."""
from pathlib import Path
import re
from scene import street
root=Path(__file__).resolve().parent
out=root.parent.parent/'outputs'
a=(out/'what-would-you-start.html').read_text()
b=(out/'inside-the-platform.html').read_text()
a=a.replace('Ratner','Redmer').replace('RATNER','REDMER')
def only(s,before,after):
    assert before in s and after in s.split(before,1)[1], (before,after)
    return s.split(before,1)[1].split(after,1)[0]
def replace(s,old,new):
    assert s.count(old)==1, (old,s.count(old))
    return s.replace(old,new)
def splitlist(sel):
    # Split selector lists only at the top level, preserving :not() and :has().
    depth=start=0
    for i,c in enumerate(sel):
        if c in '([':depth+=1
        if c in ')]':depth-=1
        if c==',' and depth==0:
            yield sel[start:i].strip()
            start=i+1
    yield sel[start:].strip()
def scope(css,edition):
    prefix=':where(.'+edition+')'
    def selector(t):
        if t==':root':return prefix
        if t in ('body','html'):return prefix
        if t.startswith(('body:has','html:has')):return t
        if t.startswith('body>'):return prefix+t[4:]
        return prefix+' '+t
    def rule(m):
        key=m[1].strip()
        if key.startswith('@media'):return '\n'+key+'{'
        assert not key.startswith('@'),key[:120]
        return '\n'+','.join(selector(k) for k in splitlist(key))+'{'
    return re.sub(r'(?:^|(?<=[{}]))([^{}]+)\{',rule,css)
def style_parts(s):
    css=only(s,'<style>','</style>')
    fonts,css=css.split(':root',1)
    css=':root'+css
    css=re.sub(r'@page\s*\{[^{}]+\}', '', css)
    return fonts,css
fonts,acss=style_parts(a)
_,bcss=style_parts(b)
# The landing art and audio stay in the document once. CSS selectors share a
# page but keep separate typesetting and color variables in the two chapters.
bcss=re.sub(r'\bh1\b', '.chapter-heading', bcss)
css=fonts+scope(acss,'vision')+scope(bcss,'platform')+'\n'+(root/'combined.css').read_text()
css+='\n'+(root/'economy.css').read_text()
head=a.split('<style>')[0]
head=re.sub('<title>.*?</title>', '<title>Autonomous Organizations · A proposal for Joey and Redmer</title>',head)
head=re.sub('<meta name="description".*?>','<meta name="description" content="Sipke’s proposal for Joey and Redmer. Explore six organizations, the platform that keeps their work moving and a shared economy where they can find customers together.">',head)
licenses='<!-- Embedded font licenses'+only(a,'<!-- Embedded font licenses','-->')+'-->'
defs=only(a,'<body id="top">','<header>')
extra=only(b,'<defs>','</defs>')
extra=re.sub(r'<symbol id="mark".*?</symbol>','',extra)
defs=defs.replace('</defs>',extra+'</defs>')
def icon(name):
    return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><use href="#'+name+'"/></svg>'
brand=only(a,'<header><div class="frame">','<nav')
menu=[('architecture','building','Architecture'),('capabilities','team','Capabilities'),('collaboration','work','People and agents'),('autonomy','decision','Autonomy and budgets'),('connections','tools','Tools and services'),('trust','seal','Blockchain')]
links=''.join(f'<a href="#{ref}">{icon("i-"+k)}{label}</a>' for ref,k,label in menu)
top=f'''<a class="skip" href="#question">Skip to the proposal</a>
<div class="vision topbar">
<header><div class="frame">{brand}
<button id="menuToggle" aria-expanded="false" aria-controls="siteNav">Explore {icon('i-route')}</button>
<nav id="siteNav" aria-label="In this proposal">
 <a href="#idea" class="chapter-link">The idea</a>
 <a href="#teams" class="chapter-link">Six organizations</a>
 <div class="chapter-group">
  <a href="#architecture" class="chapter-link">The platform</a>
  <button id="platformToggle" aria-label="Platform sections" aria-expanded="false" aria-controls="sectionIndex"><svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></button>
  <div id="sectionIndex">{links}</div>
 </div>
 <a href="#economy" class="chapter-link">Shared economy</a>
 <a href="#invitation" class="chapter-link" aria-label="A note for Joey and Redmer">For Joey &amp; Redmer <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M6 19h13V6"/></svg></a>
</nav>
</div></header>
<div id="readline" aria-hidden="true"></div></div>'''
v=only(a,'<main>','<section id="invitation"')
v=v.replace('id="question"', 'id="question" tabindex="-1"')
v=v.replace('A proposal by Sipke','<span class="byline">A proposal by Sipke</span><span class="personal">From Sipke to Joey &amp; Redmer</span>')
v=replace(v,'</p></div></div>\n<svg aria-hidden="true" class="waves"', f'''</p>
<a href="#architecture" class="link dive">See how the platform works {icon('down')}</a>
<a href="#economy" class="link dive">Explore the shared economy {icon('down')}</a></div></div>
<svg aria-hidden="true" class="waves"''')
v=v.replace('class="ambition"', 'class="ambition" id="ambition"')
v=replace(v,'I’d give it room to try. If a sale depended on my personal involvement, I’d want to discuss that first.', 'I’d give it room to try. If a sale depended on my personal involvement, I’d want to discuss that first.</p>\n<p>Now imagine these organizations could do business with each other. The studio might buy a tool from one team and compose the soundtrack for another team’s game.')
invitation='<section id="invitation"'+only(a,'<section id="invitation"','</main>')
invitation=replace(invitation,'Could we come back on Monday and try the result without any of us having to relay a single message?</p>', 'Could we come back on Monday and try the result without any of us having to relay a single message?</p>\n<p class="market-invite">Then I’d love to take it one step further. What’s something you’d happily pay to have built if two other companies shared the cost?</p>')
platform=only(b,'<main>','</main>')
platform=replace(platform,'<h1 id="mainTitle">','<h2 class="chapter-heading" id="mainTitle" tabindex="-1">').replace('</h1>','</h2>')
platform=re.sub('<div class="mobilelinks frame".*?</div>','',platform)
platform=platform.replace('id="next"','id="nextLayer"')
platform=platform.replace('<section class="frame closing">','<section class="challenge"><div class="frame closing"><div>').replace('A design test for partners','A test for the platform').replace('tomorrow?</em></h2>', 'tomorrow?</em></h2></div>').replace('rights it was given.</p>\n</section>','rights it was given.</p></div>\n</section>')
platform=platform.replace('<h2>If an agent disappeared tonight,<br>','<h2>If an agent disappeared tonight,')
platform=replace(platform,'Compare the options','Explore three ways to check a promise')
def market(file):
    return (root/file).read_text().replace('@@SCENE@@',street())
platform=replace(platform,'<section class="challenge">',market('economy.inc')+'\n<section class="challenge">')
sources='<div class="sources">'+only(b,'<div class="sources">','</div>')+'</div>'
sources=sources[:-6]+' <a class="source" href="https://docs.midnight.network/concepts/zswap" target="_blank" rel="noopener noreferrer">Midnight · Zswap<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-out"/></svg></a></div>'
foot=only(a,'<footer>','</footer>').replace('Partner proposal · The stories and preview are illustrative.','Partner proposal · The stories and controls illustrate a proposed platform.')
foot='<footer><div class="platform"><div class="frame">'+sources+'</div></div><div class="vision">'+foot+'</div></footer>'
dialogs='<dialog id="movie"'+only(a,'<dialog id="movie"','<script>')
dialogs=replace(dialogs,'</div></div></dialog>',f'''<a id="storyLink" href="#architecture"><span></span>{icon("down")}</a>
</div></div></dialog>''')
platformtail=only(b,'</footer>','<script>')
platformtail=platformtail.replace('<h1>','<h2 class="chapter-heading">').replace('</h1>','</h2>')
platformtail=platformtail.replace('capabilities &nbsp; / &nbsp; 01','capabilities &nbsp; / &nbsp; 02').replace('external trust &nbsp; / &nbsp; 02','external trust &nbsp; / &nbsp; 03')
platformtail=replace(platformtail,'When needed, an intermediary, locked funds on Cardano or a private proof on Midnight could back a specific promise.', 'An intermediary or Cardano could protect funds. Midnight could let partners verify a shared award privately.')
start,closing,rest=platformtail.rpartition('</div>')
assert closing and not rest.strip()
platformtail=start+market('economy-print.inc')+closing+rest
context=f'''<aside id="storyContext" class="vision" aria-label="From the story" tabindex="-1" hidden>
<div class="frame"><div class="visual" id="contextArt" aria-hidden="true"></div>
<div><b></b><p></p></div><button id="returnStory">{icon('i-back')} Back to the story</button></div></aside>'''
scriptA=only(a,'<script>','</script>')
scriptA=scriptA.replace("querySelectorAll('dialog')","querySelectorAll('#movie, #story')")
scriptA=scriptA.replace("'Read the invitation','invite'", "'Explore the platform','platform'")
scriptA=replace(scriptA,"following=data[7];","following=data[7];\n const [label,target]=routes[key];$('#storyLink span').textContent=label;$('#storyLink').href='#'+target;")
scriptA=re.sub(r" if\(following==='invite'\).*?\n", """ if(following==='platform'){finish(story);goToPart('architecture',0)}
""",scriptA)
scriptA=scriptA.replace('const stories={', (root/'routes.js').read_text()+'\nconst stories={')
scriptB=only(b,'<script>','</script>').replace("$('#next')","$('#nextLayer')")
js='(()=>{\n'+scriptA+'\n})();\n(()=>{\n'+scriptB+'\n})();\n'+(root/'navigation.js').read_text()
js+='\n'+(root/'economy.js').read_text()
page=f'''{head}<style>{css}</style>
<noscript><style>.action,.read,#menuToggle,#platformToggle,#storyLink{{display:none!important}}.buttons{{margin-top:24px}}@media(max-width:900px){{.topbar{{position:static!important}}#siteNav{{display:flex!important;position:static!important;flex-wrap:wrap;flex-direction:row!important;gap:12px!important;padding:12px 0!important;box-shadow:none!important}}.topbar header,.topbar header .frame{{height:auto!important;flex-wrap:wrap;padding-top:10px}}#sectionIndex{{display:none!important}}}}</style></noscript>
{licenses}</head>
<body id="top">{defs}{top}
<main>
<div class="vision" id="vision">{v}</div>
<div class="platform" id="platform">{context}{platform}</div>
<div class="vision" id="letter">{invitation}</div>
</main>
{foot}
<div class="vision">{dialogs}</div>
<div class="platform" id="extras">{platformtail}</div>
<script>{js}</script>
</body></html>'''
ids=re.findall(r'\bid="([^"]+)"',page)
assert len(ids)==len(set(ids)),{x for x in ids if ids.count(x)>1}
assert not any(k in page.lower() for k in ('ratner','file:///','/users/sipke','<iframe','@@','<script src='))
assert page.count('data:font/woff2;')==3
assert page.count('data:image/webp;')==8 and page.count('data:audio/mpeg;')==1
target=out/'autonomous-organizations.html'
target.write_text(page)
print(target.name, len(page.encode()),'bytes')
