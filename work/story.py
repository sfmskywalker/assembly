from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase import pdfmetrics as fm
from math import cos,sin,pi,hypot
from pathlib import Path
import random as R
for name,font,idx in [('roman','Supplemental/Iowan Old Style',0),('italic','Supplemental/Iowan Old Style',2),('bold','Avenir Next',2),('reg','Avenir Next',5),('strong','Avenir Next',0)]:
    fm.registerFont(TTFont(name,'/System/Library/Fonts/'+font+'.ttc',subfontIndex=idx))
W,H=1024,680
paper='#F8F6EF'; ink='#162F32'; teal='#09645F'; muted='#495F60'; hair='#C5CDC4'; red='#A5452F'; pale='#E7EEE5'; white='#FFFFFF'; sand='#F0E7D7'
c=canvas.Canvas('outputs/two-visits.pdf',pagesize=(W,H))
c.setTitle('Two visits to the studio  /  A founder’s working relationship')
c.setAuthor('Product design study for Sipke')
c.setSubject('Six proposed interactions for an autonomous organization')
def color(x):return HexColor(x)
def line(x,y,x1,y1,tone=ink,weight=1):
    c.setLineWidth(weight);c.setStrokeColor(color(tone));c.line(x,H-y,x1,H-y1)
def rect(x,y,w,h,tone):
    c.setFillColor(color(tone));c.rect(x,H-y-h,w,h,fill=1,stroke=0)
def dot(x,y,r,tone):
    c.setFillColor(color(tone));c.circle(x,H-y,r,fill=1,stroke=0)
def ellipse(x,y,rx,ry,tone):
    c.setFillColor(color(tone));c.ellipse(x-rx,H-y-ry,x+rx,H-y+ry,fill=1,stroke=0)
def poly(pts,tone=None,stroke=None,sw=1,closed=True):
    p=c.beginPath()
    p.moveTo(pts[0][0],H-pts[0][1])
    for x,y in pts[1:]:p.lineTo(x,H-y)
    if closed:p.close()
    if tone:c.setFillColor(color(tone))
    if stroke:c.setStrokeColor(color(stroke));c.setLineWidth(sw)
    c.drawPath(p,fill=int(bool(tone)),stroke=int(bool(stroke)))
def txt(s,x,y,font='reg',size=17,tone=ink,align='l',spacing=0):
    width=fm.stringWidth(s,font,size)+max((len(s)-1),0)*spacing
    if align=='r':x-=width
    if align=='c':x-=width/2
    if x<0 or x+width>W+0.1:print('OVERFLOW',s,x,x+width)
    v=c.beginText(x,H-y);v.setFont(font,size);v.setCharSpace(spacing);v.setFillColor(color(tone));v.textOut(s);v.setCharSpace(0);c.drawText(v)
    return width
def para(s,x,y,width,font='reg',size=17,lead=24,tone=ink):
    cur=''
    lines=[]
    for w in s.split():
        trial=cur+' '+w if cur else w
        if cur and fm.stringWidth(trial,font,size)>width:lines.append(cur);cur=w
        else:cur=trial
    if cur:lines.append(cur)
    for i,ln in enumerate(lines):txt(ln,x,y+lead*i,font,size,tone)
    return y+lead*(len(lines)-1)
def label(s,x,y,tone=teal):return txt(s.upper(),x,y,'strong',11.3,tone,spacing=1.48)
def link(target,box):
    x,y,r,b=box;c.linkRect('',target,(x,H-b,r,H-y),relative=0,thickness=0)
def action(s,x,y,target,back=False,r=False,tone=teal,size=15):
    w=fm.stringWidth(s,'bold',size);length=w+28
    if r:x-=length
    txt(s,x+(28 if back else 0),y,'bold',size,tone)
    dx=x+2 if back else x+length-2
    d=1 if back else -1
    line(dx,y-5.3,dx+d*15.3,y-5.3,tone,1.35)
    poly([(dx+d*5.8,y-11.1),(dx,y-5.3),(dx+d*5.8,y+.5)],None,tone,1.45,False)
    link(target,(x-4,y-22,x+length+4,y+11))
def start(key,title,bg=paper):
    c.bookmarkPage(key);c.addOutlineEntry(title,key);rect(0,0,W,H,bg)
