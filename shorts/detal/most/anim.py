# Анимация ролика 4 (щель в мосту)
import sys,os; sys.path.append(os.path.dirname(os.path.abspath(__file__))+'/..')
from base import *
def cc(h=0,c=0): # цвет бетона: жара / мороз
    return mx(mx((.38,.38,.37),(.78,.30,.13),h),(.36,.46,.58),c)
def conc(h=0,c=0): return mat(tuple(round(v,3) for v in cc(h,c)),.85,.25,22)
def zig(P,r,m,k=1,y=-.5,seed=1):
    """трещина: ломаная через точки (x,z), проявляется на долю k"""
    R=random.Random(seed); n=len(P)-1
    for i in range(n):
        u=min(1,max(0,k*n-i))
        if u<=.02: break
        a=V((P[i][0],y,P[i][1])); b=a.lerp(V((P[i+1][0],y,P[i+1][1])),u); d=b-a; cyl((a+b)/2,r*(1.2-.5*i/n),d.length+r,m,d.to_track_quat('Z','Y').to_euler(),0)
def crk(x,z0,z1,seed,n=6,a=.07):
    R=random.Random(seed); return [(x+R.uniform(-a,a)*(0<i<n),mx(z0,z1,i/n)) for i in range(n+1)]
def skyb(h=0,c=0,hills=True):
    box((0,9,0),(60,.2,50),mat(mx(mx((.2,.5,.75),(.5,.66,.72),h),(.55,.65,.75),c),.9,0,emit=.45),0)
    if hills:
        for i in range(9): sph((-8+i*2,7,-2.2),(1.9,.6,1.9+.5*(i%3)),mat(mx((.10,.3,.16),(.8,.85,.9),c),.9,.1))
def sun(x,z,k,y=5):
    if k<.02: return
    sph((x,y,z),.5*k,mat((1,.62,.08),.5,0,emit=2.5)); [tube([(x+.68*k*math.cos(a),y,z+.68*k*math.sin(a)),(x+.95*k*math.cos(a),y,z+.95*k*math.sin(a))],.05*k,mat((1,.62,.08),.5,0,emit=2.5)) for a in [i*math.pi/4+nw()*.3 for i in range(8)]]
def thermo(x,y,z,k,s=1):
    """градусник: k=0 мороз … 1 жара"""
    box((x,y+.05,z),(.34*s,.06,1.5*s),'cream',.05); m=mat('red' if k>.5 else 'film',.3,0,emit=.6); sph((x,y-.02,z-.55*s),.12*s,m,seg=20); h=(.12+.95*k)*s; cyl((x,y-.02,z-.55*s+h/2),.05*s,h,m); [box((x+.1*s,y,z-.35*s+i*.17*s),(.07*s,.02,.018*s),'dark',0) for i in range(6)]
def car(x,z,c='red',s=1,y=0,dz=0,tilt=0):
    q=lambda a,d:(x+a*s*math.cos(tilt)+d*s*math.sin(tilt),z+dz+d*s*math.cos(tilt)-a*s*math.sin(tilt)); w=.34*s
    ext([q(a,d) for a,d in((-.62,.16),(-.64,.38),(-.5,.44),(.36,.44),(.62,.34),(.64,.16))],y-w,y+w,mat(c,.3,.03),.05*s); ext([q(a,d) for a,d in((-.42,.42),(-.32,.7),(.12,.7),(.34,.42))],y-w*.86,y+w*.86,mat('teal',.1,0),.03*s); ext([q(a,d) for a,d in((-.36,.68),(-.3,.74),(.1,.74),(.16,.68))],y-w*.88,y+w*.88,mat(c,.3,.03),.02*s)
    for a in(-.38,.38):
        X,Z=q(a,.14); [(cyl((X,y+e*w*.95,Z),.15*s,.12*s,'dark',(math.pi/2,0,0),.02),cyl((X,y+e*w*1.08,Z),.07*s,.12*s,'grey',(math.pi/2,0,0),.01)) for e in(-1,1)]; sph((X+.1*s*math.cos(-nw()*9),y-w*1.28,Z+.1*s*math.sin(-nw()*9)),.018*s,'cream',seg=8)
    sph((q(.62,.3)[0],y-w*.7,q(.62,.3)[1]),.05*s,mat('cream',.2,0,emit=1),seg=10)
