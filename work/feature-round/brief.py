from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from pypdf import PdfReader
root=Path(__file__).resolve().parents[2]
dst=root/'outputs'/'elsa-waiting-brief.pdf'
for k,f in [('Body','Trebuchet MS'),('Bold','Trebuchet MS Bold'),('Heading','Georgia'),('Italic','Georgia Italic')]:
    pdfmetrics.registerFont(TTFont(k,'/System/Library/Fonts/Supplemental/'+f+'.ttf'))
pdfmetrics.registerFontFamily('Body',normal='Body',bold='Bold')
c=canvas.Canvas(str(dst),pagesize=A4)
c.setTitle('Why is this workflow still waiting? | An Elsa Studio proposal')
c.setAuthor('Sipke Schoorstra')
W,H=A4;left=39;right=W-left; span=right-left
ink='#102f39';sub='#2d474f';teal='#11655a';rust='#9d3e21';gold='#ffda8b';mint='#a2e3d3';white='#fffdf8';rule='#ced9d3'
def col(s):return HexColor(s)
def line(x,y,x2,y2,clr=rule,width=.8):
    c.setStrokeColor(col(clr));c.setLineWidth(width);c.line(x,H-y,x2,H-y2)
def rect(x,y,w,h,clr):
    c.setFillColor(col(clr));c.rect(x,H-y-h,w,h,stroke=0,fill=1)
def dot(x,y,r,clr):
    c.setFillColor(col(clr));c.circle(x,H-y,r,stroke=0,fill=1)
def txt(x,y,s,font='Body',size=11,clr=ink,space=0,align='left'):
    w=pdfmetrics.stringWidth(s,font,size)+space*max(0,len(s)-1)
    if align=='right':x-=w
    assert x+w< W-15,(s,x+w)
    t=c.beginText(x,H-y);t.setCharSpace(space);t.setFont(font,size);t.setFillColor(col(clr));t.textOut(s);t.setCharSpace(0);c.drawText(t)
    return x+w
def para(y,s,x=left,w=span,size=11.2,leading=15.3,clr=sub):
    p=Paragraph(s,ParagraphStyle('copy',fontName='Body',fontSize=size,leading=leading,textColor=col(clr),splitLongWords=0,spaceAfter=0))
    _,h=p.wrap(w,H);p.drawOn(c,x,H-y-h);return y+h
rect(0,0,W,H,'#fcfaf3')
line(left,39,left+18,39,teal,1.3);line(left+9,39,left+9,30,teal,1.3)
for xx,yy in [(0,39),(9,30),(18,39)]:dot(left+xx,yy,2.9,teal)
txt(left+30,41,'ELSA STUDIO   /   SHARED FEATURE PROPOSAL','Bold',8.4,teal,1.03)
txt(right,41,'DISCUSSION DRAFT     23 DEC 2026','Bold',8,sub,.77,'right')
line(left,56,right,56)
edge=txt(left,97,'Why is this workflow ','Heading',30.7)
txt(edge,97,'still waiting?','Italic',30.7,rust)
bottom=para(113,'A customer approved an order an hour ago, but nothing has happened since. You open the workflow in Elsa Studio. It says <b>Suspended.</b> Do you need to call a developer, or is the workflow simply waiting for something else?',size=12,leading=16.5)
print('opening',bottom)
txt(left,191,'What I’d like to add','Heading',18.4)
bottom=para(201,'Open an instance and select <b>Why is it waiting?</b> A read-only view would show the last recorded progress, the expected event, any sign it happened and what to check next.')
print('description',bottom)
y0=251
rect(left,y0,span,201,ink)
txt(left+18,275,'ORDER 4711    /    ILLUSTRATIVE EXAMPLE','Bold',8.3,mint,1.06)
txt(right-19,275,'Investigate','Heading',14,gold,align='right')
line(left+18,287,right-18,287,'#446362')
line(left+25,307,left+25,362,'#729793',1.25)
for y,stamp,s,clr in [(307,'10:02','The order workflow paused until its credit check finished.',mint),(334,'10:07','The linked credit check completed.',mint),(361,'10:22','The order still shows the same wait. Its five-minute grace period has passed.',gold)]:
    dot(left+25,y,4.2,clr);txt(left+39,y+3.6,stamp,'Bold',10.6,clr)
    end=para(y-6.9,s,left+84,span-99,10.6,13.4,white)
    assert end<386
line(left+18,388,right-18,388,'#446362')
txt(left+19,409,'Next check','Bold',10.8,gold)
bottom=para(398,'Check the resume queue for a message linked to this order. A gap in the journal alone doesn’t prove that the message was lost.',left+91,span-106,10.6,13.8,white)
print('next check',bottom)
bottom=para(465,'A future timer would show its due time. If evidence is missing, the view would say so. It would respect the operator’s permissions and never retry, cancel or change a workflow.',size=10.8,leading=14.9)
print('limits',bottom)
line(left,513,right,513)
txt(left,545,'How we’d share the cost','Heading',18.4)
txt(left,582,'€2,000','Heading',27,teal)
txt(left,601,'PER COMPANY','Bold',8.2,teal,1.1)
txt(left,624,'3 sponsors · €6,000 total','Bold',10.1)
line(left+151,560,left+151,655)
bottom=para(557,'We’d agree on one Elsa 3 version, scope, acceptance examples and delivery date. <b>If fewer than three companies commit, no one pays.</b>',left+169,span-169,10.65,14.2)
bottom=para(bottom+7,'Each sponsor would get a tested, installable version, a private review of one case and an operator guide. I’d release the shared work as open source. Inclusion in an official Elsa release would follow the usual review process.',left+169,span-169,10.65,14.2)
print('sponsor',bottom)
rect(left,677,span,96,'#e6f0e9')
txt(left+16,704,'Would this have helped your team?','Heading',17,teal)
bottom=para(714,'Could we spend 20 minutes walking through the last time this happened, how long it took and who would approve the expense? A verbal account or a redacted timeline is enough. Please keep production data in your environment.',left+16,span-32,10.9,14.7)
print('invite',bottom)
txt(left,805,'Sipke Schoorstra','Italic',13.5,ink)
txt(right,805,'For discussion only. No order or payment is requested.','Body',9.4,sub,align='right')
c.showPage();c.save()
p=PdfReader(dst);assert len(p.pages)==1
s=' '.join(p.pages[0].extract_text().split());assert all(x in s for x in ['€2,000','€6,000','10:22','20 minutes','open source','No order']) and 'outlook' not in s.lower() and '/Annots' not in p.pages[0]
