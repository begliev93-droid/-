"""Обложка ролика 05: python cover.py ШИРИНА СЭМПЛЫ OUT.png ШРИФТ.ttf"""
import sys;W,N,OUT,FT=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
from film import *
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
sc=reset(W,W*16//9,N,world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.view_settings.exposure=.2;sc.render.image_settings.file_format='PNG';cam=camera();cs=World()
for _ in (0,1):
    cs.frame('c02',1.5,1.74,cam);vis('field','stars','rifle','rig','tins','wu','wl','str','drop','K','lamp');cs.rig(lvl_u=.5,lvl_l=.6)
    cs.drop[0].location=(0,-.1455,1.20);cs.drop[0].scale=(1.5,)*3;cs.drop[1].location=(0,0,-50);cs.rip.location=(0,0,-50)
    PP(cs.K,(-.60,-.40,-.43),YH-.12,head=(-.02,.25,0),L=((.20,-.30,1.15),(.1,-1,.1),(0,0,-1),dict(curl=.4)));cs.K.face(up=.7,brow=.9,smile=.7,gaze=(0,-.13,1.25))
    cs.night((-.3,-.15,1.35),(1.0,-1.0,2.3),34,(-1.6,.5,2.5),34);aim(cam,(1.02,-.42,1.50),(0,-.17,1.37),lens=33)
cam.data.dof.use_dof=False
sc.render.filepath=OUT+'.raw.png';bpy.ops.render.render(write_still=True)
CR,YE,DK=(255,246,226),(255,193,69),(10,28,33)
im=Image.open(OUT+'.raw.png').convert('RGB').resize((1080,1920),Image.LANCZOS);im=ImageEnhance.Color(im).enhance(1.15);im=ImageEnhance.Contrast(im).enhance(1.06)
g=Image.new('L',(1,1920));g.putdata([int(150*max(0,min(1,(700-y)/420))) for y in range(1920)]);im.paste(Image.new('RGB',im.size,DK),(0,0),g.resize(im.size));y=200
for t,c in (('СТРЕЛЯЕТ',CR),('САМА?',YE)):
    s=210
    while True:
        f=ImageFont.truetype(FT,s);b=f.getbbox(t)
        if b[2]-b[0]<=940:break
        s-=2
    x=540-(b[2]+b[0])/2;yy=y-b[1];sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).text((x+6,yy+12),t,font=f,fill=210,stroke_width=16);im.paste(DK,(0,0),sh.filter(ImageFilter.GaussianBlur(12)))
    ImageDraw.Draw(im).text((x,yy),t,font=f,fill=c,stroke_width=12,stroke_fill=DK);y+=b[3]-b[1]+46
im.save(OUT)