def module(x,gap=True,e=0,h=0,c=0,ck=0,cr=0,cars=(),snowk=0,fillk=1):
    """мост через ущелье целиком, ширина 2.1; e — насколько удлинился (−1…1)"""
    w=1.05; soil=mat('soil',.85,.25,9); gr=mat(mx((.16,.34,.06),(.85,.88,.92),c),.9,.3,14); m=conc(h,c)
    for s in(-1,1):
        ext([(x+s*w,-7),(x+s*.42,-7),(x+s*.42,-3.2),(x+s*.58,-.45),(x+s*.58,-.2),(x+s*.78,-.2),(x+s*.78,-.06),(x+s*w,-.06)],-.6,.8,soil,.02); box((x+s*.915,.1,-.03),(.27,1.4,.08),gr,.02); box((x+s*.68,.0,-.24),(.2,1.1,.1),'grey',.01)
    G=(.09-.055*e) if gap else 0; L,R_=x-.78,x+.78-G
    ext([(L,-.17),(R_,-.17),(R_,0),(L,0)],-.5,.5,m,.01); box(((L+R_)/2,0,.012),(R_-L-.02,.86,.03),mat('conc2',.9,.2,40),0)
    for i in range(6): box((L+.15+i*.26,0,.03),(.12,.03,.01),'white',0)
    for s in(-1,1): box((x,s*.47,.16),(1.5,.03,.03),'cream',.01); [box((x-.7+i*.28,s*.47,.08),(.03,.03,.16),'cream',.005) for i in range(6)]
    box((x,0,-1.65),(.22,.7,2.9),m,.03); box((x,0,-.24),(.5,.8,.12),m,.02)
    if gap: cyl((x+.68,0,-.185),.03,.9,'metal',(math.pi/2,0,0),0)
    box((x,.1,-4.95),(1.0,1.3,4.2),mat('water',.1,.25,5,emit=.3) if c<.5 else mat('ice',.2,.1),0)
    for i in range(5): sph((x-.4+.2*i+.05*math.sin(nw()*1.5+i),-.5,-2.86+.015*math.sin(nw()*3+i)),(.13,.05,.035),W_() if c<.5 else mat('white',.5,0),seg=12)
    if ck>0:
        for i,(q,a) in enumerate(((-.45,-.17),(-.12,-.17),(.2,-.17),(.5,-.17))): zig(crk(x+q,0,a,i+3,4,.04),.014,mat('dark',1,0),min(1,ck*1.6-i*.2),-.515)
    if cr>0: # крошится у берега
        zig(crk(x+.7,.0,-.17,9,4,.05),.016,mat('dark',1,0),min(1,cr*2),-.515); R=random.Random(5)
        for i in range(12):
            u=(R.random()+nw()*.45)%1; 
            if u<cr: s=R.uniform(.02,.05); box((x+.7-.25*u*R.random(),-.55-.1*R.random(),-.1-2.6*u*u),(s*1.4,s,s),m,.005,(u*9,i,u*5))
    if snowk>0: [box((x+s*.915,.1,.03),(.28,1.41,.07*snowk),mat('white',.7,.15),.03) for s in(-1,1)]; box((x,-.47,.19),(1.5,.06,.04*snowk),mat('white',.7,.1),.015)
    for X,cl in cars:
        if abs(X)<.72: car(x+X,.03,cl,.36,dz=.035*max(0,1-abs(X-.66)/.05) if gap else 0)
def duo(k=0,h=0,c=0,eL=0,ck=0,cr=0,cars=True,snowk=0,t=None,lb=True,zoom=1):
    q=lambda o_: ((nw()*.55+o_)%1.7)-.85
    for x,g in((-1.1,True),(1.1,False)): module(x,g,eL if g else 0,h,c,0 if g else ck,0 if g else cr,((q(0),'red' if g else 'orange'),(q(.85),'yellow' if g else 'film')) if cars else (),snowk)
    skyb(h,c); setup(mx((0,-12.6,.9),(0,-11.6,.3),k),(0,0,-.75),51,key=1000,bg=(.12,.2,.24))
    if lb: lab('СО ЩЕЛЬЮ',CY,(-1.1,-.5,1.05)); lab('СПЛОШНОЙ',YE,(1.1,-.5,1.05))
    if snowk: snow(3,60,-2.4,2.4,-3.5,3,-1.2,snowk)
