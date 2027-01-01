# Подписи и метки на кадры + раскадровочный лист: python3 caption.py <кадры> <выход>
import sys,io,os
from fontTools.ttLib import TTFont
from PIL import Image,ImageDraw,ImageFont
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../video/public/fonts/rubik-%s-900-normal.woff2')
def load(n):
    f=TTFont(F%n); f.flavor=None; b=io.BytesIO(); f.save(b); return b.getvalue(),set(f.getBestCmap())
cy,cyset=load('cyrillic'); la,_=load('latin'); cache={}
def font(ch,s):
    k=(ord(ch) in cyset,s); cache.setdefault(k,None) or cache.__setitem__(k,ImageFont.truetype(io.BytesIO(cy if k[0] else la),s)); return cache[k]
width=lambda t,s: sum(font(c,s).getlength(c) for c in t)
def text(d,x,y,parts,s,st=7):
    """parts: [(текст, цвет)], по центру x"""
    for pas in(0,1):
        cx=x-sum(width(t,s) for t,_ in parts)/2
        for t,c in parts:
            for ch in t:
                f=font(ch,s); d.text((cx,y),ch,font=f,fill=c if pas else '#10202a',anchor='ls',stroke_width=0 if pas else st,stroke_fill='#10202a'); cx+=f.getlength(ch)
W,Y='#ffffff','#ffc233'
CAP={1:[('никто ',W),('не увидит',Y)],2:[('Зачем ',Y),('она здесь?',W)],3:[('тот же ',W),('бетон',Y)],4:[('вода ',Y),('уходит вниз',W)],5:[('весь ',W),('в порах',Y)],6:[('чай ',W),('поднимается',Y)],7:[('дно ',W),('сырое',Y)],8:[('А слева ',W),('сухо',Y)],9:[('стык ',Y),('проклеивают',W)],10:[('подождите ',W),('сутки',Y)],11:[('тоньше ',Y),('миллиметра',W)]}
LAB={3:[(200,215,'С ПЛЁНКОЙ','#7fd4ff'),(520,215,'БЕЗ НЕЁ',Y)],8:[(200,215,'С ПЛЁНКОЙ','#7fd4ff'),(520,215,'БЕЗ НЕЁ',Y),(360,120,'ЧЕРЕЗ ГОД',W)],4:[(190,255,'С ПЛЁНКОЙ','#7fd4ff'),(530,255,'БЕЗ НЕЁ',Y)]}
if __name__=='__main__':
    a,b=sys.argv[1:3]; os.makedirs(b,exist_ok=True); ims=[]
    for i in range(1,12):
        im=Image.open(f'{a}/k{i:02}.png').convert('RGB'); d=ImageDraw.Draw(im)
        for x,y,t,c in LAB.get(i,[]): text(d,x,y,[(t,c)],40,6)
        text(d,360,1085 if i in(3,4,8) else 905,CAP[i],58); im.save(f'{b}/kadr_{i:02}.jpg',quality=93); ims.append(im)
    for n,(s,e) in enumerate(((0,6),(6,11)),1):
        g=Image.new('RGB',(3*540+40,2*960+30),'#10202a')
        for j,im in enumerate(ims[s:e]): g.paste(im.resize((540,960)),(10+j%3*550,10+j//3*970)); text(ImageDraw.Draw(g),45+j%3*550,62+j//3*970,[(str(s+j+1),W)],42,5)
        g.save(f'{b}/list_{n}.jpg',quality=90)
