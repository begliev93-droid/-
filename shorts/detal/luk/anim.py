# Анимация ролика 6 (почему люк круглый)
import sys,os; sys.path.append(os.path.dirname(os.path.abspath(__file__))+'/..')
from more import *
R0,R1,TK=.55,.62,.10 # половина отверстия, половина крышки, толщина
STK=math.sqrt(R1**2-R0**2) # на этой высоте застревает круглая крышка, поставленная на ребро
iron=lambda e=0: mat((.13,.14,.16),.38,.12,30,emit=e)
road=lambda: mat((.20,.21,.23),.95,.35,45)
def lid(kind='o',r=R1,c=None,th=TK):
    """крышка: центр в нуле, лицом вверх"""
    m=c or iron(); k=mat((.30,.32,.35),.35,.05); slabc(con(kind,r),-th/2,th/2,m)
    for s in(-1,1):
        z=s*th/2; [rim(kind,r*q-.018,r*q+.018,z,s*.016,k) for q in(.86,.55)]
        for i in range(12): a=i*math.pi/6; q=.70*(1/max(abs(math.cos(a)),abs(math.sin(a))) if kind=='s' else 1); sph((r*q*math.cos(a),r*q*math.sin(a),z),(.045,.045,.02),k,seg=10)
        cyl((0,0,z),.13,.03,k)
def lidat(loc,rot=(0,0,0),kind='o',**a): return grp(lambda: lid(kind,**a),loc,rot)
def outer(P,w):
    Q=[]
    for x,y in P: k=w/max(abs(x),abs(y)); Q.append((x*k,y*k))
    return Q
def hole(kind='o',rot=0,w=6,deep=3,half=False,x=0,y=0,m=None,r0=R0,r1=R1):
    """дорога с люком: выемка под крышку и шахта"""
    A,B=con(kind,r1+.015,rot),con(kind,r0,rot); fr=mat('metal',.35,.05)
    def f():
        strip(outer(A,w),0,A,0,m or road(),half); rim(kind,r1+.01,r1+.075,-.002,.03,fr,rot,half); strip(A,0,A,-TK,fr,half); strip(A,-TK,B,-TK,fr,half); strip(B,-TK,B,-deep,mat((.34,.33,.31),.9,.3,10),half)
    return grp(f,(x,y,0))