def near(g=.3,kind='L',h=0,c=0,comb=0,ck=0,cam=(.6,-6.4,1.7),tgt=(0,0,.1),lens=46,snowk=0,roll=True,y0=-1.0,lift=0,rubber=0):
    """конец моста крупно: слева полотно, справа берег; щель шириной g у x=0"""
    m=conc(h,c); E=-g if kind=='L' else 0; soil=mat('soil',.85,.25,9); asp=mat('conc2',.9,.2,40); R=random.Random(4)
    ext([(-5,-.55),(E,-.55+lift),(E,lift),(-5,0)],y0,1.2,m,.02); ext([(-5,0),(E,lift),(E,.07+lift),(-5,.07)],y0+.06,1.15,asp,.01)
    for i in range(26): r=R.uniform(.03,.075); sph((E-.1-R.random()*3.6,y0+r*.25,R.uniform(-.47,-.1)+lift*.6),(r*1.25,r*.5,r),R.choice(['grey','conc2',(.5,.44,.36)]),(0,R.random()*3,0),14)
    b=conc(0,c); ext([(0,0),(5,0),(5,-4),(-1.7,-4),(-1.7,-.95),(0,-.95)],y0,1.2,b,.02); ext([(0,0),(5,0),(5,.07),(0,.07)],y0+.06,1.15,asp,.01); ext([(.9,-.3),(5,-.3),(5,-4),(.5,-4)],y0-.02,y0+.3,soil,.02)
    for i in range(-4,5): box(((i*.9 if i<0 else i*.9+.35)+(E if i<0 else 0),.1,.075),(.45,.07,.012),'white',0)
    if roll:
        X=-.85+(E+.3)*.5; cyl((X,.1,-.75),.16,2.1,'metal',(math.pi/2,0,0),.02); box((X+(E+.3)*.5,.1,-.57),(.75,2.1,.05),'grey',.01); box((-.85,.1,-.93),(.9,2.1,.05),'grey',.01); a=(E+.3)*.5/.16; tube([(X-.11*math.sin(a),y0-.06,-.75-.11*math.cos(a)),(X+.11*math.sin(a),y0-.06,-.75+.11*math.cos(a))],.03,mat('yellow',.4,0,emit=.3))
    else: box((-.85,.1,-.75),(.8,2.1,.4),b,.02)
    if comb:
        s=mat('metal',.25,.02); n=9
        for i in range(n): y=-.85+i*.235; box((E-.28+(g*.42),y,.09),(.56+g*.84,.1,.06),s,.01); box((.28-(g*.42)+.0,y+.1175,.09),(.56+g*.84,.1,.06),s,.01)
    if rubber: sph((E/2,.1,-.02),(g/2+.03,1.1,.13),mat('dark',.5,.05)); box((E/2,y0+.02,-.03),(g,.05,.16),mat('dark',.5,.05),.03)
    if ck:
        for i,(q,d) in enumerate(((-.9,.55),(-1.9,.55),(-.35,.5),(.5,.28))): zig(crk(q,.06,-d+.02,i+20,9,.08),.02,mat('dark',1,0),min(1,max(0,ck*1.9-i*.3)),y0-.02)
    if snowk: box((-2.55,.1,.1),(5,2.1,.07*snowk),mat('white',.7,.15),.03) if kind!='L' else box((-2.5+E,.1,.1),(5,2.1,.07*snowk),mat('white',.7,.15),.03); box((2.5,.1,.1),(5,2.1,.07*snowk),mat('white',.7,.15),.03); snow(3,46,-3,3,-2,4,-1.4,snowk)
    skyb(h,c); c_=tuple(t+(q-t) for q,t in zip(cam,tgt)); setup(c_,tgt,lens,key=900,bg=(.12,.2,.24))
def bracket(x0,x1,z,y,t,m='yellow'):
    q=mat(m,.4,0,emit=.6); box(((x0+x1)/2,y,z),(abs(x1-x0),.035,.035),q,.005); [box((x,y,z-.09),(.035,.035,.22),q,.005) for x in(x0,x1)]; lab(t,YE,((x0+x1)/2,y,z+.2))