def tag(n,company='Indie Game Studio',x=56):
    label(company,x,46)
    txt('DESIGN STUDY     /     0'+str(n)+'   OF   06',W-55,46,'bold',11.2,muted,'r',1.1)
def foot(prev,nxt,x=56):
    line(x,608,W-56,608,hair)
    if prev:action(prev[0],x,646,prev[1],True,tone=muted)
    if nxt:action(nxt[0],W-56,646,nxt[1],r=True)
def jag(path,ampl=3,seed=1,step=12):
    r=R.Random(seed);ret=[]
    for a,b in zip(path,path[1:]):
        x,y=a;dx,dy=b[0]-x,b[1]-y;ret.append(a)
        for i in range(1,n:=max(1,round(hypot(dx,dy)/step))):
            ret.append((x+dx*i/n+r.uniform(-ampl,ampl),y+dy*i/n+r.uniform(-ampl,ampl)))
    return ret+[path[-1]]
def blob(x,y,w,h,n,seed):
    r=R.Random(seed)
    return [(x+cos(i*pi*2/n)*w*r.uniform(.8,1.17),y+sin(i*pi*2/n)*h*r.uniform(.82,1.15)) for i in range(n)]
def remap(pts,dx=0,dy=0):return [(x+dx,y+dy) for x,y in pts]
def sheet(x,y,r,cols,seed):
    p=blob(x,y,r,r*.79,8,seed);poly(remap(p,1,r*.48),cols[0]);poly(p,cols[1]);poly([p[5],p[6],p[7],p[0],(x,y)],cols[2])
