# Превью 9:16 роликов 3+ (по одному на ролик): из папки ролика python3 ../thumb.py <png> <WxH> <spp> <выход.jpg>
import sys,os; A=sys.argv[1:]; H_=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[os.getcwd(),H_]; sys.path.append(H_+'/plenka')
import base; base.main=lambda s:None
import anim as a,kit; from base import *
v=os.path.basename(os.getcwd())
def illuminator(): # бригадир показывает на дырочку (для превью она крупнее настоящей)
    base.now=2.; reset(); a.sky(); a.wing(); a.window(-.55,-4,4,hole=False); h=(-.6,.40,1.42); a.seat(.72); worker((.72,-.3,-.28),((-.90,-.15,1.40),(.5,-.6,1.0)),(-.9,-.35),'wow',legs=False,head_tilt=-.08)
    for q in(-1,1): X=.72+q*.2; tube([(X,-.35,.68),(X+q*.03,-.85,.66),(X+q*.04,-1.0,.45),(X+q*.04,-.98,-.25)],[.2,.19,.18,.15],'denim'); sph((X+q*.04,-1.1,-.42),(.17,.28,.12),'brown')
    tor(h,.085,.022,mat('metal',.2,0),(math.pi/2,0,0)); cyl(h,.08,.02,'dark',(math.pi/2,0,0),0); tor((h[0],.3,h[2]),.19,.026,mat('yellow',.4,0,emit=.9),(math.pi/2,0,0)); setup((.25,-5.3,1.75),(.05,0,1.5),42,key=1050,fill=420,bg=(.3,.35,.38))
def most(): # машина едет к щели, бригадир её останавливает
    base.now=1.; reset(); a.near(.5,cam=(.35,-6.6,2.9),tgt=(-.1,0,1.62),lens=42,y0=-1.2); a.car(-1.2,.08,'red',1.15,y=-.5,dz=.03)
    worker((.62,-.1,.07),((-.6,-.5,1.55),(.55,-.5,1.5)),(-.7,-.7),'wow',lean=.05,head_tilt=-.08)
def kanavka(): # капля повисла на канавке, бригадир смотрит на неё снизу
    base.now=1.; reset(); a.sect(0,right=4,wet=0); a.street((.25,.5,.72)); a.film_(0,a.PG,0,a.S_G,.035); a.dropshape(0,a.GA-.02,-.44,.165)
    worker((-1.55,-.35,-3.2),((-.45,-.55,1.25),(.62,-.45,1.75)),(.9,.7),'wow',head_tilt=.14); setup((-1.5,-6.2,-.8),(-.85,0,-.74),44,key=1050,fill=420,ld=(-5,-6,4),bg=(.25,.3,.33))
TXT=dict(illuminator=[('ДЫРКА','#ffffff',175),('В САМОЛЁТЕ?','#ffc233',130)],most=[('ЩЕЛЬ','#ffffff',185),('В МОСТУ?','#ffc233',175)],kanavka=[('ЗАЧЕМ','#ffffff',165),('КАНАВКА?','#ffc233',160)])
if not os.path.exists(A[0]): globals()[v](); w,h=map(int,A[1].split('x')); kit.render(A[0],w,h,int(A[2]))
from PIL import Image,ImageDraw; from caption import text
im=Image.open(A[0]).convert('RGB').resize((1080,1920),Image.LANCZOS); d=ImageDraw.Draw(im); y=300
for t,c,s in TXT[v]: text(d,540,y,[(t,c)],s,20); y+=int(TXT[v][1][2]*1.2)
os.makedirs(os.path.dirname(A[3]) or '.',exist_ok=True); im.save(A[3],quality=93)