def full(e=0,h=0,c=0,cam=(0,-12.2,1.2),tgt=(0,0,.05),sup=False,cars=False):
    """весь мост длинный"""
    m=conc(h,c); soil=mat('soil',.85,.25,9); gr=mat('grass',.9,.3,14); L,R_=-1.75,1.62+.1*e
    for s in(-1,1): ext([(s*3.4,-8),(s*1.15,-8),(s*1.15,-3.5),(s*1.45,-.5),(s*1.45,-.3),(s*1.8,-.3),(s*1.8,-.02),(s*3.4,-.02)],-.7,1,soil,.02); box((s*2.6,.15,0),(1.62,1.7,.1),gr,.03)
    ext([(L,-.2),(R_,-.2),(R_,.02),(L,.02)],-.55,.6,m,.01); box(((L+R_)/2,0,.03),(R_-L,.95,.03),mat('conc2',.9,.2,40),0); [box((L+.2+i*.4,0,.05),(.2,.03,.01),'white',0) for i in range(8)]
    box((0,0,-1.85),(.3,.8,3.2),m,.03); box((0,0,-.27),(.7,.95,.14),m,.02); box((0,.1,-5.65),(2.6,1.6,5),mat('water',.1,.25,5,emit=.3),0)
    for s in(-1,1): box((-.05,s*.55,.22),(3.2,.03,.03),'cream',.01); [box((-1.6+i*.35,s*.55,.12),(.03,.03,.2),'cream',.005) for i in range(10)]
    if sup:
        ext([(-1.74,-.3),(-1.5,-.3),(-1.62,-.2)],-.62,.4,mat('red',.4,.03),.01); cyl((1.58+.05*e,0,-.25),.05,1.25,mat('yellow',.3,0,emit=.3),(math.pi/2,0,0),0)
    skyb(h,c); setup(cam,tgt,51,key=1000,bg=(.12,.2,.24))
# ---- планы ----
def a1():
    k=lin(0,3.5); X=mx(-3.1,-.95,k); near(.24,cam=(mx(-2.0,-.5,k),-6.3,1.9),tgt=(mx(-2.0,-.35,k),0,.55),lens=44); car(X,.08,'red',1.25,y=-.25,dz=.008*math.sin(nw()*17))
def a1b(): # колесо перескакивает щель
    k=sec(3.5); X=-1.55+.95*k; b=sum(.09*math.exp(-abs(X+d+.12)*14) for d in(.475,-.475)); near(.24,cam=mx((.5,-3.9,.9),(.3,-3.6,.7),at(3.5,5.8)),tgt=(-.1,-.4,.15),lens=44); car(X,.08,'red',1.25,y=-.45,dz=b,tilt=.02*math.sin(k*6))
def a1c(): # камера ныряет к щели: разрезан насквозь
    k=at(5.8,8.0); near(.24,cam=mx((.5,-4.4,2.6),(-.1,-3.5,.1),k),tgt=mx((-.1,0,.1),(-.12,-.9,-.25),k),lens=46)
    if sec(6.9)>0: q=mat('yellow',.4,0,emit=.7); u=at(6.9,7.5); [box((x,-1.04,mx(.1,-.27,u)),(.03,.03,mx(0,.78,u)),q,.005) for x in(-.25,.01)]; lab('НАСКВОЗЬ',YE,(-.12,-1,.42)) if u>.9 else None
def a2():
    near(.3,cam=mx((1.2,-7.3,2.6),(.7,-6.6,2.3),at(8.6,14.2)),tgt=(-.1,0,1.25),lens=42,y0=-1.2); u=at(11.6,12.1)*(1+.0); w=.08*math.sin(nw()*8)*u; s=at(8.6,9.3)
    worker((-.15,-.1,.07),((-.55,-.45,1.15),(mx(.5,.3,u)+w,-.5,mx(1.1,2.48,u))),(0,-.75) if u<.5 else (.3,.1),'calm' if u<.5 else 'wow',blink=bl(),lean=.14*(1-u),head_tilt=.08*u,feet=((-.05,0),(-.05,0)))
