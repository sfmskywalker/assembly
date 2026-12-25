"""Small engraved street scene shared by the screen and print chapters."""
def street():
    homes = [
      ('M-40 0V-63L-31-68V-76H-22V-85H-12V-94H12V-85H22V-76H31V-68L40-63V0Z', 'M-44-63H44M-40-35H40M-9-83H9M-34-5H-11M11-5H34M-9 0V-24Q0-34 9-24V0',[(x,y) for x in [-25,0,25] for y in [-49,-17] if x or y<-30]),
      ('M-42 0V-64H-27V-99H26V-48H42V0Z','M-30-94H29M-27-64V0M26-48V0M-44-59H-27M26-43H44M-18-99V-106H-8V-99M-8 0V-19H8V0M0-19V0',[(x,y) for x in [-14,0,14] for y in [-80,-57,-34]]+[(-35,-44),(-35,-22),(34,-28)]),
      ('M-45 0V-51L-16-69V-51L14-69V-51L29-60V-93H39V-66L45-69V0Z','M-45-46H45M-45-27H45M25-93H43M-35 0V-19H-7V0M-31-13H-11M-31-8H-11M-31-3H-11M5 0V-17H17V0M25 0V-17H37V0',[(x,-36) for x in [-34,-17,0,17,34]]),
      ('M-41 0V-65L0-95L21-79V-92H30V-72L41-65V0Z','M-46-65L0-100L46-65M-44-63H44M-41-34H41M-10 0V-25H10V0M-14-25H14M-35-5H-15M15-5H35M-5-76A5 5 0 1 0 5-76A5 5 0 1 0-5-76',[(x,y) for x in [-26,0,26] for y in [-49,-17] if x or y<-30])
    ]
    chunks=['''<svg class="market-scene" viewBox="0 0 580 278" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
      <g stroke="#689998" opacity=".42" stroke-width="1">
       <path d="M12 115H568M16 121H34M107 121H148M271 121H301M410 121H442M542 121H562M146 91V114M142 98Q133 84 146 66Q159 84 150 98M457 89V114M453 96Q444 82 457 64Q470 82 461 96"/>
       <path d="M45 10q5-4 10 2q4-8 12-6M94 21q4-4 8 1q3-6 10-5M288 27q6-5 12 1q6-9 14-7M415 12q4-4 10 1q4-7 11-5"/>
      </g>''']
    for i,((outline,detail,windows),x) in enumerate(zip(homes,[75,218,362,505])):
        color=['#91dfce','#a7d6e5','#f8c393','#ffdb89'][i]
        chunks.append(f'<g class="house house-{i}" transform="translate({x} 115)" stroke="{color}" stroke-width="1.85"><path fill="#143d46" d="{outline}"/><path d="{detail}"/>')
        for n,(xx,yy) in enumerate(windows):
            chunks.append(f'<rect x="{xx-3.5}" y="{yy-5.3}" width="7" height="10.6" fill="{color if n%3!=1 else "none"}" fill-opacity=".72" stroke-width="1.1"/>')
        chunks.append('</g>')
    states=[('signal','One shared question',''),('hosted','Insufficient backing',''),('local','€12,000 reserved','€4,000'),('award','One €12,000 order','€4,000'),('fourth','€12,000 in total','€3,000')]
    for state,title,amount in states:
        chunks.append(f'<g class="scene-{state}">')
        for j,x in enumerate([75,218,362,505][:4 if state=="fourth" else 3]):
            # Space for a fourth building is kept only on the last plate.
            x=x+(72 if state!='fourth' else 0)
            end=[212,290,368][j] if state!='fourth' else [193,254,326,387][j]
            y=158 if amount else 129
            dash='stroke-dasharray="4 7"' if not amount else ''
            color='#87b5b8' if not amount else '#8ed6c4'
            if amount:chunks.append(f'<text x="{x}" y="148" fill="#fbf8ef" font-size="22" font-weight="550" text-anchor="middle">{amount}</text>')
            chunks.append(f'<path d="M{x} {y} C{x} 198 {end} 174 {end} 213" stroke="{color}" stroke-width="1.9" {dash}/><circle cx="{x}" cy="{y}" r="3" fill="{color}"/><circle cx="{end}" cy="212" r="3" fill="{color}"/>')
        fill='#ffe0a2' if state!='hosted' else '#cfdfdf'
        chunks.append(f'<rect x="132" y="214" width="316" height="55" rx="27.5" stroke="{fill}" stroke-width="1.6" fill="#123d46"/><text x="290" y="249.5" text-anchor="middle" fill="{fill}" font-weight="600" font-size="23.5">{title}</text></g>')
    return ''.join(chunks)+'</svg>'
