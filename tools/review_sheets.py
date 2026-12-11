#!/usr/bin/env python3
"""Кадрларды тексеруге парақтар: әр кадр астында нөмірі, дауысы және мәтіні.
python3 tools/review_sheets.py <sentences.ts> <png_dir> <out_dir> [per_page=9]"""
import sys,json,os,textwrap
from PIL import Image,ImageDraw,ImageFont
ts,src,out=sys.argv[1:4]; per=int(sys.argv[4]) if len(sys.argv)>4 else 9
t=open(ts).read(); S=json.loads(t[t.index('= [')+2:t.rindex(';')]); os.makedirs(out,exist_ok=True)
fb='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; fr='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
F1=ImageFont.truetype(fb,30); F2=ImageFont.truetype(fr,19)
W,H,CAP=640,360,92; cols=3
items=[x for x in S if os.path.exists(f'{src}/{x["id"]}.png')]
pages=[items[i:i+per] for i in range(0,len(items),per)]
for pi,pg in enumerate(pages):
    rows=(len(pg)+cols-1)//cols; sh=Image.new('RGB',(W*cols,(H+CAP)*rows),'#F4EFE6'); d=ImageDraw.Draw(sh)
    for i,x in enumerate(pg):
        X,Y=(i%cols)*W,(i//cols)*(H+CAP); sh.paste(Image.open(f'{src}/{x["id"]}.png').resize((W-8,H-8)),(X+4,Y+4))
        d.rectangle([X+4,Y+4,X+120,Y+46],fill='#D8302A'); d.text((X+12,Y+8),x['id'],font=F1,fill='white')
        cap=f'{x["voice"]}: {x["text"]}'; lines=textwrap.wrap(cap,52)[:3]
        if len(textwrap.wrap(cap,52))>3: lines[-1]=lines[-1][:48]+'…'
        for k,l in enumerate(lines): d.text((X+8,Y+H+4+k*27),l,font=F2,fill='#222')
    sh.save(f'{out}/kadr_{pi+1:02d}.jpg',quality=82)
print(len(pages),'парақ')