def a3(): duo(at(14.2,20.3))
def a3b(): near(.3,cam=mx((.6,-5.2,1.7),(.2,-4.5,1.3),at(20.3,22)),tgt=(-.15,0,-.1)); lab('ЩЕЛЬ',CY,(-.15,-1,.45))
def a3c(): # щель залили
    k=at(22.1,23.6); near(.3,cam=mx((.5,-5.2,1.9),(.2,-5.0,1.6),at(22,25.9)),tgt=(-.1,0,.15)); h=.62*k; box((-.15,.1,-.55+h/2),(.31,2.18,h+.002),mat((.5,.5,.48),.5,.15,22),.01)
    if k<1: tube([(-.15+.02*math.sin(nw()*20+i),-.2,2.6-i*.35*(1)) for i in range(8)],[.07+.015*math.sin(nw()*17+i*2) for i in range(8)],mat((.5,.5,.48),.5,.15,22))
    x=mx(-3.2,3.4,lin(24.0,1.9)); car(x,.08,'orange',1.1,y=-.3) if sec(24)>0 else None; lab('ЗАЛИЛИ',YE,(-.15,-1,.5)) if 0<sec(23.3) and sec(24.2)<0 else None
def a4(): # лето
    h=at(26.0,29.5); duo(at(25.9,30.4),h=h,eL=h,cr=0); sun(0,3.1,at(25.9,27)); thermo(0,-.9,.55,mx(.1,1,h),.75)
def a4b(): # сто метров
    h=.5+.5*math.sin(sec(33.2)*1.9) if sec(33.1)>0 else .8; full(0,h,(1-h)*.8,cam=mx((0,-12.6,1.4),(0,-11.6,1.0),at(30.4,35.2))); u=at(31.9,32.8); q=mat('yellow',.4,0,emit=.6)
    if u>.02: box((-.06,-.7,.62),(3.35*u,.035,.035),q,0); [box((-.06+s*1.67*u,-.7,.62),(.035,.035,.25),q,0) for s in(-1,1)]; lab('100 МЕТРОВ',YE,(-.06,-.7,.82))
    thermo(1.3,-.9,2.0,h,.9); lab('+30 °C' if h>.5 else '-30 °C',YE if h>.5 else CY,(.35,-.9,2.0)) if sec(33.1)>0 else None
def hand(x,y,z,s=1):
    """раскрытая ладонь тыльной стороной вверх, пальцы от зрителя"""
    c=mat('cream',.8,.1); box((x,y,z),(.5*s,.5*s,.14*s),c,.06); [tube([(x+(-.19+.127*i)*s,y+.22*s,z),(x+(-.2+.133*i)*s,y+(.5+.06*(i in(1,2)))*s,z-.01)],.066*s,c) for i in range(4)]; tube([(x-.22*s,y-.12*s,z),(x-.38*s,y+.06*s,z),(x-.42*s,y+.2*s,z)],.065*s,c); tube([(x,y-.3*s,z+.02),(x+.05,y-1.5*s,z+.25)],.2*s,'yellow'); tor((x,y-.28*s,z+.01),.2*s,.05*s,c,(math.pi/2,0,0))
def a5(): # семь сантиметров — ладонь
    u=at(37.3,38.0); near(.52,cam=mx((.4,-3.6,3.4),(.1,-3.2,3.1),at(35.2,39.4)),tgt=(-.2,-.2,.1),lens=44); bracket(-.52,0,.3,.55,'ПОЧТИ 7 СМ') if sec(35.6)>0 else None; hand(-.26,mx(-2.6,-.35,u),.2,.98) if sec(37.2)>0 else None
def a5b(): # не остановить
    k=at(40.0,44.6); x=mx(-.55,.55,k); back('teal',5); floor(); m=conc(.5); ext([(x-6,0),(x,0),(x,2.0),(x-6,2.0)],-.9,.9,m,.04); R=random.Random(2); sh=.02*math.sin(nw()*31)
    for i in range(40): r=R.uniform(.04,.1); sph((x-.12-R.random()*2.4,-.9+r*.25,R.uniform(.12,1.88)),(r*1.2,r*.5,r),R.choice(['grey','conc2',(.5,.44,.36)]),seg=14)
    arrow((x-1.5,-1.0,2.35),(x-.3,-1.0,2.35),.07,mat('red',.4,0,emit=.5)); worker((x+.72,-.55,0),((-.68,-.25,1.35),(-.62,-.05,1.05+sh)),(-1,-.1),'wow',lean=.1,head_tilt=-.16+sh,blink=.4*bl(),feet=((.1,0),(-.18,0)))
    for i in range(6): u=(i/6+nw()*1.1)%1; sph((x+1.0+.35*u,-.7-.05*i,.06+.2*u),.07*(1-u)+.01,mat('conc2',.9,.1,alpha=.7),seg=10)
    setup(mx((.9,-6.9,1.9),(.6,-6.4,1.8),k),(.05,0,1.35),42)
