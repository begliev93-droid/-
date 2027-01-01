# Анимация ролика 3 (окно самолёта)
import sys; sys.path.append(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/..')
from base import *; import base
G=lambda a=.3: mat('glass',.05,0,alpha=a,emit=.18)
A_=lambda: mat('air',.5,0,emit=.5)
O_=lambda: mat('cold',.5,0,emit=.5)
def pane(x,z0,z1,th,bend=0,m=None,y0=-.5,y1=.5,hole=None,n=24):
    """стекло в разрезе, выгнутое на bend; hole=(z,размер) — дырочка видна как разрыв"""
    f=lambda z: x+bend*math.sin(math.pi*(z-z0)/(z1-z0)); S=[(z0,z1)] if not hole else [(z0,hole[0]-hole[1]/2),(hole[0]+hole[1]/2,z1)]
    for a,b in S:
        Z=[mx(a,b,i/n) for i in range(n+1)]; ext([(f(z)-th/2,z) for z in Z]+[(f(z)+th/2,z) for z in reversed(Z)],y0,y1,m or G(.55),.004)
    if hole and len(S)>1: # отверстие уходит вглубь только у среза: за ним сплошное стекло
        ext([(f(hole[0])-th/2,S[0][1]),(f(hole[0])+th/2,S[0][1]),(f(hole[0])+th/2,S[1][0]),(f(hole[0])-th/2,S[1][0])],y0+.16,y1,m or G(.55),0)
HZ=.85
def sect(x=0,hole=True,b1=0,b2=0,out=6,cab=30,gap=9,w=2.15,m1=None,m2=None,gk=1,crack=0,z0=.4,z1=2.7,mute=False,lo=-2.2,hi=5.6,full=True):
    """окно в разрезе: слева небо, справа салон"""
    L,Rr=(6,6) if full else (w/2,w/2); zc,hh=(lo+hi)/2,hi-lo
    box((x-.3-(L-.3)/2,1.0,zc),(L-.3,.1,hh),mat('sky',.9,0,emit=.35),0); box((x+.36+(Rr-.36)/2,1.0,zc),(Rr-.36,.1,hh),mat('cream',.8,.05),0)
    for s,a,b in((-1,lo,z0),(1,z1,hi)):
        c,h=(a+b)/2,b-a; box((x-.3,0,c),(.16,1.0,h),mat('metal',.3,.02),.02); box((x-.05,0,c),(.34,.98,h),mat('yellow',.9,.5,30),.02); box((x+.28,0,c),(.32,1.0,h),mat('white',.5,.03),.03); box((x,0,(b if s<0 else a)),(.9,1.02,.07),mat('dark',.6,0),.02)
    if crack<1: pane(x-.3,z0,z1,.13,b1,m1)
    if hole is not None: pane(x+.02,z0,z1,.085,b2,m2,hole=(HZ,.15) if hole else None)
    pane(x+.36,z0,z1,.045)
    if mute: return
    q=1.5 if full else 1.25; balls(1,int(out*q),x-w/2+.05,x-.45,lo+1.5 if full else lo+.1,hi-1.6 if full else hi-.1,-.62,.045,O_()); balls(2,int(cab*q),x+.46,x+w/2-.03,lo+1.5 if full else lo+.1,hi-1.6 if full else hi-.1,-.62,.045,A_()); balls(3,10,x+.1,x+.32,z0+.05,z1-.05,-.56,.042,A_(),amp=.04)
    if gap: balls(4,gap,x-.2+max(0,b1)*.5,x-.05,z0+.05,z1-.05,-.56,.042*gk,A_(),amp=.04)
def duo(k=0,**a):
    for x,h in((-1.1,True),(1.1,False)): sect(x,h,z0=-.1,z1=3.4,lo=-1.4,hi=4.7,full=False,gap=12,**(a if not h else {}))
    box((0,-.1,1.65),(.07,1.3,6.3),'dark'); back(); setup(mx((0,-12.2,2.0),(0,-11.3,1.8),k),(0,0,1.65),51,key=950); lab('С ДЫРОЧКОЙ',CY,(-1.1,-.5,4.05)); lab('БЕЗ НЕЁ',YE,(1.1,-.5,4.05))
def one(hole=True,cam=(.5,-7.4,1.9),tgt=(0,0,1.55),lens=48,**a):
    sect(0,hole,w=3.2,**a); back(); c=tuple(t+(c-t)*.84 for c,t in zip(cam,tgt)); setup(c,tgt,lens,key=900)
def arrows(z,x0,x1,n=3,m='red',r=.035,dz=.55,amp=.05):
    for i in range(n): d=amp*math.sin(nw()*5); arrow((x0+d,-.75,z+(i-(n-1)/2)*dz),(x1+d,-.75,z+(i-(n-1)/2)*dz),r,mat(m,.4,0,emit=.4))
# ---- вид из салона ----
WZ=1.75
def sky(sun=0,v=.35,k=0):
    box((0,14,2),(60,.2,40),mat(mx((.14,.4,.8),(.95,.38,.10),sun),.9,0,emit=.6)); R=random.Random(4)
    for i in range(16):
        x=((R.random()*26-nw()*v*2)%26)-13; z=-.9+R.random()*2.6; y=10+R.random()*3
        for j in range(3): sph((x+j*.8-.8,y,z+.25*(j==1)),(1.0,.5,.5+.2*(j==1)),mat(mx((.9,.93,.97),(1,.6,.42),sun),.9,0,emit=.25),seg=16)
    if sun: sph((1.6,13,2.2),.9,mat((1,.75,.25),.5,0,emit=3))
def wing(): ext([(-.9,.55),(2.8,1.15),(3.0,1.6),(2.75,1.62),(2.6,1.3),(-.9,.95)],3.2,3.4,mat('metal',.3,.02),.03)
def window(x=0,x0=-2.5,x1=2.5,fog=0,frost=0,hole=True,ring=0,fogz=None):
    P=rr(x,WZ,1.0,1.42,.36); holed(P,x,WZ,x0,x1,-3,7,.3,mat('white',.6,.04),.35); tube([(a,.28,b) for a,b in P[::3]],.06,mat('cream',.4,.03),True)
    ext(rr(x,WZ,1.06,1.48,.38),.56,.57,mat('glass',.03,0,alpha=.1,emit=.1),0)
    if fog: ext(rr(x,WZ,1.04,1.46,.37),.50,.505,mat((.75,.82,.86),.9,0,alpha=.86*fog,emit=.15),0)
    R=random.Random(8)
    for i in range(int(60*fog)): a,b=R.uniform(-.45,.45),R.uniform(-.62,.62); sph((x+a,.47,WZ+b),(R.uniform(.012,.03),.01,R.uniform(.014,.04)),mat('water',.05,0,alpha=.8,emit=.35),seg=8)
    if hole:
        h=(x,.45,WZ-.5); tor(h,.034,.011,mat('metal',.2,0),(math.pi/2,0,0)); cyl((h[0],.46,h[2]),.03,.01,'dark',(math.pi/2,0,0),0)
        if ring:
            for i in range(90):
                a=R.random()*6.28; q=.05+.2*R.random()**.7*ring; s=R.uniform(.008,.017)*(1.2-q*2.5)*min(1,ring*1.5)
                if s>.002: sph((h[0]+q*math.cos(a),.455,h[2]+q*math.sin(a)),(s,s*.4,s),mat('white',.4,0,emit=.5),(0,a,0),8)
def seat(x,y=.0):
    box((x,y+.28,1.05),(.95,.22,1.7),mat('seat',.8,.2,25),.1); box((x,y+.2,2.0),(.62,.2,.36),mat('cream',.7,.1),.09); box((x,y-.25,.35),(.95,.9,.3),mat('seat',.8,.2,25),.1); [box((x+s*.55,y-.2,.85),(.14,.8,.12),mat('grey',.5,.05),.05) for s in(-1,1)]
def plane(c,s,bank=0):
    x,y,z=c; w=mat('white',.3,.02); q=lambda a,b,d:(x+a*s,y+b*s,z+d*s)
    tube([q(-2.3,0,.18),q(-1.5,0,.05),q(-.5,0,0),q(1.2,0,0),q(1.85,0,-.03),q(2.15,0,-.1)],[.06*s,.25*s,.36*s,.36*s,.27*s,.1*s],w)
    for i in range(12): sph(q(-1.15+i*.2,-.35,.08),(.045*s,.03*s,.065*s),mat('teal',.1,0),seg=10)
    def sl(P,t,m): n=len(P); mesh([q(*p) for p in P]+[q(a,b,d+t) for a,b,d in P],[tuple(range(n)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m)
    sl([(.55,-.25,-.12),(-.15,-.25,-.12),(-.95,-2.1,.05),(-.7,-2.1,.05)],.06,'grey'); sl([(.55,.25,-.12),(-.15,.25,-.12),(-.95,2.1,.15),(-.7,2.1,.15)],.06,'grey'); sl([(-1.75,-.05,.1),(-2.2,-.05,.15),(-2.5,-.75,.25),(-2.3,-.75,.25)],.04,'grey')
    ext([(x-1.6*s,z+.2*s),(x-2.15*s,z+.95*s),(x-2.5*s,z+.95*s),(x-2.3*s,z+.15*s)],y-.04*s,y+.04*s,'orange'); cyl(q(.0,-.95,-.24),.12*s,.5*s,'metal',(0,math.pi/2,0))
def rider(hands,look,mood,x=-.05,**a): seat(x); worker((x,-.25,-.28),hands,look,mood,legs=False,blink=bl(),**a)
# ---- планы ----
def a1():
    k=at(0,2.9); sky(); wing(); window(); setup(mx((.7,-4.3,1.9),(.1,-2.2,1.4),k),mx((0,.3,1.72),(0,.4,1.38),k),44,bg=(.3,.35,.38))
def a1b():
    k=at(3.1,7.4); sky(0,1.2); R=random.Random(3)
    for i in range(9): x=((R.random()*12-nw()*1.6)%12)-6; sph((x,1+R.random()*4,-1.2+R.random()*.7),(1.1,.7,.45),mat('cloud',.9,0,emit=.25),seg=18)
    plane((0,0,1.6+.05*math.sin(nw()*1.3)),.72); setup(mx((2.0,-8.0,2.6),(-.8,-7.2,2.0),k),(0,0,1.3),42,bg=(.25,.4,.55)); lab('10 КМ НАД ЗЕМЛЁЙ',WH,(0,0,3.1))
def a1c(): k=at(7.4,9.1); sky(); wing(); window(); setup(mx((-.35,-1.9,1.35),(-.1,-1.35,1.28),k),(0,.45,1.27),46,bg=(.3,.35,.38))
def a2(): # тянет палец к дырочке и упирается в стекло
    k=at(9.3,10.6); q=at(11.0,11.3); sky(); wing(); window(-.62,-3,3); rider(((mx(-.30,-.52,k),mx(-.75,-.02,k)-.05*math.sin(q*6.28),mx(1.1,1.62,k)),(.5,-.5,.9)),(-.9,-.35),'smile' if q<.5 else 'wow',x=.55,lean=.02); setup(mx((.5,-5.6,1.9),(.1,-4.9,1.75),at(9,12.2)),(.2,0,1.6),42,bg=(.3,.35,.38))
def finger(x,z,y=-.62):
    tube([(x+1.3,y,z-.12),(x+.7,y,z-.05),(x+.35,y,z)],[.2,.19,.16],'yellow'); tor((x+.42,y,z),.17,.05,'cream',(0,math.pi/2,0)); sph((x+.2,y,z),(.2,.17,.2),'cream'); tube([(x+.1,y,z+.03),(x-.1,y,z+.03),(x-.24,y,z+.02)],[.075,.068,.055],'cream'); [tube([(x+.05,y-.04,z-.06-.07*i),(x-.03,y-.1,z-.08-.07*i),(x+.06,y-.13,z-.09-.07*i)],.05,'cream') for i in range(2)]
def a2b():
    u=at(12.1,12.7); p=.03*abs(math.sin(nw()*7))*(sec(12.7)>0); one(cam=mx((.9,-5.0,1.4),(.5,-4.4,1.2),at(12.2,14.9)),tgt=(.15,0,1.0),cab=0,gap=0,out=3,mute=True); finger(mx(1.2,.64,u)+p,HZ); balls(1,4,-1.5,-.5,.2,1.9,-.62,.04,O_())
    lab('ДЫРОЧКА ЗДЕСЬ',YE,(-.25,-.5,1.45)) if sec(12.9)>0 else None; arrow((-.02,-.72,1.3),(.02,-.72,HZ+.1),.025,mat('yellow',.4,0,emit=.6)) if sec(12.9)>0 else None
def a3(): # три слоя разъезжаются
    k=at(15.3,17.2); D=.95; back('teal',9); hi=0 if sec(17.9)<0 else 1 if sec(21.1)<0 else 2 if sec(22.6)<0 else 3; ang=mx(.55,.8,at(14.7,25.1))
    for i,(y,th) in enumerate(((-D*k,.03),(0,.05),(D*k,.12))):
        on=hi==i+1; m=mat((.95,.6,.1) if on else 'glass',.05,0,alpha=.62 if on else .34,emit=.35 if on else .15); P=rr(0,WZ,1.3,1.8,.42); ext(P,y-th/2,y+th/2,m,.01); tube([(a,y,b) for a,b in P[::3]],.022+.02*(i==2),mat('cream' if i==0 else 'metal',.3,.02),True)
        if i==1: tor((0,y-.04,WZ-.55),.07,.02,mat('yellow' if hi==2 else 'dark',.3,0,emit=.5 if hi==2 else 0),(math.pi/2,0,0)); cyl((0,y-.035,WZ-.55),.055,.02,'dark',(math.pi/2,0,0),0)
    setup((5.8*math.sin(ang),-5.8*math.cos(ang),2.5),(0,0,1.7),44)
    if hi==1: lab('ОТ ЦАРАПИН',YE,(0,-D,2.95))
    if hi==2: lab('С ДЫРОЧКОЙ',YE,(0,0,2.95))
    if hi==3: lab('ДЕРЖИТ НАПОР',YE,(0,D,2.95))
def a4(): # воздух снаружи редкий, внутри подкачивают
    k=at(25.1,30.6); u=at(27.9,29.6); one(cab=int(mx(12,52,u)),out=5,cam=mx((.0,-8.2,1.9),(.3,-7.4,1.8),k)); lab('СНАРУЖИ',CY,(-1.0,-.5,2.55)); lab('САЛОН',YE,(1.05,-.5,2.55))
def a4b(): # давит изнутри
    k=at(30.6,33.3); p=at(31.3,32.3); one(cab=52,out=5,b1=-.10*p,cam=mx((.5,-7.2,1.9),(.1,-6.4,1.8),k)); arrows(1.5,mx(1.3,.95,p),mx(1.1,.45,p),4,'red',.045,.5) if p>.05 else None
def a4c(): # полтонны на одном окне
    back(); floor(); z=1.0; [cyl((s*.85,0,.5),.13,1.0,'metal') for s in(-1,1)]; u=lin(33.9,.55); h=2.6*(1-u*u) if u<1 else 0; sag=.07*(u>=1)*(1+1.2*math.exp(-sec(34.45)*5)*math.sin(sec(34.45)*22))
    n=20; X=[mx(-1.05,1.05,i/n) for i in range(n+1)]; f=lambda x:z-sag*math.cos(x/1.05*math.pi/2); ext([(x,f(x)) for x in X]+[(x,f(x)+.12) for x in reversed(X)],-.75,.75,G(.6),.01)
    b=z+.12-sag+h; cyl((0,0,b+.45),.62,.9,mat('dark',.35,.05),r2=.5,bev=.06); tor((0,0,b+1.05),.25,.07,mat('dark',.35,.05),(math.pi/2,0,0)); setup(mx((1.2,-5.9,2.3),(.8,-5.4,2.1),at(33.3,35.5)),(0,0,1.3),44); lab('ОКОЛО 500 КГ',YE,(0,-.55,b+.38)) if u>=1 else lab('НА ОДНО ОКНО',WH,(0,0,.35))
def a5():
    duo(at(35.5,41.2)); s=.05*math.sin(nw()*6)
    if 0<sec(37.9): tor((-1.13,-.7,HZ),.2+s,.035,mat('yellow',.4,0,emit=.9),(math.pi/2,0,0))
    if 0<sec(39.5): tor((1.17,-.7,HZ),.2+s,.035,mat('red',.4,0,emit=.9),(math.pi/2,0,0))
def a6(): # заперт
    k=at(41.2,44.6); one(False,cam=mx((.7,-6.8,1.8),(.2,-5.6,1.7),k),tgt=(-.02,0,1.55),gap=14,out=12,cab=40); lab('ВОЗДУХ ЗАПЕРТ',YE,(-.12,-.6,2.95)) if sec(42.8)>0 else None
def a6b(): # набор высоты: распирает
    k=at(44.7,48.3); p=at(46.0,47.6); one(False,cam=mx((.2,-6.2,1.7),(-.1,-5.5,1.6),k),tgt=(-.02,0,1.55),gap=14,gk=1+.25*p,out=int(mx(12,4,at(44.7,46.3))),cab=int(mx(40,30,at(44.7,46.3))),b1=-.13*p,b2=.11*p)
    if p>.3: arrows(1.55,-.2,-.62,3,'red',.04,.6,.02); arrows(1.25,-.05,.32,2,'red',.04,.6,.02)
    plane((-.72,-.9,mx(.25,2.7,at(44.7,47.0))),.1)
def a6c(): # запасное гнётся раз за разом
    b=.06+.06*math.sin(nw()*6.5); one(False,cam=mx((.5,-5.4,1.6),(.2,-4.9,1.6),at(48.4,51.1)),gap=14,gk=1.2,out=4,cab=30,b1=-.13,b2=b,m2=mat((.95,.2,.08),.1,0,alpha=.7,emit=.5)); lab('УСТАЁТ',RE,(.05,-.6,2.95))
def flow(n=7,rev=0,v=.5,x0=.75,x1=-.13,out=None):
    for i in range(n):
        u=(i/n+nw()*v)%1; u=1-u if rev else u; x=mx(x0,x1,u); z=HZ+.25*(abs(u-.75))*math.sin(i*2.1); z=HZ if abs(x-.02)<.12 else z
        if abs(x-.36)>.05: sph((x,-.6,z),.042*min(1,u*8,(1-u)*8+.2),A_(),seg=14)
def a7(): # проходит через дырочку
    k=at(51.1,54.1); one(cam=mx((.5,-6.2,1.6),(.15,-4.2,1.15),k),tgt=mx((0,0,1.5),(0,0,1.1),k),gap=8,out=4,cab=30); flow(8); tor((.02,-.72,HZ),.17+.02*math.sin(nw()*6),.02,mat('yellow',.4,0,emit=.9),(math.pi/2,0,0))
def a7b(): # слева и справа поровну → отдыхает; груз на наружном
    w=sec(58.8)>0; p=at(58.8,d=.5); one(cam=mx((.15,-5.4,1.6),(-.1,-5.9,1.65),at(54.1,61)),gap=10,out=4,cab=36,b1=-.10,m1=mat((.95,.5,.05),.1,0,alpha=.75,emit=.45) if w else None,m2=None if w else mat((.15,.6,.25),.1,0,alpha=.7,emit=.4))
    if not w and sec(55.5)>0:
        for s in(-1,1): d=.03*math.sin(nw()*4); arrow((.02+s*(.5+d),-.8,1.75),(.02+s*(.13+d),-.8,1.75),.035,mat('green',.4,0,emit=.6))
    if not w and sec(57.2)>0: lab('ОТДЫХАЕТ',GR,(.05,-.6,2.95))
    if w: arrows(1.5,.05,-.16,4,'red',.03,.45); lab('ДЕРЖИТ ГРУЗ',YE,(-.3,-.6,2.95))
def a8(): one(cam=mx((-.3,-6.4,1.7),(.2,-5.6,1.6),at(61,63.6)),gap=10,out=4,cab=36,b1=-.10,m2=mat((.15,.6,.25),.1,0,alpha=.7,emit=.4)); lab('ЗАПАСНОЕ',GR,(.05,-.6,2.95)) if sec(62.4)>0 else None
def crack_(k):
    R=random.Random(12); w=mat('white',.3,0,emit=.9); p=None
    for i in range(1+int(16*k)):
        z=.5+2.1*i/16; q=V((-.3-.1*math.sin(math.pi*i/16)+R.uniform(-.055,.055),-.53,z+R.uniform(-.04,.04)))
        for e in ([(p,q)] if p else [])+([(q,q+V((R.choice((-1,1))*R.uniform(.06,.1),0,R.uniform(-.1,.1))))] if i%3==1 else []):
            d=e[1]-e[0]; cyl((e[0]+e[1])/2,.012,d.length,w,d.to_track_quat('Z','Y').to_euler(),0)
        p=q
def a8b(): # наружное трескается, среднее принимает
    c=sec(64.7); p=at(64.8,65.3); one(cam=mx((-.5,-6.2,1.7),(-.1,-5.7,1.6),at(63.7,67.2)),gap=10 if c<.1 else 4,out=4,cab=36,b1=-.10,crack=c>0,b2=-.10*p*(1+.5*math.exp(-max(0,c)*3)*math.sin(c*25)),m2=mat((.95,.5,.05),.1,0,alpha=.75,emit=.45) if p>.5 else None)
    R=random.Random(2)
    if c>0:
        for i in range(34):
            z=.45+2.2*i/34; vx,vz=-R.uniform(.8,2.2),R.uniform(-.4,1); s=R.uniform(.05,.11); X=-.36+vx*c; Zz=z+vz*c-1.6*c*c
            if c<2.2: ext([(X-s,Zz),(X+s*.4,Zz-s),(X+s,Zz+s*.5),(X,Zz+s)],-.62+R.uniform(-.2,.5),-.5+R.uniform(0,.5),G(.75),.004)
    elif sec(64.2)>0:
        crack_(min(1,sec(64.2)/.35))
    if p>.5: arrows(1.75,.34,.08,3,'red',.035,.45,.02); lab('ТЕПЕРЬ ДЕРЖИТ ОНО',YE,(0,-.6,2.95))
def a8c(): # тонкая струйка уходит, салон подкачивают
    k=at(67.3,72.6); one(cam=mx((.1,-4.6,1.1),(.5,-6.8,1.6),at(70.0,71.2)),tgt=mx((0,0,1.0),(.25,0,1.5),at(70.0,71.2)),gap=0,out=3,cab=40,crack=1,b2=-.1,m2=mat((.95,.5,.05),.1,0,alpha=.7,emit=.4))
    for i in range(5): u=(i/5+nw()*.3)%1; sph((mx(.3,-1.2,u),-.62,HZ+.03*math.sin(u*9)),.04*min(1,u*8,(1-u)*5),A_(),seg=14)
    if sec(70.5)>0:
        tube([(1.75,-.6,2.55),(1.35,-.6,2.55)],.17,mat('metal',.3,0)); 
        for i in range(10): u=(i/10+nw()*.7)%1; a=i*1.9; sph((1.25-.5*u,-.66,2.55-.9*u+.3*math.sin(a)*u),.045*min(1,u*8,(1-u)*6),A_(),seg=14)
        lab('ПОДКАЧИВАЕТ',YE,(1.0,-.6,2.95))
def a9(): # влага между стёклами, мороз; выходит через дырочку
    q=at(74.9,77.0); e=at(78.8,81.2); one(cam=mx((.5,-6.0,1.6),(.1,-4.7,1.35),at(73.1,80.4)),tgt=mx((0,0,1.5),(0,0,1.25),at(73.1,80.4)),gap=0,out=4,cab=0); R=random.Random(6)
    for i in range(22):
        z=.5+2.1*R.random(); x=R.uniform(-.19,-.07); s=R.uniform(.03,.05)*min(1,max(0,q*22-i)); d=max(0,min(1,(e*1.6-R.random()*.6))); path=[(x,z),(-.1,HZ),(.14,HZ),(.28,HZ+.5)]
        j=min(2,int(d*3)); X,Z=mx(path[j],path[j+1],d*3-j); s*=1-(d>.85)*(d-.85)/.15
        if s>.004: sph((X,-.57,Z),(s,s*.8,s*1.15),W_(),seg=14)
    f=at(76.9,78.0)
    if f>0:
        for i in range(40): z=.45+2.2*i/40; s=.05*f*R.uniform(.6,1.4); sph((-.38-.02*R.random(),-.52+R.uniform(0,.3),z),(s*.7,s,s),mat('ice',.3,0,emit=.4),seg=8)
        lab('МОРОЗ',CY,(-1.0,-.6,2.3))
def pair(k,sun=0,cl=True):
    sky(sun); wing(); window(-.72,-4,0,hole=True); window(.72,0,4,fog=1,hole=False); [(box((x,-.5,.3),(1.15,.25,1.1),mat('seat',.8,.2,25),.11),box((x,-.52,.92),(.75,.22,.34),mat('cream',.7,.1),.09)) for x in(-.72,.72)]; setup(mx((0,-6.9,2.0),(0,-6.2,1.9),k),(0,.3,1.72),48,bg=(.3,.35,.38)); lab('С ДЫРОЧКОЙ',CY,(-.72,.2,2.85)); lab('БЕЗ НЕЁ',YE,(.72,.2,2.85))
def a9b(): pair(at(80.4,82.8))
def a10(): sky(); wing(); window(-.62,-3,3); rider(((-.3,-.2,1.5),(.5,-.5,.9)),(-.9,-.3),'smile',x=.55,lean=.1,head_tilt=-.08); setup(mx((.5,-5.4,1.9),(.1,-4.9,1.8),at(82.8,85.7)),(.2,0,1.62),42,bg=(.3,.35,.38))
def a10b(): sky(); wing(); window(ring=at(86.1,87.9)); setup(mx((.3,-2.3,1.45),(.0,-1.55,1.28),at(85.7,91)),(0,.45,1.3),46,bg=(.3,.35,.38))
def a11(): pair(at(91,92.5),1)
def a11b():
    sky(1); wing(); window(-.62,-3,3); rider(((-.25,-.62,1.25),(.28,-.62,1.25)),(-.5,.1) if sec(95)<0 else (.0,.05),'smile',x=.55,head_tilt=.04*math.sin(nw()*1.3)); setup(mx((-.2,-3.6,1.6),(.25,-5.6,1.9),at(92.5,95.5)),mx((-.62,.3,1.4),(.08,0,1.6),at(92.5,95.5)),42,bg=(.35,.3,.3))
main([(0,a1),(3.1,a1b),(7.44,a1c),(9.3,a2),(12.18,a2b),(15.06,a3),(25.1,a4),(30.64,a4b),(33.34,a4c),(35.58,a5),(41.24,a6),(44.72,a6b),(48.38,a6c),(51.16,a7),(54.18,a7b),(61.06,a8),(63.72,a8b),(67.26,a8c),(73.16,a9),(80.5,a9b),(82.8,a10),(85.74,a10b),(91.08,a11),(92.48,a11b)])