def cave(later=False):
    c.saveState();cp=c.beginPath();cp.rect(0,0,532,H);c.clipPath(cp,stroke=0)
    rng=R.Random(453);u=rng.uniform
    rect(0,0,532,680,'#288F9B')
    for y,h,co in [(44,9,'#35A5A9'),(94,8,'#54BEBA'),(125,7,'#8BD8C6'),(145,6,'#BEECDA')]:
        p=jag([(-12,y+5),(105,y-8),(247,y+9),(397,y-7),(564,y+14)],h,seed=y,step=29)
        poly(p+[(555,250),(-10,245)],co)
    for _ in range(130):
        x=u(0,530);y=u(2,155)
        line(x,y,x+u(2,21),y+u(-.9,.9),rng.choice(['#AFDDD2','#86CECB','#D2F5DB','#64C2BD']),u(.4,1.4))
    coast=[(-12,10),(43,10),(86,38),(91,65),(132,77),(158,121),(225,145),(244,166),(275,176),(323,172),(366,148),(383,115),(393,77),(449,52),(466,0),(487,-10),(550,-10)]
    for i,(dy,co) in enumerate([(-6,'#F9F6CD'),(0,'#DB9D58'),(6,'#E8B863'),(13,'#FBDE8C')]):
        p=jag(remap(coast,0,dy),4,59+i,11)
        poly(p+[(570,400),(-10,400)],co)
    for x,y,rad in [(122,43,9),(156,86,6),(176,84,3),(410,39,12),(389,50,5),(370,98,9),(142,72,5),(232,126,4)]:
        ellipse(x,y+3,rad*1.35,rad*.87,'#CEEFE1');sheet(x,y,rad,['#9F704A','#C18955','#FFE4A0'],int(x))
    for _ in range(28):
        x=rng.choice([u(0,110),u(432,531)]);y=u(78,180)
        sheet(x,y,u(5,16),['#7F6147','#909357','#C1BD60'],int(x*y))
    for x,y in [(175,164),(187,172),(382,170),(402,151),(108,116),(94,113),(451,84)]:
        sheet(x,y,10,['#9C7953','#4D7755','#88A55B'],x)
    # A level plan. A long line of daylight in the first version gives way to a blind turn.
    floor=[(245,179),(309,186),(343,264),(421,333),(474,555),(411,667),(144,700),(61,585),(101,366),(151,299),(198,265)]
    rect(0,217,540,470,'#234958')
    poly(jag(floor,4,19),'#365764')
    poly(jag([(247,182),(299,184),(342,295),(376,333),(405,423),(356,494),(312,544),(221,585),(135,537),(130,420),(165,342),(224,279),(247,182)],6,33,23),'#436571')
    poly(jag([(250,179),(305,183),(326,236),(347,300),(339,350),(272,450),(183,488),(185,410),(215,295),(250,179)],4,93),'#607D7E')
    for _ in range(250):
        x=u(75,455);y=u(229,638)
        line(x,y,x+u(1,7),y+u(-1.6,1.3),'#739198' if rng.random()<.54 else '#284A56',u(.5,1.5))
    if not later:
        for i,(ps,col) in enumerate([([(244,179),(312,182),(351,536),(126,596)],'#778D83'), ([(247,179),(310,182),(311,474),(163,578)],'#A1A78A'), ([(250,179),(309,181),(266,462),(177,561)],'#E4C986'), ([(259,176),(307,180),(266,376),(201,510)],'#F8DD93')]):
            poly(ps,col)
        for i in range(52):
            y=u(218,485);x=276-(y-177)*.235+u(-15,18)
            line(x,y,x+u(2,9),y-u(.2,2),'#FFECA6',u(.5,1.6))
    else:
        poly([(242,178),(310,180),(343,288),(244,278)],'#D7B97C')
        poly([(250,178),(307,180),(311,257),(261,269)],'#FADE97')
        poly(jag([(120,383),(225,337),(350,328),(326,389),(241,435),(161,477),(130,460)],5,22),'#345564')
    pool=[(274,416),(298,399),(320,403),(348,390),(373,402),(379,428),(363,448),(338,459),(313,450),(293,451),(280,438),(268,433),(274,416)]
    for off,col in [(5,'#527783'),(0,'#172F41'),(-3,'#26747E' if later else '#275464')]:
        poly(jag(remap(pool,0,off),2,77),col)
    if later:
        for k in range(6):
            y=401+k*7.2;x=353-5.25*k;w=11+10*sin(k*.65)
            poly([(x-w,y),(x+w*.15,y-2),(x+w,y+1),(x+w*.06,y+2),(x-w*.77,y+2)],['#B2E5C5','#F5F6C5','#71C8B3'][k%3])
        for x,y in [(309,420),(349,443),(332,408),(365,427)]:
            line(x-4,y,x+4,y,white,1.1);line(x,y-3,x,y+3,white,.9)
    for j in range(12):
        x=u(293,361);y=u(411,443)
        line(x,y,x+u(3,14),y,'#BDEAD7' if later else '#648990',.9)
    # Receding rock shelves on the two sides. One shelf closes the sightline on visit two.
    L=[(-65,76),(52,93),(94,143),(194,173),(223,206),(234,236),(196,280)]
    if later:L +=[(248,262),(299,273),(342,314),(331,342),(262,348),(203,371),(164,369)]
    else:L +=[(175,310),(158,322),(152,355),(136,371)]
    L +=[(106,400),(142,439),(109,483),(131,514),(172,548),(195,614),(265,648),(265,730)]
    Rt=[(598,44),(483,85),(457,119),(405,149),(336,168),(317,209),(354,248),(398,269),(424,308),(406,349),(438,395),(419,427),(447,462),(390,475),(360,500),(357,533),(313,555),(304,599),(232,627),(180,691),(144,739)]
    for j,path in enumerate([L,Rt]):
        d=-1 if j==0 else 1;off=-240 if j==0 else 778
        for k,(dx,dy,col) in enumerate([(0,23,'#1B3546'),(0,0,'#2A4958'),(12,-18,'#436271'),(29,-29,'#253F51'),(63,-51,'#192F42'),(95,-58,'#112635')]):
            pts=jag(remap(path,d*dx,dy),6,13+j*50+k,21)
            poly(pts+[(off,771),(off,pts[0][1])],col)
            if k in [1,2,4]:
                for i in range(len(pts)-1):
                    a,b=pts[i],pts[i+1]
                    if rng.random()<.54:
                        poly([a,b,(b[0]+d*u(4,17),b[1]-u(4,28))],['#2C4854','#365563','#577380','#435768','#213A4B'][k])
            if k<5:
                poly(pts,None,['#2A4753','#68868A','#819488','#496575','#2D4858'][k],.8,False)
    for x,y,r in [(173,382,9),(155,424,5),(364,489,6),(381,475,3),(323,525,6),(306,546,11),(187,534,5),(203,544,8),(369,286,6),(385,304,4),(184,451,4),(208,408,3),(199,413,3),(240,569,7),(248,560,5)]:
        sheet(x,y,r,['#243948','#436472','#80918B'],x)
    # The single explorer, drawn as a small plan symbol with a red travelling cloak.
    x,y=234,494
    poly([(x-5,y+2),(x+8,y+5),(x-7,y+43),(x-18,y+39)],'#354954' if later else '#64706C')
    for dx in [-4,3]:ellipse(x+dx,y+9,3.2,5.4,'#132934')
    poly([(x-8,y-5),(x+9,y-4),(x+11,y+10),(x-2,y+7),(x-14,y+16)],'#A63724')
    poly([(x-10,y-3),(x+8,y-6),(x+10,y+3),(x-1,y+7),(x-13,y+11)],'#FC6B3C')
    poly([(x-9,y),(x-6,y-5),(x+5,y-7),(x+6,y-4),(x-4,y)],'#FFD486')
    dot(x+1,y-6,7.5,'#132736');dot(x+2,y-8,5.9,'#513C39')
    poly([(x-3,y-11),(x+1,y-15),(x+6,y-13),(x+7,y-10),(x+2,y-12)],'#BF8154')
    # Exterior birds and sea foam.
    for x,y,z in [(245,58,8),(294,44,5),(271,81,4)]:
        poly([(x-z,y-z*.36),(x-z*.4,y-z*.28),(x,y),(x+z*.55,y-z*.42),(x+z,y-z*.43)],None,'#FFFCDC',1.25,False)
    label('Cave plan     /     '+('Revision' if later else 'First preview'),33,648,'#DFE6D8')
    c.restoreState()
