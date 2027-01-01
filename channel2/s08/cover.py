"""Обложка ролика 08: python cover.py ШИРИНА СЭМПЛЫ OUT.png ШРИФТ.ttf"""
import sys;W,N,OUT,FT=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
from film import *
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
sc=reset(W,W*16//9,N,world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.view_settings.exposure=.2;sc.render.image_settings.file_format='PNG';cam=camera();cs=World()
for _ in (0,1):
    cs.frame('p15',1.45,1.7,cam);vis('room','K','stars','siren');cs.petrov(0,head=(.0,0,0),lean=.06,R=((-.30,-.30,1.15),(.02,-.12,1),(.05,-1,.1),dict(curl=.03,spread=.26,thumb=-.1)),L=((.24,-.48,.86),(-.1,-1,-.05),(0,0,-1),dict(curl=.35)));cs.K.face(up=.7,brow=.8,sad=.2,smile=-.15,open=.10,gaze=(0,-2.4,1.3));cs.mood('#4A3440',.8,(0,0,1),0,'#FFFFFF',(.9,-1.9,2.0),70,'#FFD9C0',(-1.5,1.6,2.3),160,'#FF3850',tgt=(0,0,1.2));aim(cam,(-.05,-1.55,1.36),(-.08,0,1.36),lens=35)
cam.data.dof.use_dof=False
sc.render.filepath=OUT+'.raw.png';bpy.ops.render.render(write_still=True)
CR,YE,DK=(255,246,226),(255,193,69),(10,28,33)
im=Image.open(OUT+'.raw.png').convert('RGB').resize((1080,1920),Image.LANCZOS);im=ImageEnhance.Color(im).enhance(1.15);im=ImageEnhance.Contrast(im).enhance(1.06)
g=Image.new('L',(1,1920));g.putdata([int(150*max(0,min(1,(700-y)/420))) for y in range(1920)]);im.paste(Image.new('RGB',im.size,DK),(0,0),g.resize(im.size));y=200
for t,c in (('ПЯТЬ',CR),('РАКЕТ?',YE)):
    s=210
    while True:
        f=ImageFont.truetype(FT,s);b=f.getbbox(t)
        if b[2]-b[0]<=940:break
        s-=2
    x=540-(b[2]+b[0])/2;yy=y-b[1];sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).text((x+6,yy+12),t,font=f,fill=210,stroke_width=16);im.paste(DK,(0,0),sh.filter(ImageFilter.GaussianBlur(12)))
    ImageDraw.Draw(im).text((x,yy),t,font=f,fill=c,stroke_width=12,stroke_fill=DK);y+=b[3]-b[1]+46
im.save(OUT)
