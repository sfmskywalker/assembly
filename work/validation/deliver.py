from pathlib import Path
w=Path('work/validation')
source=Path('work/walkthrough.html').read_text()
starter=source[:source.index('<nav aria-label=')].replace('Organizations · A founder’s working day','Organizations · Continuity walkthrough').replace('href="continuity.html">Test continuity →','href="walkthrough.html">← First walkthrough').replace('data-act="reset"','id="reset"')
starter=starter.replace('</style>','''
.spread{padding:30px 0;gap:4.5%}
nav{gap:8px 26px}
.rows{margin-top:16px}
.item{border-top:1px solid #becdc1;padding:9px 0;font-size:15px;display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;font-variant-numeric:tabular-nums}
.item strong{text-align:right}
.item .rust{color:var(--rust)}
.event,.trail{padding:20px 0;border-top:1px solid var(--line)}
.event .row{justify-content:space-between}
.actions{margin-top:14px;gap:10px}
.prevent{color:var(--rust);margin-top:16px;font-size:14px}
.prevent strong{margin-right:5px}
.trail h3{margin-bottom:5px}
.terms{border-top:1px solid var(--line)}.terms p{margin:0 0 16px;max-width:85ch;font-size:15px}
.trail [role=status]{color:var(--muted);font-size:15px}
.trail summary{padding:10px 0;font-size:14px}
@media(max-width:820px){.spread{gap:20px}.legend{gap:9px}nav{justify-content:flex-start;gap:0 20px}.item{font-size:14px;padding:6px 0}.event .actions button{text-align:left}.panel p{font-size:14px}.item strong{text-align:left}}
@media(max-width:520px){header .legend span{width:100%}header .legend{justify-content:space-between}nav{gap:0 16px}.spread{padding:22px 0}nav button{padding:8px 0;font-size:14px}.item{gap:4px 10px}.panel{padding:16px}.actions{display:grid}.actions button{width:100%}}
</style>''')
tail='''<nav aria-label="Continuity cases"></nav>
<div id="update-warning" role="status" class="status alert" hidden>This example changed in another tab. The latest version is shown. Your action was not applied.</div><main id="stage"></main>
<footer><span>Private study · Fictional events · No external actions</span><span id="where"></span></footer>
</div>
<script>
'''+(w/'model.js').read_text()+(w/'case-ui.js').read_text()+'</script>\n</body>\n</html>\n'
Path('outputs/continuity.html').write_text(starter+tail)