def a6(): # один конец закреплён, другой на катке
    e=math.sin(sec(44.8)*1.7); full(e,.3+.3*e,0,sup=True,cam=mx((0,-11.9,1.0),(0,-10.9,.7),at(44.8,51)),tgt=(0,0,-.1)); r=mat('red',.4,0,emit=.8); y=mat('yellow',.4,0,emit=.9)
    if sec(47.3)>0: tor((-1.62,-.75,-.25),.24,.03,r,(math.pi/2,0,0)); lab('ЗАКРЕПЛЁН',RE,(-1.2,-.7,-.85))
    if sec(49.0)>0: tor((1.58,-.75,-.25),.24,.03,y,(math.pi/2,0,0)); lab('НА КАТКЕ',YE,(1.2,-.7,-.85))
    d=.5 if e*0+math.cos(sec(44.8)*1.7)>0 else -.5; arrow((.9-d*.5,-.7,.55),(.9+d*.5,-.7,.55),.045,mat('green',.4,0,emit=.6))
def a6b(): # щель сужается
    k=at(51.1,53.8); near(mx(.46,.12,k),h=k,cam=mx((.4,-5.4,.9),(0,-4.9,.5),at(51,54.6)),tgt=(-.45,0,-.3)); arrow((-1.7,-1.15,.32),(-.85,-1.15,.32),.045,mat('red',.4,0,emit=.6)); lab('ЩЕЛЬ ЗАБРАЛА ДЛИНУ',CY,(-.35,-1,.75)) if sec(52.7)>0 else None
def a7(): # справа упёрся, крошится
    p=at(56.5,57.6); q=at(58.1,60.2); near(0,'R',h=1,roll=False,cam=mx((.6,-5.6,1.5),(.1,-4.6,1.0),at(54.6,60.3)),tgt=(-.2,0,-.1),lift=.16*q,ck=0); sh=.015*math.sin(nw()*40)*p; arrow((-1.75,-1.2,.42),(-.5+sh,-1.2,.42),.06,mat('red',.4,0,emit=.6)); arrow((1.35,-1.2,.42),(.35-sh,-1.2,.42),.06,mat('red',.4,0,emit=.6))
    zig([(-.02,.05),(-.14,-.08),(-.05,-.2),(-.2,-.34),(-.1,-.5)],.02,mat('dark',1,0),q*1.5,-1.02); zig([(.02,.0),(.16,-.14),(.08,-.3),(.24,-.5)],.018,mat('dark',1,0),q*1.3,-1.02); R=random.Random(7); m=conc(1); s0=sec(58.2)
    if s0>0:
        for i in range(36):
            t0=R.random()*1.7; u=s0-t0; s=R.uniform(.035,.1); vx,vz=R.uniform(-.7,.7),R.uniform(.5,1.8)
            if u>0: z=max(-1.5,-.05+vz*u-2.6*u*u); box((vx*u-.02,-1.1-.35*min(1,u),z),(s*1.3,s,s),m if i%2 else 'conc',.01,(u*5*(z>-1.5)+i,i,0))
def a8(): # зима
    c=at(60.4,61.8); duo(at(60.4,63.8),c=c,h=(1-c)*.8,eL=1-2*at(61.9,63.4),cr=.0,cars=False,snowk=c,ck=0); thermo(0,-.9,.55,mx(1,.03,c),.75)
def a8b(): k=at(63.8,65.2); near(mx(.14,.5,k),c=1,snowk=1,cam=mx((.4,-5.4,1.1),(0,-4.9,.7),at(63.8,66.5)),tgt=(-.4,0,-.2)); arrow((-.75,-1.15,.42),(-1.6,-1.15,.42),.045,mat('film',.4,0,emit=.6)); lab('ПРОСТО ШИРЕ',CY,(-.3,-1,.85)) if sec(64.8)>0 else None
def a8c():
    q=at(68.2,70.2); near(0,'R',c=1,snowk=1,roll=False,ck=q,cam=mx((.0,-5.8,1.3),(-.4,-5.1,.8),at(66.5,70.8)),tgt=(-.6,0,-.1)); d=.06*math.sin(nw()*7); arrow((-1.0,-1.2,.45),(-2.0-d,-1.2,.45),.055,mat('film',.4,0,emit=.6)); arrow((-.3,-1.2,.45),(.7+d,-1.2,.45),.055,mat('film',.4,0,emit=.6))
