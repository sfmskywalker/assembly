from pathlib import Path
import base64,json,subprocess
root=Path(__file__).resolve().parent
art=root.parent/'brochure'
lucide='/Users/sipke/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/lucide'
def data(f):
 return 'data:'+('font/woff2' if f.endswith('.woff2') else 'image/webp')+';base64,'+base64.b64encode((art/f).read_bytes()).decode()
icons='List Filter Columns3 UserCog ArrowRight ArrowLeft ArrowUpRight ArrowDownRight X Check CheckCheck CircleCheck CircleAlert CircleHelp Building2 UserRound Users UserRoundCheck ChevronDown ChevronRight Search ShieldCheck LockKeyhole PackageOpen Palette Layers LayoutGrid Inbox CircleDollarSign BriefcaseBusiness FileText FileCheck2 BookOpen Clock3 ListChecks Eye RotateCcw GalleryHorizontalEnd Settings2 Settings Landmark PenLine Handshake Boxes Pause Play ListTree Compass ChartNoAxesCombined Activity Bell Mail History MessageSquareText MessageCircle ArrowUpDown TrendingUp Wallet Cards Contact RoundUser Pin CirclePause ScrollText PanelsTopLeft Laptop Globe GitBranch Telescope Shield Landmark PanelLeft Scale Send Store Archive BookMarked KeyRound Ban Network RefreshCw Plus Minus Unplug Radio Logs FolderKanban Sparkles ChevronLeft Fingerprint ShieldAlert Database Zap Ellipsis Network SlidersHorizontal Headset NotebookPen ReceiptText UserPlus LogIn Lightbulb GitPullRequest Headphones Wrench'.split()
js='const L=require('+json.dumps(lucide)+');console.log(JSON.stringify(Object.fromEntries('+json.dumps(icons)+'.map(k=>[k,L[k]]))))'
glyphs=json.loads(subprocess.check_output(['node','-e',js]))
pictures={n:data(n+'.webp') for n in ('desk','coast','past','port','press','concert')}
sources=json.loads((root.parent/'funding-scan/evidence.json').read_text())['items']
for i in sources:
 for key in ['req','more','foot']: i.pop(key,None)
payload=json.dumps(dict(g=glyphs,img=pictures,ideas=sources),ensure_ascii=False).replace('</','<\\/')
fonts=''.join('@font-face{font-family:'+name+';font-weight:100 900;font-style:'+style+';src:url('+data(file+'.woff2')+') format("woff2");font-display:swap}' for name,style,file in [('DM','normal','dm-sans-latin-wght-normal'),('News','normal','newsreader-latin-standard-normal'),('News','italic','newsreader-latin-standard-italic')])
licenses='\n'.join(p.read_text() for p in (art/'dm-license.txt',art/'news-license.txt',Path(lucide)/'LICENSE')).replace('--','- -')
doc='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Assembly · Product walkthrough</title><style>'''+fonts+(root/'style.css').read_text()+(root/'workspace.css').read_text()+(root/'projects.css').read_text()+'''</style><!--'''+licenses+'''--></head><body><div id="app"></div><dialog id="modal" aria-labelledby="modalName"></dialog><div id="notice" role="status"></div><script>const {g,img,ideas}='''+payload+';\n'+(root/'app.js').read_text()+'\n'+(root/'workspace.js').read_text()+'\n'+(root/'projects.js').read_text()+'\nrender();'+'</script></body></html>'
assert '/Users/' not in doc and 'outlook.office' not in doc
target=root.parents[1]/'outputs'/'platform-walkthrough.html'
target.write_text(doc)
print(target, target.stat().st_size)