def step(y,k,title,body,x=537,w=420,sz=16):
    label(k,x,y,red);txt(title,x+36,y+1,'bold',19)
    return para(body,x+36,y+27,w-36,'reg',sz,22,muted)
def frame():
    start('draft','01   The first agreement')
    tag(1)
    txt('A studio of your own',55,125,'roman',53)
    line(56,158,968,158,hair)
    label('Sample brief',56,202)
    y=para('“You wake up in a cave in Greece. You’ve lost your memory. What I want most is that feeling of setting out on an adventure on your own.”',55,252,408,'italic',27,35)
    label('The producer’s offer',56,447)
    para('We’ll bring you a private preview of the walk to the sea. Join us for sound and story whenever you like. We’ll take care of the handoffs.',56,482,400,'reg',17,25)
    line(489,190,489,565,hair)
    label('Proposed agreement',536,202)
    step(249,'01','Leave the opening with us','We can try routes, sound and temporary art. You keep the story and final visual direction.')
    step(357,'02','Protect the next revision','Set a resource limit and reserve enough for your feedback. No purchases or publication.')
    step(465,'03','Leave exploration with us','Within the agreed budget and boundaries, we’ll decide how many alternatives are worth trying and when to stop.')
    foot(None,('See the first visit','v1'))
    txt('Illustrative terms   /   Nothing is authorized here.',56,646,'reg',14,muted)
    c.showPage()
def preview(later):
    n=4 if later else 2
    start('v2' if later else 'v1',('04   The return to the pool' if later else '02   The first preview'))
    cave(later);x=574;width=398
    tag(n,x=x)
    label('Second visit   /   Revised opening' if later else 'First visit   /   Private preview',x,124,red)
    txt('A glint in the pool' if later else 'The way to the sea',x-2,184,'roman',41)
    if not later:
        a=para('You wake to the sound of waves. Somewhere beyond the edge of the light, water is moving.',x,242,width,'roman',22,30)
        b=para('A bright stripe crosses the floor. You follow it. As you step outside, the coastline fills the view and the first notes of music begin.',x,a+45,width,'roman',22,30)
        line(x,465,968,465,hair)
        label('After you try it',x,499)
        para('Leave a note at the pool or ask the producer how the team arrived here.',x,535,width,'reg',16.5,23,muted)
        action('Compare revision',503,647,'v2',r=True,tone='#FAE6B8',size=14)
        foot(('Agreement','draft'),('Leave a note','note'),x)
    else:
        a=para('You return to the same pool. This time there’s a wall ahead. As a wave draws back, a sliver of sky trembles in the water.',x,242,width,'roman',22,30)
        b=para('You turn to find the light. The way out was beside you all along. The first notes still wait for the coast.',x,a+44,width,'roman',22,30)
        line(x,465,968,465,hair)
        label('What the new designer checked',x,499)
        para('There’s a clue even with sound off. The music starts at the coast from either approach. You can judge how the discovery feels.',x,535,width,'reg',16.5,23,muted)
        foot(('Compare first visit','v1'),('See Elsa’s handoff','staging'),x)
    c.showPage()