def stones(k,g,seed=3,n=26,out=0):
    R=random.Random(seed)
    for i in range(n):
        u=min(1,max(0,k*1.5-i/n*.5)); s=R.uniform(.045,.085); X=-g/2+R.uniform(-g/2+.05,g/2-.05); z1=-.5+.55*(i/n); z=mx(1.9+R.random(),z1,u*u); 
        if u>0: sph((X,-.95+R.uniform(0,.5),z),(s*1.2,s,s),R.choice(['grey','sand',(.3,.24,.19)]),(i,i,0),14)
def a9(): # забилась камнями, мост упёрся
    k=at(72.6,74.0); p=at(74.3,75.4); g=mx(.46,.36,p); near(g,h=p,cam=mx((.5,-5.2,1.5),(.1,-4.5,1.0),at(70.8,76)),tgt=(-.25,0,-.05)); stones(k,g) if k>0 else None
    if p>.6: arrow((-1.7,-1.2,.42),(-.65+.02*math.sin(nw()*35),-1.2,.42),.055,mat('red',.4,0,emit=.6)); lab('УПЁРСЯ',RE,(-.2,-1,.75)); zig([(-.37,.0),(-.5,-.12),(-.42,-.26),(-.58,-.42)],.018,mat('dark',1,0),p,-1.02)
def a9b(): # гребёнка
    u=at(76.7,77.7); s=.2+.08*math.sin(nw()*1.8); near(s,cam=mx((.9,-3.3,2.6),(.5,-3.0,2.4),at(76,78.4)),tgt=(-.1,-.1,.0),lens=40,comb=1 if u>.1 else 0); lab('ГРЕБЁНКА',YE,(-.1,.4,.45)) if u>.8 else None
def a9c(): near(.3+.05*math.sin(nw()*1.8),cam=(.7,-3.7,1.3),tgt=(-.15,-.4,.0),lens=42,rubber=1); lab('РЕЗИНА',YE,(-.15,-1,.4))
def a9d(): # чистят
    w=.22*math.sin(nw()*7); near(.3,comb=1,cam=(.9,-7.0,2.5),tgt=(.1,0,1.15),lens=42,y0=-1.3); worker((.75,.0,.07),((-.55+w*.6,-.5,1.15),(-.1+w*.3,-.5,1.45)),(-.5,-.7),'smile',lean=.12,blink=bl()); a=(.75+.1+w*.1,-.66,1.85); b=(-.1+w,-.85,.2); tube([a,mx(a,b,.5),b],.035,'wood'); box((b[0],b[1],.2),(.46,.16,.16),'yellow',.03)
    R=random.Random(1)
    for i in range(7): u=(R.random()+nw()*.8)%1; sph((-.2-1.0*u,-.9+.3*R.random(),.14+.25*u*(1-u)*2),.035*(1-u)+.012,'sand',seg=8)
def roomw(): box((0,1.2,2),(12,.2,8),'wall'); [box((-4+i*.42,-.6,.0),(.405,3.4,.06),mat((.45,.22,.08) if i%2 else (.52,.27,.1),.45,.1,5),.01) for i in range(20)]; box((0,0,-.13),(12,6,.2),'conc')
def a10(): # дома: снимает плинтус
    u=at(83.0,83.7); roomw(); box((0,1.05,.11),(9,.08,.2),'white',.02) if u<.03 else [box((-2.9,1.05,.11),(4,.08,.2),'white',.02),box((3.4,1.05,.11),(3,.08,.2),'white',.02)]; box((.45,1.09,.045),(2.9,.05,.05),mat('dark',.9,0),0) if u>.03 else None
    box((.45,1.02-1.78*u,.11+.72*u),(2.9,.08,.2),'white',.02); k=at(81,84.4); worker((-.1,.15-.1*u,0),((-.5,-.55,.3+.55*u),(.5,-.55,.3+.55*u)) if u>.03 else ((-.5,-.35,.75),(.5,-.35,.75)),(.1,-.5) if u<.5 else (.1,.1),'calm' if u<.5 else 'smile',crouch=.32,lean=.12,blink=bl()); setup(mx((.9,-6.0,2.2),(.5,-5.3,1.8),k),(.15,0,1.0),42)