def cut(kind='o',rot=0,deep=3.6,w=3,water=True):
    """люк в разрезе: передняя половина земли убрана"""
    hole(kind,rot,w,deep,True); P=con(kind,R0,rot); X=max(abs(P[0][0]),abs(P[NC//2][0])); XX=max(abs(con(kind,R1+.015,rot)[0][0]),.01)
    for s in(-1,1):
        q=lambda a,b,c,d,m: box((s*(a+b)/2,.03,(c+d)/2),(b-a,.06,d-c),m,0)
        q(XX,w,-.18,0,road()); q(X,w,-.18,-TK,'metal') if 0 else None; q(X+.12,w,-deep,-.18,mat('soil',.9,.4,8)); q(X,X+.12,-deep,-TK,mat('conc',.85,.25,22)); q(X,XX,-.18,-TK,mat('metal',.35,.05))
        R=random.Random(3+s)
        for i in range(12): r=R.uniform(.05,.11); sph((s*R.uniform(X+.3,w-.2),.0,R.uniform(-deep+.1,-.35)),(r*1.4,.03,r),(.3,.24,.19),seg=12)
    box((0,.6,-deep-1.5),(2*w,1.2,3),mat('soil',.9,.4,8),0)
    if water: box((0,.3,-deep+.1),(2*X,.7,.3),mat('water',.1,.2,5,emit=.25),0)
    for i in range(int(deep/.35)-1): tube([(-.16,X*.82 if kind=='o' else .5,-.45-.35*i),(-.16,.28,-.45-.35*i),(.16,.28,-.45-.35*i),(.16,X*.82 if kind=='o' else .5,-.45-.35*i)],.022,mat('metal',.3,0))
def town(y=7):
    box((0,y+2,0),(60,.2,50),mat((.26,.48,.58),.9,0,emit=.35),0); R=random.Random(4)
    for i in range(7): h=R.uniform(2.6,4.6); x=-5.4+i*1.8; box((x,y,h/2),(1.6,1,h),mat(R.choice([(.75,.45,.25),(.7,.6,.42),(.35,.5,.5),(.65,.35,.28)]),.9,.1),.04); [box((x+a*.4,y-.52,b),(.34,.05,.45),mat('teal' if (i+j)%3 else (1,.75,.3),.3,0,emit=.1 if (i+j)%3 else .6),.01) for j,(a,b) in enumerate([(a,b) for a in(-1,1) for b in(.9,1.8,2.7) if b<h-.3])]
    box((0,y-1.2,.06),(60,1.6,.12),mat('conc',.85,.2,18),.02)
def cam(a,b,k,t,lens=42,**q): setup(mx(a,b,k),t,lens,bg=(.16,.24,.28),**q)
def settle(t,y=0): # блинчик: крышка дозванивает
    x=max(0,t); return .16*math.exp(-x*4)*(t>=0)
# ---- планы ----
def b1(): # круглую пытаются протолкнуть
    p=.10*abs(math.sin(nw()*4.6)); hole(); town(); lidat((0,0,STK+.02+p),(math.pi/2,0,.12*math.sin(nw()*3))); z=STK+R1+p
    worker((0,.85,0),((-.34,-.72,z+.02),(.34,-.72,z+.02)),(0,-.9),'calm' if sec(1.6)<0 else 'wow',lean=.38,blink=bl()); cam((1.3,-5.2,3.4),(.7,-4.6,2.9),at(0,3.6),(0,.2,.85))
def b1b(): # крутят как угодно — и она ложится на место
    f=at(5.62,6.1); a=mx(0,math.pi*2.2,lin(3.62,2.2)); hole(); town(); t=sec(6.1)
    if t<0: lidat((0,0,mx(STK+.02,.06,f)),(mx(math.pi/2,.0,f),0,a))
    else: w=settle(t); lidat((0,0,-TK/2+w*.3),(w*math.cos(t*22),w*math.sin(t*22),a))
    cam((1.0,-3.6,3.6),(.3,-3.0,3.0),at(3.6,7.2),(0,0,.1)); lab('НЕ ПРОВАЛИТСЯ',GR,(0,-.3,1.15)) if t>0 else None
def b2(): # круг превращается в квадрат
    q=at(7.95,8.9); hole(q); f=bounce(lin(9.96,.8)) if sec(9.96)>0 else None; town()
    if sec(9.0)>0: z=1.5*(f if f is not None else 1); lidat((0,0,z-TK/2),(0,0,0),'s')
    u=at(12.3,12.9); worker((0,1.5,0),((-.10-.06*math.sin(nw()*9),-.55,1.15),(.10+.06*math.sin(nw()*9),-.55,1.12)),(0,-.8),'smile',blink=bl()); cam((.9,-5.2,3.6),(.4,-4.5,3.1),at(7.3,14.2),(0,.4,.75))
    lab('КВАДРАТНЫЙ',YE,(0,0,2.9)) if sec(8.9)>0 else None
def b3(): # на ребро, наискосок — и вниз
    cut('s',math.pi/4); box((0,5,0),(40,.2,40),'wall',0); up=at(14.5,15.7); tw=at(15.9,17.3); g=max(0,sec(18.5)); z=mx(-TK/2,R1+.03,up)-2.2*g*g
    lidat((0,.0,z),(up*math.pi/2,0,mx(math.pi/4,0,tw)),'s') if z>-3.2 else None
    d=min(1.9,max(0,-z)); cam((1.1,-5.4,2.3),(.2,-5.6,1.3),at(14.2,18.2),(0,0,.1-d*.75))
    lab('НАИСКОСОК',YE,(0,0,1.75)) if 0<sec(16.4) and g==0 else None
def b3b(): # внизу работает человек
    f=sec(22.5); z=mx(3.4,-.0,min(1,max(0,f/.45)**2)) if f>0 else 9; box((0,1.0,2),(5,.1,8),mat('conc',.9,.3,10),0); [box((s*1.35,0,2),(.3,2,8),mat('conc',.9,.3,10),0) for s in(-1,1)]; box((0,0,-1),(3,2,2),mat('water',.1,.25,5,emit=.25),0)
    for i in range(10): tube([(-.25,.95,.5+i*.4),(-.25,.72,.5+i*.4),(.25,.72,.5+i*.4),(.25,.95,.5+i*.4)],.03,mat('metal',.3,0))
    j=at(22.45,22.7); worker((mx(-.05,-.42,j),.25,0),((-.45,-.5,mx(1.2,1.75,j)),(.3,-.55,mx(1.2,1.8,j))),(.2,1 if f<.4 else -.5),'calm' if sec(21.9)<0 else 'wow',lean=-.05,head_tilt=.1*j)
    if f>0: lidat((.62,-.35,z+.62 if f<.45 else .58),(math.pi/2,mx(.5,.3,j),.25),'s')
    if f>.42:
        t=f-.42; R=random.Random(5)
        for i in range(26): vx,vz=R.uniform(-1.6,1.6),R.uniform(1.5,3.6); zz=vz*t-4.9*t*t; (sph((.62+vx*t,-.5+R.uniform(-.3,.2),zz),.045,W_(),seg=10) if zz>0 else None)
    cam((.5,-5.6,2.6),(.2,-5.0,2.0),at(21.1,23.9),(0,0,1.35),key=800)
def flat(kind,rot=0): hole(kind,rot,8,2.5); 
def topcam(k=0,h=5.4): setup((0,-.9-.3*k,h-.5*k),(0,0,0),42,bg=(.16,.24,.28),ld=(-4,-4,6))
def line(a,b,k,c,t=.035,z=.1):
    a,b=V((*a,z)),V((*b,z)); e=a.lerp(b,k)
    if k>.02: m=mat(c,.4,0,emit=.9); d=e-a; cyl((a+e)/2,t,d.length,m,d.to_track_quat('Z','Y').to_euler(),0); sph(a,t*2,m,seg=14); sph(e,t*2,m,seg=14)
def b4(): # сторона и диагональ сверху
    flat('s'); topcam(at(24,32)); d=at(27.3,28.2); s=at(30.2,31.0)
    line((-R0,-R0),(R0,R0),d,'yellow'); line((-R0,-R0-.0),(R0,-R0),s,'film'); lab('×1,4',YE,(.0,.95,.1)) if sec(28.75)>0 else None; lab('СТОРОНА',CY,(0,-.9,.1)) if sec(30.4)>0 else None
    if d<.02: [ringmark((a*R0,b*R0,.06),.14,rot=(0,0,0),t=.022) for a in(-1,1) for b in(-1,1)] if sec(26.0)>0 else None
def b4b(): # крышка проскакивает в длинную щель
    flat('s'); topcam(1); g=max(0,sec(33.6)); z=R1+.15-3.2*g*g; u=at(32.1,33.1); lidat((0,0,z),(math.pi/2,0,mx(0,math.pi/4,u)),'s') if z>-2.4 else None
    if g==0: line((-R0,-R0),(R0,R0),1,'yellow',.02,.03)
def b5(): # ширина круга одна
    flat('o'); topcam(at(35.1,40.8)); a=mx(0,math.pi*1.5,at(36.0,40.6)); c,s=math.cos(a),math.sin(a); slabc(con('o',R1),.02,.06,mat((.13,.14,.16),.5,.1,30,alpha=1)); line((-c*R1,-s*R1),(c*R1,s*R1),1,'yellow',.04,.14)
    for q in(-1,1): X,Y=q*c*R1,q*s*R1; line((X-s*.16,Y+c*.16),(X+s*.16,Y-c*.16),1,'yellow',.022,.14)
    lab('ВЕЗДЕ ОДИНАКОВО',YE,(0,1.05,.1)) if sec(39.1)>0 else None
def b5b(): # застряла: шире отверстия
    cut('o'); box((0,5,0),(40,.2,40),'wall',0); h=bounce(lin(40.9,.7)) if sec(40.9)>0 else 1; lidat((0,0,STK+.9*h),(math.pi/2,0,0)); cam((.9,-5.2,1.9),(.2,-4.4,1.3),at(40.8,43.6),(0,0,.15)); lab('ШИРЕ ОТВЕРСТИЯ',GR,(0,0,1.25)) if sec(41.6)>0 else None
def street_(): box((0,0,-.05),(30,14,.1),road(),0); town(5)
def b6(): # тяжело нести
    u=at(45.3,46.4); sh=.012*math.sin(nw()*38)*u; z=mx(.25,.92,u)+sh; street_(); lidat((0,-.72,z),(math.pi/2,0,0)); cr=mx(.32,.10,u); worker((0,.1,0),((-.56,-.72,z),(.56,-.72,z)),(0,-.5),'sad' if u>.5 else 'calm',lean=mx(.45,.12,u),crouch=cr,blink=1 if int(nw()*3)%4==0 else 0,head_tilt=.05*math.sin(nw()*5)*u)
    for i in range(3): q=(nw()*.8+i/3)%1; (drop((.42*(1 if i%2 else -1)+.1*q,-.35,2.35-.5*q),.03) if u>.9 else None)
    cam((.8,-6.0,1.9),(.4,-5.0,1.8),at(43.7,49.5),(0,0,1.15)); lab('ДЕСЯТКИ КГ',YE,(0,-.3,2.62)) if sec(46.4)>0 else None
def b6b(): # а круглую можно катить
    x=mx(-1.7,1.5,lin(49.6,3.2)); street_(); lidat((x,-.55,R1),(math.pi/2,-0,0)).rotation_euler=(math.pi/2,x/R1,0); st=math.sin(x*4.6); worker((x-.62,-.25,0),((.50,-.28,1.28),(-.45,-.35,1.1+.1*st)),(.8,-.3),'smile',blink=bl(),feet=((.28*st,.06*max(0,st)),(-.28*st,.06*max(0,-st))),lean=.08)
    cam((.1,-6.9,1.9),(.1,-6.5,1.8),at(49.6,52.7),(x*.75-.15,0,1.1))
def b7(): # любой поворот подходит
    hole(); town(); t=sec(55.2); a=nw()*(3.2 if t<0 else 0)+(0 if t<0 else 1); z=mx(1.5,.55,at(52.7,54.9)) if t<-.25 else .55*(1-((t+.25)/.25)**2) if t<0 else 0; w=settle(t); lidat((0,0,z-TK/2+.03*w),(w*.5*math.cos(t*24),w*.5*math.sin(t*24),a))
    if t<0: tor((0,0,z),.95,.02,mat('yellow',.4,0,emit=.7)); q=nw()*3.2; arrow((.95*math.cos(q),.95*math.sin(q),z),(.95*math.cos(q+.35),.95*math.sin(q+.35),z),.035,mat('yellow',.4,0,emit=.9))
    cam((.9,-4.3,3.3),(.3,-3.8,2.9),at(52.7,56.7),(0,0,.25)); lab('ЛЮБОЙ ПОВОРОТ',GR,(0,0,1.65)) if sec(54.4)>0 else None
def b7b(): # квадратная встала криво
    hole('s'); town(); a=.42+.30*math.sin(nw()*5)*(sec(59.0)<0); lidat((0,0,TK/2+.015+.02*abs(math.sin(nw()*10))),(.03,.02,a),'s'); worker((0,1.25,0),((-.62+.2*math.sin(nw()*5),-.72,.55),(.62+.2*math.sin(nw()*5),-.72,.55)),(0,-.95),'sad',lean=.5,crouch=.28,blink=bl()); cam((.9,-4.9,3.5),(.5,-4.5,3.2),at(56.7,59.7),(0,.2,.5)); [ringmark((R1*1.38*math.cos(a+math.pi/4+i*math.pi/2),R1*1.38*math.sin(a+math.pi/4+i*math.pi/2),.14),.12,'red',(0,0,0),.02) for i in(2,3)]
def b8(): # колодец в земле
    k=at(59.8,62.7); cut('o',deep=4.6); box((0,5,0),(40,.2,40),'wall',0); lidat((0,0,-TK/2)); cam((.9,-5.6,2.4),(.2,-6.6,.6),k,mx((0,0,-.4),(0,0,-1.5),k))
def b8b(): # земля давит со всех сторон
    box((0,0,-1.1),(12,12,2),mat('soil',.9,.4,6),0); R=random.Random(8); k=at(65.0,66.6); [sph((a*math.cos(b),a*math.sin(b),-.1),R.uniform(.08,.2),(.3,.24,.19),seg=12) for a,b in((R.uniform(1.5,4),R.random()*6.28) for _ in range(40))]
    c=mat(mx((.36,.37,.37),(.25,.62,.22),k),.8,.2,20,emit=.35*k); A,B=con('o',1.02),con('o',.78); strip(A,.15,B,.15,c); strip(A,.15,A,-.1,c); strip(B,.15,B,-.1,c); cyl((0,0,-.05),.78,.12,mat('dark',.9,0))
    for i in range(10):
        a=i*math.pi/5; d=.07*math.sin(nw()*4.5); q=at(62.9+i*.1,63.3+i*.1); r=mx(2.3,1.72,q)+d
        if q>.02: arrow((r*math.cos(a),r*math.sin(a),.22),((r-.55)*math.cos(a),(r-.55)*math.sin(a),.22),.055,mat('orange',.4,0,emit=.6))
    setup((0,-1.3,8.6-.6*at(62.7,67.5)),(0,0,0),42,bg=(.16,.2,.2),ld=(-4,-4,6)); lab('ПОРОВНУ',GR,(0,0,.3)) if k>.5 else None
def b9(): # треугольник с выпуклыми боками катится между линейками
    back('wall',3); w=1.5; P=con('t',w/2); ph=mx(0,math.pi*1.35,at(69.9,74.4)); Q=[(x*math.cos(ph)+z*math.sin(ph),-x*math.sin(ph)+z*math.cos(ph)) for x,z in P]; lo=min(z for _,z in Q); hi=max(z for _,z in Q); x0=-.75+ph*w/2*.72
    ext([(x0+a,b-lo) for a,b in Q],-.35,.05,mat('orange',.4,.04),.02); [sph((x0+Q[i][0]*.82,-.37,Q[i][1]*.82-lo),.05,'cream',seg=14) for i in(24,56,88)]
    for z in(-.09,w+.09): box((.1,-.15,z),(9,.7,.16),'wood',.02); [box((-3.2+.2*i,-.51,z),(.02,.02,.08 if i%5 else .13),'cream',0) for i in range(42)]
    X=x0; (arrow((X,-.45,w/2),(X,-.45,.03),.03,mat('yellow',.4,0,emit=.8)),arrow((X,-.45,w/2),(X,-.45,w-.03),.03,mat('yellow',.4,0,emit=.8)),lab('ШИРИНА ТА ЖЕ',YE,(x0,-.4,w+.55))) if sec(72.4)>0 else None
    cam((.5+x0,-6.6,1.5),(.1+x0,-6.0,1.1),at(67.6,74.8),(x0,0,.8)); lab('НЕ ЕДИНСТВЕННЫЙ',WH,(x0,-.4,w+.55)) if 0<sec(68.6) and sec(71)<0 else None
def b9b():
    hole('t'); town(); p=.06*abs(math.sin(nw()*5)); u=at(76.3,76.9); a=nw()*2
    lidat((0,0,mx(.34+p,-TK/2,u)),(mx(math.pi/2,0,u),0,mx(a%math.pi,0,u)),'t',c=mat('orange',.4,.05)); cam((.9,-4.2,3.3),(.5,-3.9,3.0),at(74.8,78.2),(0,0,.25)); lab('ТОЖЕ ДЕРЖИТСЯ',GR,(0,0,1.45)) if sec(75.3)>0 and sec(76.9)<0 else None; lab('СЛОЖНЕЕ СДЕЛАТЬ',YE,(0,0,1.45)) if sec(77.1)>0 else None
def b10(): # сдвинутая крышка переворачивается под ногой
    hole(); town(); d=at(81.6,82.3)*(1-at(82.3,82.4)); t=at(82.5,83.3); sh=.30; lidat((sh*1.0,0,TK/2+.02-.10*t),(0,-.75*t*0+.62*t,.3)); f=mx(1.55,.18,at(81.9,82.5))-.18*t+.5*at(83.4,84.1); X=sh+.45
    m='denim'; tube([(X+.28,.1,f+2.4),(X+.14,.05,f+1.1),(X+.02,0,f+.16)],[.24,.2,.17],m); sph((X-.06,-.10,f+.06),(.2,.34,.13),'brown'); box((X-.06,-.10,f-.05),(.34,.62,.05),'dark',.02)
    cam((-.9,-4.6,2.6),(-.6,-4.1,2.2),at(78.2,84.5),(.15,0,.45)); ringmark((sh-.0,0,.16),.78,'red',(0,0,0)) if 0<sec(78.5) and sec(80.8)<0 else None; lab('НЕ НАСТУПАТЬ',RE,(.1,0,1.35)) if 0<sec(79.6) and sec(81.9)<0 else None
def cone(x,y): box((x,y,.03),(.5,.5,.06),'dark',.02); cyl((x,y,.42),.19,.75,'orange',r2=.04,bev=0); [cyl((x,y,z),r,.11,'white',r2=r-.021,bev=0) for z,r in((.38,.152),(.58,.112))]
def b10b(): # обойти и сообщить
    hole(x=-.3,y=-1.0); town(); lidat((.05,-1.0,.07),(0,.06,.3)); [cone(x,y) for x,y in((-1.2,-1.2),(.95,-1.3))]; u=at(86.0,86.5); worker((.15,.25,0),(mx((-.5,-.6,1.2),(-.75,-.65,1.05),.5+.5*math.sin(nw()*2.5)),mx((.5,-.5,1.1),(.40,-.30,1.88),u)),(-.5*(1-u),-.3*(1-u)),'calm',blink=bl(),head_tilt=.06*u)
    if u>.5: box((.44,-.42,2.02),(.09,.16,.36),mat('dark',.3,0),.03,(.15,-.1,.3))
    cam((.3,-6.6,2.5),(.1,-5.8,2.2),at(84.5,88.8),(0,0,1.0)); lab('СООБЩИТЕ',YE,(.15,0,2.75)) if sec(86.4)>0 else None
def b11(): # катится и ложится на место
    hole(); town(); t=sec(89.6); x=mx(-2.6,-.05,lin(88.3,1.0)); 
    if t<-.25: lidat((x,0,R1),(math.pi/2,0,0)).rotation_euler=(math.pi/2,x/R1,0)
    elif t<0: q=(t+.25)/.25; lidat((0,0,mx(STK,-TK/2,q)),(math.pi/2*(1-q),0,0))
    else: w=settle(t); lidat((0,0,-TK/2+.3*w),(w*math.cos(t*22),w*math.sin(t*22),0))
    cam((.9,-4.8,2.9),(.4,-4.0,2.7),at(88.4,90.2),(0,0,.25))
def b11b(): # под закрытой крышкой спокойно работают
    k=at(90.2,93.2); cut('o',deep=3.4,w=3); 
    box((0,5,0),(40,.2,40),'wall',0); lidat((0,0,-TK/2)); wv=at(92.4,93.0)*.1*math.sin(nw()*7)
    grp(lambda: worker((0,0,0),((-.38,-.45,1.1),(.42+wv,-.4,1.95 if sec(92.4)>0 else 1.15)),(.1,.6 if sec(91.6)<0 else 0),'smile',blink=bl()),(0,-.1,-3.2),s=1.0); cam((.8,-4.9,1.5),(.3,-7.6,-.4),k,mx((0,0,-.1),(0,0,-1.5),k))
main([(0,b1),(3.62,b1b),(7.34,b2),(14.22,b3),(21.16,b3b),(23.98,b4),(31.98,b4b),(35.06,b5),(40.78,b5b),(43.7,b6),(49.58,b6b),(52.74,b7),(56.74,b7b),(59.78,b8),(62.72,b8b),(67.6,b9),(74.76,b9b),(78.22,b10),(84.56,b10b),(88.3,b11),(90.2,b11b)])