def note():
    start('note','03   What happens while you are away')
    tag(3)
    txt('If you’re busy for a week',55,125,'roman',50)
    line(56,158,968,158,hair)
    label('While the preview sits unopened',56,202)
    para('Would the coast feel lonelier with just the wind and waves? The composer tries it, then has another idea.',56,247,406,'roman',22,29)
    txt('Let the player start the music',56,364,'bold',19)
    para('Stand still and you hear only the sea. Take a step toward the horizon and the music begins.',56,392,398,'reg',16.5,23,muted)
    txt('The studio decides when to stop',56,465,'bold',19)
    para('The team still prefers the original cue. You can compare the takes. They see little value in another pass and leave some budget unused.',56,493,400,'reg',16.5,23,muted)
    line(489,190,489,565,hair)
    label('Your note at the pool',536,202,red)
    para('“Keep the quiet cave and the music when I see the coast. I felt as if I was following a line. I’d like to find my own way out.”',535,247,420,'italic',25,33)
    label('The producer takes it from here',536,415)
    para('A new level designer takes over. They get the marked scene, your reason for changing it and the cue to preserve. They can rethink the route and ask the playtester to check it directly.',536,452,425,'reg',16.5,23)
    foot(('First preview','v1'),('Return to the pool','v2'))
    c.showPage()
def engineering(n):
    tag(n,'Elsa 4   /   Engineering')
    label('Illustrative assignment',968-fm.stringWidth('ILLUSTRATIVE ASSIGNMENT','strong',11.3)-1.48*22,117,red)
def staging():
    start('staging','05   The Monday briefing')
    engineering(5)
    txt('Monday morning',55,125,'roman',50)
    line(56,158,968,158,hair)
    label('From your engineering manager',56,202)
    para('“Reopen the workflow and the greeting still uses the name from your lookup. Try it on staging.”',55,254,416,'italic',28,37)
    label('Decisions for you',56,443)
    para('None on this change. Existing workflows need no edits. Production follows the release policy.',56,482,400,'reg',16.8,24,muted)
    line(489,190,489,565,hair)
    label('Try it on staging',536,202)
    step(250,'01','Choose a name','Use the customer lookup’s name output in a greeting.')
    step(358,'02','Save and reopen','Close the workflow and open it again. The greeting should still refer to the lookup.')
    step(466,'03','Run it with a different customer','Try it once for Ari and once for Noor. Each should see their own name.')
    foot(('Back to the studio','v2'),('Inspect the review','review'))
    c.showPage()
def review():
    start('review','06   Inside the review')
    engineering(6)
    txt('Who has the finding?',55,125,'roman',49)
    line(56,158,968,158,hair)
    label('How the team handled it',56,202)
    xs=65
    line(xs,247,xs,508,'#AAC3B9',1.8)
    for i,(tt,bb) in enumerate([
        ('Reviewer to implementer','“Reopen the workflow. The reference has disappeared.” The reviewer sends the steps directly.'),
        ('A replacement picks it up','The first implementer leaves. A colleague gets the failing example, the work so far and the review request.'),
        ('Back to the reviewer','The replacement fixes the issue. The reviewer repeats the original steps and checks the result.'),
        ('Manager verifies delivery','The manager checks the review, test results and merge, then confirms which build reached staging.')]):
        y=248+87*i
        dot(xs,y-6,9,paper);dot(xs,y-6,5.1,teal)
        txt(tt,90,y,'bold',18)
        para(bb,90,y+24,429,'reg',15.3,21,muted)
    line(542,190,542,565,hair)
    label('When the route changes',580,202,red)
    for y,ttl,bb in [
        (248,'A technical disagreement','Discuss it directly. Bring in a tech lead or architect if the pair can’t resolve it.'),
        (350,'A gap in compatibility policy','Ask the founder about the affected change. Keep unrelated work moving. An exception stays local unless the policy is amended.'),
        (485,'A failed deployment','Say which build is still live and who’s fixing the deployment. Keep the delivery open.')]:
        txt(ttl,580,y,'bold',18)
        para(bb,580,y+25,386,'reg',15.4,21,muted)
    foot(('Manager’s briefing','staging'),('Revisit the agreement','draft'))
    c.showPage()
if __name__=='__main__':
    frame();preview(False);note();preview(True);staging();review();c.save()