def floorsec(g=.3,swell=0,skirt=0,cam=(0,-5,1.2),tgt=(0,0,0),lens=46,wet=0):
    """пол у стены в разрезе: стена справа, ламинат слева"""
    box((1.5,0,1.5),(3,2,7),mat('brick',.85,.3,6),.02); box((-.02,0,1.5),(.06,2.02,7),mat('wall',.7,.05),.01); ext([(-7,-1.6),(0,-1.6),(0,-.1),(-7,-.1)],-1,1,mat('conc',.85,.25,22),.01); box((-3.5,0,-.07),(7-.1,2,.06),mat('film',.5,0),.0)
    E=-.05-g; n=40; Lg=3.4; H=lambda x: swell*.95*max(0,math.cos((x+1.75)/1.35*math.pi/2))**1.6 if abs(x+1.75)<1.35 else 0; P=[mx(-5.5,E,i/n) for i in range(n+1)]; w=mat(mx((.45,.22,.08),(.28,.14,.07),wet*.6),.45,.12,6)
    ext([(x,-.04+H(x)) for x in P]+[(x,.14+H(x)) for x in reversed(P)],-1,1,w,.008)
    for x in(-.9,-1.75,-2.6,-3.5): box((x,-1.005,.05+H(x)),(.025,.02,.18),'dark',0)
    if skirt: ext([(-.05,.15),(-.4,.15),(-.38,.3),(-.14,.62),(-.05,.62)],-1,1,mat('white',.4,.03),.03)
    box((-3.5,2.5,3),(9,.1,10),'wall'); setup(cam,tgt,lens,key=850)
def a10b(): # зазор крупно
    u=at(84.0,84.6); floorsec(.3,0,0,cam=mx((-1.1,-4.9,1.5),(-.6,-4.0,1.1),at(84.4,87.7)),tgt=(-.45,0,.1)); bracket(-.35,-.05,.42,-1.0,'ОКОЛО 1 СМ') if sec(85.8)>0 else None
def a10c(): # без зазора: горб
    w=at(88.4,89.3); q=at(88.9,90.6); floorsec(0,q,0,cam=mx((-1.4,-6.4,1.7),(-1.3,-5.9,1.5),at(87.7,91.1)),tgt=(-1.35,0,.45),wet=w); lab('БЕЗ ЗАЗОРА',YE,(-1.5,-1,1.75)); R=random.Random(5)
    for i in range(16):
        u=(R.random()+nw()*.5)%1; x=-.5-2.8*R.random(); drop((x,-1.06,1.35-1.2*u),.045*min(1,u*6,(1-u)*6)) if q<.5 and sec(88.2)>0 else None
def a11(): duo(at(91.1,92.5),ck=1,cr=1,cars=True)
def a11b():
    k=sec(92.4); X=-3.9+1.05*k; b=sum(.07*math.exp(-abs(X+d+.12)*12) for d in(.475,-.475)); near(.3,comb=1,cam=mx((-.3,-4.6,1.4),(.9,-7.0,2.3),at(92.5,95)),tgt=mx((-.15,0,.1),(.25,0,1.15),at(92.5,95)),lens=42,y0=-1.3); car(X,.08,'red',1.15,y=-.75,dz=b); w=.14*math.sin(nw()*8); worker((.95,.35,.07),((-.55,-.35,1.1),(.62+w,-.4,2.3)),(-.5 if X<.3 else 0,-.1),'smile',blink=bl(),head_tilt=.05)
main([(0,a1),(3.5,a1b),(5.8,a1c),(8.6,a2),(14.44,a3),(20.3,a3b),(22.0,a3c),(25.9,a4),(30.38,a4b),(35.2,a5),(39.4,a5b),(44.84,a6),(51.04,a6b),(54.62,a7),(60.36,a8),(63.8,a8b),(66.52,a8c),(70.76,a9),(76.02,a9b),(78.45,a9c),(79.15,a9d),(80.98,a10),(84.5,a10b),(87.74,a10c),(91.16,a11),(92.52,a11b)])
