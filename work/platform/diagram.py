"""The functional map, drawn as inline vector artwork for both editions."""
from math import cos,sin,pi
def generate():
    # Coordinate system shared by the four planes.
    ids=['team','flow','rules','memory']
    paints=[('#ffe2a1','#9d693a','#5b4130','#382e26'),('#95e8df','#277977','#16565b','#103b47'),('#ffb38b','#a15a4e','#70433d','#432f32'),('#99c9fa','#3f719b','#274f71','#1a394f')]
    levels=[114,241,368,495]
    out=[]
    emit=out.append
    emit('''<svg class="stack" viewBox="0 0 456 596" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>
    <pattern id="grid" patternUnits="userSpaceOnUse" width="56" height="22.4"><path d="M0 0L56 22.4M0 22.4L56 0" stroke="#fbfcf1" stroke-width=".6" opacity=".22"/></pattern>
    <pattern id="hatch" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M0 4L4 0" stroke="#d7eff2" stroke-width=".6" opacity=".45"/></pattern>
    <linearGradient id="glass" x1="0" x2="0.94" y1="0" y2=".37"><stop stop-color="#f8f6df" stop-opacity=".18"/><stop offset=".45" stop-color="#f7fcfc" stop-opacity="0"/><stop offset=".95" stop-color="#ddf8ff" stop-opacity=".09"/></linearGradient>
    <path id="deck" d="M-180 -4L-12 -72Q0 -77 12 -72L180 -4Q190 0 180 4L12 72Q0 77 -12 72L-180 4Q-190 0 -180 -4Z"/>
    <path id="lip" d="M-185 0Q-185 2 -180 4L-12 72Q0 77 12 72L180 4Q185 2 185 0V12Q185 14 180 16L12 84Q0 89 -12 84L-180 16Q-185 14 -185 12Z"/>
    <path id="star" d="M0 -14Q2 -2 14 0Q2 2 0 14Q-2 2 -14 0Q-2 -2 0 -14Z"/>
    <g id="person"><circle cy="-5.5" r="5.6" fill="currentColor"/><path d="M-10.8 9.3Q-10.1 2.8 -4 1.4Q0 3.2 4 1.4Q10.1 2.8 10.8 9.3Q0 15.6 -10.8 9.3Z" fill="currentColor"/></g>
    <path id="lozenge" d="M-23 0L0 -10L23 0L0 10Z"/>
    <path id="flap" d="M-23 0L0 10L23 0L23 6L0 16L-23 6Z"/>''')
    for i,(l,m,a,b) in enumerate(paints):
        emit(f'''<linearGradient id="top{i}" x1="0" y1="0" x2=".95" y2="1"><stop stop-color="{a}"/><stop offset=".6" stop-color="{b}"/><stop offset="1" stop-color="{a}"/></linearGradient>
        <linearGradient id="side{i}"><stop stop-color="{a}"/><stop offset=".495" stop-color="{m}"/><stop offset=".505" stop-color="{b}"/><stop offset="1" stop-color="{a}"/></linearGradient>''')
    emit('</defs>')
    emit('''<path d="M27 109V513M224 5V590M421 109V513M9 112L224 26L439 112M9 507L224 593L439 507" stroke="#bce3d6" stroke-dasharray="2 6" opacity=".24"/>
    <path d="M20 107h14m-7 -7v14M20 513h14m-7 -7v14M414 107h14m-7 -7v14M414 513h14m-7 -7v14" stroke="#9fcdbf" opacity=".48"/>''')
    for i in reversed(range(4)):
        c,m,a,b=paints[i]
        emit(f'<g class="slab slab-{i}" data-plate="{i}" transform="translate(224 {levels[i]})" color="{c}">')
        if i!=3:
            for x in [-137,-94,94,137]:
                y=74-abs(x)*.405
                emit(f'<path d="M{x} {y:.2f}v55" stroke="{c}" stroke-dasharray="2.5 4" opacity=".57" stroke-width="1.1"/><circle cx="{x}" cy="{y+55:.2f}" r="2" fill="{c}"/>')
        emit(f'''<g stroke="{c}"><use href="#lip" fill="url(#side{i})" stroke-width=".95"/><use href="#lip" fill="url(#hatch)" opacity=".55"/>
        <use href="#deck" fill="url(#top{i})" stroke-width="1.6"/><use href="#deck" fill="url(#grid)" stroke="none"/>
        <use href="#deck" fill="url(#glass)" stroke="none"/>
        <use href="#deck" transform="scale(.915 .90)" opacity=".54" stroke-width="1"/>
        <path d="M-125 33l49 20m4 1.5 8 3.2" stroke-width="1.7" opacity=".9"/>
        <path d="M-129 1L0 -51L129 1L0 53Z" stroke-width=".9" opacity=".36" stroke-dasharray="4 5"/>
        <circle cx="185" cy="5" r="3.3" fill="{c}"/><path d="M190 5H229" stroke-width="1.4" opacity=".9"/>
        </g>''')
        for j in range(3):
            emit(f'<circle cx="{124-8*j}" cy="{31.2+3.26*j}" r="1.8" fill="{c}"/>')
        if i==0:
            emit('''<g stroke="currentColor" stroke-width="1.6">
            <path d="M-105 1L0 -40L105 1L0 44Z" opacity=".95"/><path d="M-105 1H105M0 -40V44" stroke-dasharray="2 4" opacity=".7"/>
            <ellipse cy="1" rx="22" ry="9" fill="#6a5132"/><ellipse cy="1" rx="12" ry="5" fill="#ffe5ae"/></g>''')
            for n,(x,y) in enumerate([(0,-35),(-98,4),(98,4),(0,43)]):
                emit(f'<g transform="translate({x} {y})"><ellipse rx="25" ry="9" transform="translate(0 1)" stroke="currentColor" fill="#1a2c2f"/><ellipse rx="16" ry="5" fill="#b48650"/><path d="M0 0V-18" stroke="currentColor" stroke-width="2.3"/>')
                if n in [0,2]:
                    emit('''<rect x="-20" y="-53" width="40" height="40" rx="10" stroke="currentColor" stroke-width="1.6" fill="#172f37"/><rect x="-17" y="-50" width="34" height="34" rx="8" fill="#614735"/><use href="#star" fill="currentColor" transform="translate(0 -33) scale(.93)"/><use href="#star" fill="currentColor" transform="translate(10 -43) scale(.28)"/>''')
                else:
                    emit('''<circle cy="-33" r="21.4" stroke="currentColor" fill="#1b3035" stroke-width="1.5"/><circle cy="-33" r="18" fill="#ffe1a0"/><use href="#person" color="#483829" transform="translate(0 -33) scale(1.09)"/>''')
                emit('</g>')
        if i==1:
            emit('''<g stroke="currentColor" stroke-width="1.8"><path d="M-119 0L-46 -29L26 0L82 -23L125 -5M26 0L-38 26L0 42L111 0"/><path d="M32 36L87 14" stroke-dasharray="3 4"/></g>''')
            for n,(x,y) in enumerate([(-116,1),(-46,-27),(24,0),(-35,27),(104,-5)]):
                emit(f'<g transform="translate({x} {y-5})" stroke="currentColor" stroke-width="1.3">')
                if n in [0,4]:
                    emit('<path d="M-16 0V5a16 7 0 0 0 32 0V0" fill="#286267"/><ellipse rx="16" ry="7" fill="#ade7d7"/><ellipse rx="6" ry="2.6" stroke="none" fill="#155556"/>')
                else:
                    emit(f'<use href="#flap" fill="#27616b"/><use href="#lozenge" fill="{c if n==2 else a}"/>')
                    if n!=2:emit('<path d="M-6 0H6M0 -3V3"/>')
                    else:emit('<path stroke="#105354" d="M-5 0l4 2 6-5" stroke-width="2.2"/>')
                emit('</g>')
            emit('<path d="M-90 -14 l7 1 -3 4M-13 -21l3 5 -8 1M-8 9l-3 5 7 -1M58 14l6 1 -2 4" stroke="currentColor" stroke-width="1.8"/>')
        if i==2:
            emit('''<g stroke="currentColor"><path d="M-121 2L-46 32L19 4L81 28L126 8M-70 -18L7 13L78 -16" stroke-width="1.5"/>
            <ellipse cx="-5" cy="14" rx="45" ry="18" fill="#603d37"/><ellipse cx="-5" cy="14" rx="33" ry="13" fill="#8d5544"/>
            <g transform="translate(-4 7)"><path d="M-29 -32L0 -43L29 -32V-12Q28 9 0 20Q-28 9 -29 -12Z" stroke-width="1.9" fill="#512f2d"/>
            <path d="M-24 -28L0 -37L24 -28V-12Q23 5 0 14Q-23 5 -24 -12Z" fill="currentColor"/>
            <path d="M-12 -13l8 8 16-17" stroke="#713e34" stroke-width="4.3"/></g></g>''')
            for side in (-1,1):
                for k,v in enumerate([10,22,6]):
                    x=side*94-22+k*22
                    y=3-(k-1)*8.7*side
                    emit(f'<g transform="translate({x} {y})" stroke="{c}" stroke-width="1.1"><path d="M0 -17v29" opacity=".61"/><ellipse cy="{v-17}" rx="7.5" ry="3.6" fill="{c}"/></g>')
        if i==3:
            emit('''<path d="M-122 5L-28 42L74 0L13 -25L-66 7" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4"/>''')
            for x,y,z in [(64,-8,3),(-68,9,3)]:
                emit(f'<g transform="translate({x} {y})" stroke="currentColor">')
                for t in range(z):
                    emit(f'<path transform="translate(0 {14-t*7})" d="M-48 0L-5 -18L48 3L5 21Z" fill="{b if t!=2 else m}" stroke-width="1.5"/>')
                emit('''<path d="M-15 -4l24 10M-22 0l14 5M-6 -8l27 11" stroke="currentColor" stroke-width="1.8"/></g>''')
            for x,y in [(-124,4),(-26,43),(119,12),(90,24)]:
                emit(f'<ellipse cx="{x}" cy="{y}" rx="5.5" ry="2.6" fill="currentColor"/>')
        emit('</g>')
    emit('</svg>')
    return ''.join(out)
