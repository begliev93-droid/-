"""Обложка ролика 06: python cover.py ШИРИНА СЭМПЛЫ OUT.png ШРИФТ.ttf"""
import sys;W,N,OUT,FT=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
from film import *
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
sc=reset(W,W*16//9,N,world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.view_settings.exposure=.2;sc.render.image_settings.file_format='PNG';cam=camera();cs=World()
for _ in (0,1):
    cs.frame('d20',1.2,1.46,cam);vis('K','cock','frame','nose','milk','strip','stars')
    for o in G['frame'][:0]:pass
    cs.mk.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.58
    for o in G['milk'][153:]:o.hide_render=True
    for o in G['milk'][3:153]:o.location.y-=.022 if _==0 else 0
    cs.sitp=None;PP(cs.K,(.915,-.80,.0),.12,hip=.82,head=(.02,-.05,-.04),R=((.655,-1.085,1.30),(-.05,-.10,1),(0,-1,.1),dict(curl=.10,spread=.2)),L=((1.08,-.62,.95),(0,-.2,-1),(-1,.1,0),dict(curl=.5)),legs=False);[setattr(o,'hide_render',True) for A in cs.K.arm for o in A if o];[setattr(o,'hide_render',True) for h in cs.K.hand for o in h.e.children_recursive];cs.K.face(up=.7,brow=.9,open=.15,smile=-.1,gaze=(.90,-2.4,1.42))
    cs.sl.data.energy=.5;cs.mood('#223C50',.6,(0,-1,.6),.6,'#BFD8F5',(.75,-2.3,1.9),9,'#FFE7C0',(.5,-.2,1.9),16,'#A7E4F0',tgt=(.95,-.8,1.42));aim(cam,(.92,-2.05,1.50),(.90,-1.14,1.53),lens=50)
cam.data.dof.use_dof=False
sc.render.filepath=OUT+'.raw.png';bpy.ops.render.render(write_still=True)
CR,YE,DK=(255,246,226),(255,193,69),(10,28,33)
im=Image.open(OUT+'.raw.png').convert('RGB').resize((1080,1920),Image.LANCZOS);im=ImageEnhance.Color(im).enhance(1.15);im=ImageEnhance.Contrast(im).enhance(1.06)
g=Image.new('L',(1,1920));g.putdata([int(150*max(0,min(1,(700-y)/420))) for y in range(1920)]);im.paste(Image.new('RGB',im.size,DK),(0,0),g.resize(im.size));y=200
for t,c in (('ПОСАДКА',CR),('ВСЛЕПУЮ',YE)):
    s=210
    while True:
        f=ImageFont.truetype(FT,s);b=f.getbbox(t)
        if b[2]-b[0]<=940:break
        s-=2
    x=540-(b[2]+b[0])/2;yy=y-b[1];sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).text((x+6,yy+12),t,font=f,fill=210,stroke_width=16);im.paste(DK,(0,0),sh.filter(ImageFilter.GaussianBlur(12)))
    ImageDraw.Draw(im).text((x,yy),t,font=f,fill=c,stroke_width=12,stroke_fill=DK);y+=b[3]-b[1]+46
im.save(OUT)
