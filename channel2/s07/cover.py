"""Обложка ролика 07: python cover.py ШИРИНА СЭМПЛЫ OUT.png ШРИФТ.ttf"""
import sys;W,N,OUT,FT=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
from film import *
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
sc=reset(W,W*16//9,N,world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.view_settings.exposure=.2;sc.render.image_settings.file_format='PNG';cam=camera();cs=World()
for _ in (0,1):
    cs.frame('e14',.02,.84,cam);vis(*(set(G)&{'field','sky','berm','lew','M1','M2','S'}));cs.gun();cs.S.pose(root=(-.37,-2.05,0),head=(.02,-.50,1.66),hr=.16,lid=.20);cs.crew(0,K=dict(head=(.0,-.05,0),lean=.10),A=dict(head=(-.05,-.35,0)));g=(-.45,-2.2,1.5);cs.M1.face(up=.7,brow=.9,sad=.5,open=.16,gaze=g);cs.M2.face(up=.8,brow=.8,open=.3,gaze=g);cs.day((0,-1.2,1.2),sun=(.35,-.75,.6));aim(cam,(-.02,-5.0,1.62),(-.03,-1.2,1.33),lens=41)
cam.data.dof.use_dof=False
sc.render.filepath=OUT+'.raw.png';bpy.ops.render.render(write_still=True)
CR,YE,DK=(255,246,226),(255,193,69),(10,28,33)
im=Image.open(OUT+'.raw.png').convert('RGB').resize((1080,1920),Image.LANCZOS);im=ImageEnhance.Color(im).enhance(1.15);im=ImageEnhance.Contrast(im).enhance(1.06)
g=Image.new('L',(1,1920));g.putdata([int(150*max(0,min(1,(700-y)/420))) for y in range(1920)]);im.paste(Image.new('RGB',im.size,DK),(0,0),g.resize(im.size));y=200
for t,c in (('АРМИЯ',CR),('ПРОТИВ ПТИЦ',YE)):
    s=210
    while True:
        f=ImageFont.truetype(FT,s);b=f.getbbox(t)
        if b[2]-b[0]<=940:break
        s-=2
    x=540-(b[2]+b[0])/2;yy=y-b[1];sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).text((x+6,yy+12),t,font=f,fill=210,stroke_width=16);im.paste(DK,(0,0),sh.filter(ImageFilter.GaussianBlur(12)))
    ImageDraw.Draw(im).text((x,yy),t,font=f,fill=c,stroke_width=12,stroke_fill=DK);y+=b[3]-b[1]+46
im.save(OUT)
