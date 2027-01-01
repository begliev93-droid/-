"""Текст на обложки: python cover_text.py ПАПКА_PNG ШРИФТ.ttf → cover/A.png…"""
import sys,os
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
IN,FT=sys.argv[1:3];os.makedirs('cover',exist_ok=True);CR,YE,DK=(255,246,226),(255,193,69),(10,28,33)
T={'A':[('ОПЕРАЦИЯ',CR),('НА СЕБЕ',YE)],'B':[('ВРАЧ',CR),('И ПАЦИЕНТ',YE)],'C':[('ВРАЧ ОДИН.',CR),('ОН БОЛЕН',YE)]}
for k,L in T.items():
    if not os.path.exists(f'{IN}/{k}.png'):continue
    im=Image.open(f'{IN}/{k}.png').convert('RGB').resize((1080,1920),Image.LANCZOS);im=ImageEnhance.Color(im).enhance(1.12);im=ImageEnhance.Contrast(im).enhance(1.05)
    # затемнение под текстом
    g=Image.new('L',(1,1920));g.putdata([int(190*max(0,min(1,(760-y)/420))) for y in range(1920)]);im.paste(Image.new('RGB',im.size,DK),(0,0),g.resize(im.size))
    y=215
    for t,c in L:
        s=300
        while True:
            f=ImageFont.truetype(FT,s);b=f.getbbox(t)
            if b[2]-b[0]<=940 and s<=215:break
            s-=2
        x=540-(b[2]+b[0])/2;yy=y-b[1];sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).text((x+6,yy+12),t,font=f,fill=210,stroke_width=16);im.paste(DK,(0,0),sh.filter(ImageFilter.GaussianBlur(12)))
        ImageDraw.Draw(im).text((x,yy),t,font=f,fill=c,stroke_width=12,stroke_fill=DK);y+=b[3]-b[1]+46
    im.save(f'cover/{k}.png')
