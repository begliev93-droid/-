# Анимация ролика 5 (канавка под подоконником)
import sys,os; sys.path.append(os.path.dirname(os.path.abspath(__file__))+'/..')
from base import *
EX=-1.0; TH=-.26; GA,GB,GT=-.82,-.66,-.13; r0=.07
stone=lambda: mat((.62,.60,.55),.7,.15,16)
def prof(groove=True): return [(.5,.17),(EX,0),(EX,TH)]+([(GA,TH),(GA,GT),(GB,GT),(GB,TH)] if groove else [])+[(.5,TH)]
def path(kind,r=r0):
    """путь капли: kind G — до канавки, W — до стены и вниз"""
    P=[(.3,.15+r),(EX+.02,.01+r)]+[(EX-r*math.sin(a),.0+r*math.cos(a)) for a in(.5,1.0,1.57)]+[(EX-r,TH)]+[(EX-r*math.cos(a),TH-r*math.sin(a)) for a in(.5,1.0,1.57)]
    return P+([(GA-.02,TH-r)] if kind=='G' else [(-.12,TH-r),(-r,TH-r-.06),(-r,-3.2)])
def along(P,s):
    """точка на пути на расстоянии s"""
    for a,b in zip(P,P[1:]):
        d=math.dist(a,b)
        if s<=d: return mx(a,b,s/d)
        s-=d
    return P[-1]
plen=lambda P: sum(math.dist(a,b) for a,b in zip(P,P[1:]))
PG,PW=path('G'),path('W'); S_EDGE=plen(PG[:5]); S_BOT=plen(PG[:9]); S_G=plen(PG); S_WALL=plen(PW[:-1]); S_END=plen(PW)
def dr(x,p,s=r0,st=(1,1)): sph((x+p[0],-.62,p[1]),(s*st[0],s*.9,s*st[1]),W_(),seg=20)
def film_(x,P,s0,s1,r=.028):
    n=max(2,int((s1-s0)/.07)); 
    if s1-s0>.05: tube([(x+a,-.61,b) for a,b in(along(P,mx(s0,s1,i/n)) for i in range(n+1))],r,W_())
def dropshape(x,X,Z,s): # висячая капля
    sph((x+X,-.62,Z),s,W_(),seg=20); cyl((x+X,-.62,Z+s*1.05),s*.85,s*1.3,W_(),r2=s*.25,bev=0)
def sect(x=0,groove=True,lo=-3.6,hi=4.6,wet=0,frost=0,right=1.05,fill=0,hole=0,tin=False,bg=True):
    """окно в разрезе: стена справа, улица слева"""
    R=random.Random(5); br=mat('brick',.85,.3,6); pl=mat('plast',.85,.25,14); top=3.2
    for a,b in((lo,TH),(top,hi)):
        box((x+(right+.14)/2,0,(a+b)/2),(right-.14,1.2,b-a),br,.01); n=int((b-a)/.3)
        for i in range(n): box((x+(right+.14)/2,-.605,a+.15+i*.3),(right-.14,.02,.03),mat('cream',.9,.1),0); [box((x+q,-.605,a+.3+i*.3),(.03,.02,.28),mat('cream',.9,.1),0) for q in((.42,.95) if i%2 else (.68,)) if q<right]
    if hole<=0: box((x+.07,0,(lo+TH)/2),(.14,1.2,TH-lo),pl,.01)
    else: [box((x+.07,0,(a+b)/2),(.14,1.2,b-a),pl,.02) for a,b in((lo,-1.75),(-.55,TH))]
    box((x+.07,0,(top+hi)/2),(.14,1.2,hi-top),pl,.01); m=mat('white',.35,.03); box((x+.42,0,.3),(.2,1.15,.3),m,.02); box((x+.42,0,top-.14),(.2,1.15,.28),m,.02); box((x+.42,0,1.75),(.05,1.1,2.7),mat('glass',.05,0,alpha=.45,emit=.15),0); box((x+.75,0,.1),(.6,1.1,.1),'wood',.02)
    if tin: ext([(.4,.2),(.4,.14),(-1.0,-.02),(-1.06,-.22),(-1.14,-.2),(-1.06,.05)],-.6,.6,mat('metal',.2,.01),.005); box((x+.2,0,-.05),(.5,1.18,.34),mat('conc',.85,.25,22),.01)
    else: ext([(x+a,b) for a,b in prof(groove)],-.6,.6,stone(),.012)
    if fill>0: box((x+(GA+GB)/2,0,GT-.005-(GT-TH)*fill/2),(GB-GA+.005,1.19,(GT-TH)*fill),mat((.85,.78,.6),.8,.1),0)
    if wet>0: # мокрое пятно: темнеет срез и лицо стены
        h=1.9*wet; w=.5*wet; ext([(x-.006,TH-.01),(x-.006,TH-h)]+[(x+w*math.sin(math.pi*i/8)**.7*(1-.35*i/8)+.01,TH-h+h*i/8) for i in range(1,8)]+[(x+w*.5,TH-.01)],-.618,.601,mat((.07,.10,.14),.25,.1,8,alpha=.72),0)
    if frost>0:
        for i in range(44): a,b=x+.02+.42*R.random(),TH-.15-1.7*R.random(); s=.035*(.6+frost*1.1)*R.uniform(.7,1.3); sph((a,-.63,b),s,mat(mx((.01,.2,.9),(.8,.92,1),min(1,frost*1.4)),.2,0,emit=.5),seg=12)
def street(c=(.30,.40,.46)): box((0,7,0),(60,.2,50),mat(c,.9,0,emit=.35),0); [sph((-5+i*1.7+.25*nw()%1,6,2.6+.8*(i%3)),(1.3,.4,.5),mat('cloud',.9,0,emit=.15),seg=18) for i in range(7)]
def one(cam,tgt,lens=46,rn=1,key=900,c=(.30,.40,.46),**a):
    sect(0,right=4,**a); street(c); rain(3,44,-3.2,-.05,-3.5,4,-.9,rn) if rn else None; setup(cam,tgt,lens,key=key,ld=(-5,-6,4),bg=(.12,.2,.24))
def loop(x,kind,T=3.0,off=0,g=True):
    """капли бегут по кругу в сравнении"""
    for j in range(3):
        u=((nw()+off)/T+j/3)%1
        if kind=='G':
            s=u*1.5*S_G
            if s<S_G: dr(x,along(PG,s),.06)
            else: q=(u-1/1.5)*T; dropshape(x,GA-.02,TH-.09-3.2*max(0,q-.25)**2*1.6,.07) if TH-3.2*max(0,q-.25)**2>-3.5 else None
        else: dr(x,along(PW,u*S_END),.06)
def duo(k=0,wet=0,hl=False,rn=1):
    for x,g in((-.95,True),(1.2,False)): sect(x,g,lo=-3.2,hi=4.2,wet=0 if g else wet,right=.95); rain(int(3+x),20,x-1.2,x-.05,-3.1,4.1,-.75,rn)
    street(); setup(mx((-.2,-12.4,-.2),(-.1,-11.4,-.3),k),(.02,0,.45),51,key=1000,ld=(-5,-6,4),bg=(.12,.2,.24)); lab('С КАНАВКОЙ',CY,(-1.0,-.6,4.45)); lab('БЕЗ НЕЁ',YE,(1.15,-.6,4.45))
    if hl: s=.24+.03*math.sin(nw()*6); tor((-.95+(GA+GB)/2,-.7,TH+.05),s,.035,mat('yellow',.4,0,emit=.9),(math.pi/2,0,0)); tor((1.2+(GA+GB)/2,-.7,TH+.05),s,.035,mat('red',.4,0,emit=.9),(math.pi/2,0,0)) if sec(22.9)>0 else None
# ---- дом снаружи ----
SZ=1.45; K=.42
def sillx(x,w,groove):
    P=[(a*K,SZ+b*K) for a,b in prof(groove)]; n=len(P); ob=mesh([(x-w/2,a,b) for a,b in P]+[(x+w/2,a,b) for a,b in P],[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],stone()); import bmesh; b=bmesh.new(); b.from_mesh(ob.data); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(ob.data); b.free()
    if groove: box((x,(GA+GB)/2*K,SZ+GT*K-.002),(w,(GB-GA)*K*.95,.006),'dark',0)
def house(x=0,w=2.1,groove=True,stain=0,peel=0,h=3.5,roof=True,wall=(.80,.68,.47)):
    """стена с окном, наружная грань y=0"""
    pl=mat(wall,.85,.22,12); wz0,wz1=SZ+.07,SZ+1.5; ww=.62
    for a,b,c,d in((x-w/2,x-ww,0,h),(x+ww,x+w/2,0,h),(x-ww,x+ww,0,SZ-.05),(x-ww,x+ww,wz1,h)): box(((a+b)/2,.25,(c+d)/2),(b-a,.5,d-c),pl,0)
    m=mat('white',.35,.03); box((x,.24,(wz0+wz1)/2),(2*ww,.03,wz1-wz0),mat((.25,.45,.5),.05,0),0); [box((x+s*(ww-.05),.18,(wz0+wz1)/2),(.1,.1,wz1-wz0),m,.015) for s in(-1,0,1) if s]; box((x,.18,(wz0+wz1)/2),(.07,.1,wz1-wz0),m,.01); [box((x,.175,z),(2*ww,.13,.1),m,.015) for z in(wz0+.05,wz1-.05)]
    sillx(x,1.45,groove); box((x,-.03,.15),(w,.12,.3),mat('conc',.85,.25,22),.02)
    if roof: [box((x,-.15-.0+.24*i,h+.06+.2*i),(w+.1,.3,.12),'orange',.03) for i in range(5)]; tube([(x-w/2,-.38,h),(x+w/2,-.38,h)],.07,'grey')
    R=random.Random(9); dk=mat((.10,.12,.11),.5,.2,9,alpha=.8)
    if stain>0:
        ext([(x-.62,SZ-.06),(x+.62,SZ-.06)]+[(x+.62-1.24*i/24,SZ-.1-stain*(.55+.16*math.sin(i*1.3)+.1*math.sin(i*2.9+1))*min(1,i/3,(24-i)/3)) for i in range(25)],-.012,.01,dk,0)
    if peel>0:
        for i in range(7): a=x+R.uniform(-.5,.5); z=SZ-.35-.6*R.random(); s=min(1,max(0,peel*7-i)); (box((a,-.008,z),(.26*s,.03,.17*s),mat('brick',.9,.3,8),.01,(0,R.uniform(-.3,.3),0)) if s>.05 else None)
def yard(c=(.30,.40,.46)): box((0,7,2),(60,.2,50),mat(c,.9,0,emit=.35),0); box((0,-1,-.1),(20,8,.2),mat('grass',.9,.4,10),0)
def hduo(k=0,stain=0,peel=0,rn=1,sn=0,lb=True,z=0):
    for x,g in((-1.1,True),(1.1,False)): house(x,2.1,g,0 if g else stain,0 if g else peel); rain(int(x*3+5),34,x-1,x+1,0,4.2,-.9,rn) if rn else None
    yard(mx((.30,.40,.46),(.55,.65,.75),sn)); snow(4,60,-2.3,2.3,0,5,-1.2,sn) if sn else None; setup(mx((0,-11.6,2.6),(0,-10.6,2.3),k),(0,0,2.25),51,key=1000,bg=(.14,.2,.24))
    if lb: lab('С КАНАВКОЙ',CY,(-1.1,-.3,4.65)); lab('БЕЗ НЕЁ',YE,(1.1,-.3,4.65))
# ---- планы ----
def a1(): # заглядываем под подоконник
    k=at(.3,3.4); q=at(3.4,8.3); house(0,9,True,roof=False,h=6); yard((.25,.5,.72)); setup(mx(mx((.9,-5.6,2.3),(.5,-2.0,.55),k),(-.25,-1.75,.5),q),mx((0,0,1.75),(.05,-.25,1.42),k),42,key=900,bg=(.25,.3,.33)); lab('КАНАВКА',YE,(.05,-.45,1.22)) if sec(4.2)>0 else None
def a2():
    q=at(11.7,12.2); s=.3*math.sin(nw()*2.2)*(1-q); house(0,9,True,roof=False,h=6); yard((.25,.5,.72)); worker((1.05,-.95,-.02),(mx((-.72+s*.6,.40,1.14),(-.72,-.35,1.42),q),mx((.45,-.5,.85),(.75,-.35,1.42),q)),(-.9,-.2) if q<.5 else (0,.15),'calm' if q<.5 else 'wow',blink=bl(),head_tilt=.14*q*math.sin(nw()*2)); setup(mx((-.6,-5.9,1.3),(-.2,-5.3,1.35),at(8.5,15.2)),(.5,-.2,1.5),42,bg=(.25,.3,.33))
def a3(): hduo(at(15.3,21.1),rn=at(19.6,20.4))
def a3b(): duo(at(21.1,24.6),hl=True)
def a4(): # вода бежит по подоконнику
    k=at(24.6,29.5); one(mx((-1.6,-5.2,1.6),(-2.0,-4.6,1.0),k),mx((-.3,0,.4),(-.7,0,.05),k)); u=lin(24.7,2.2)
    for j in range(5): s=((nw()*.55+j/5)%1)*S_EDGE; dr(0,along(PG,s),.06) if s<u*S_EDGE*1.3 and sec(29)<0 else None
    film_(0,PG,0,u*S_EDGE*.97); dr(0,along(PG,S_EDGE*.98),.05+.045*at(27.3,29.3)) if u>=1 else None
    if sec(28.2)>0: d=.08*math.sin(nw()*5); arrow((-1.25,-.7,-.35+d),(-1.25,-.7,-1.15+d),.045,mat('yellow',.4,0,emit=.7)); lab('ВНИЗ?',YE,(-1.25,-.7,-1.45))
def a5(): # огибает край и ползёт к стене
    s=mx(S_EDGE*.98,S_BOT,at(33.4,34.9)) if sec(34.9)<0 else mx(S_BOT,S_WALL-.25,at(34.9,38.0)); k=at(30.5,33.2); c=at(34.8,38.4); one(mx(mx((-2.6,-4.6,.3),(-2.5,-3.8,-.5),k),(-1.9,-4.0,-1.0),c),mx(mx((-.8,0,0),(-.85,0,-.12),k),(-.5,0,-.3),c),rn=.6,groove=False); film_(0,PW,0,s); dr(0,along(PW,s),.085+.008*math.sin(nw()*9),(1.1,.9))
def a5b(): # дошла до стены
    s=mx(S_WALL-.25,S_WALL+1.6,at(37.8,39.3)); one(mx((-2.2,-4.6,-.6),(-2.5,-5.2,-.9),at(37.6,39.3)),(-.25,0,-.75),rn=.6,groove=False,wet=.35*at(38.4,39.3)); film_(0,PW,0,s); dr(0,along(PW,s),.085)
def a6(): # чайник
    back('wall',4); box((0,0,.5),(7,3,.14),'wood',.04); box((0,0,-.5),(6.6,2.6,1.9),mat((.3,.14,.05),.6,.1),.02); th=mx(.0,.5,at(40.2,41.0))-.06*math.sin(nw()*1.5); O=(.55,1.85); q=lambda a,b:(O[0]+a*math.cos(th)-(-b)*-math.sin(th)*-1,0,O[1]+b*math.cos(th)-a*-math.sin(th)*-1)
    R=lambda a,b:(O[0]+a*math.cos(th)-b*math.sin(th),0,O[1]+a*math.sin(th)+b*math.cos(th)); w=mat('white',.2,.02); sph(R(0,0),(.55,.5,.47),w,(0,-th,0)); cyl(R(0,.44),.27,.08,'orange',(0,-th,0)); sph(R(0,.54),.08,'orange'); tube([R(-.4,-.18),R(-.72,-.02),R(-.9,.28),R(-1.02,.36)],[.15,.11,.075,.07],w); tube([R(.45,.25),R(.85,.28),R(.88,-.12),R(.48,-.25)],.065,'orange')
    cx=-.95; cyl((cx,0,.77),.24,.4,mat('film',.3,.02),r2=.33,bev=.03); tor((cx,0,.97),.32,.03,mat('film',.3,.02)); cyl((cx,0,.9),.27,.02,mat((.45,.14,.02),.1,0),bev=0); t=mat((.55,.2,.03),.1,0,emit=.25); f=at(41.0,41.5)
    if f>0:
        a=R(-1.06,.36); [sph((mx(a[0],cx+.1,(u:=((i/5+nw()*1.5)%1))),-.03,mx(a[2],.95,u*u)),.035,t,seg=10) for i in range(5)]
        g=at(41.8,43.0); P=[R(-1.05,.27),R(-.93,.14),R(-.78,-.12),R(-.55,-.33),R(-.3,-.5)]; n=1+int(3.99*g); tube([(p[0],-.14,p[2]) for p in P[:n+1]],.04,t) if g>.02 else None; e=P[-1]
        if g>.9:
            for i in range(6): u=(i/6+nw()*1.2)%1; sph((e[0],-.2,mx(e[2],.6,u*u)),(.04,.04,.055),t,seg=12)
            z=at(42.9,44.1); sph((e[0],-.3,.575),(.75*z,.5*z,.02),t,seg=32)
    worker((1.65,.5,.0),((-.3,-.5,1.87+.45*math.sin(th)),(.35,-.5,1.0)),(-.8,-.2),'wow' if sec(42.6)>0 else 'smile',blink=bl(),legs=False); setup(mx((.2,-7.4,2.4),(.25,-6.9,2.1),at(39.3,44)),(.38,0,1.5),42)
def a7(): # доползла до канавки, остановилась
    s=mx(S_EDGE,S_G,at(44.9,46.8)); w=.02*math.sin(nw()*8)*(sec(46.8)>0); one(mx((-2.7,-4.3,-.4),(-2.2,-3.3,-.8),at(44.4,48)),mx((-.8,0,-.1),(-.78,0,-.2),at(44.4,48)),rn=.6); film_(0,PG,0,s); p=along(PG,s); dr(0,(p[0]+w,p[1]),.085); lab('СТОП',YE,(-.8,-.6,-.62)) if sec(46.9)>0 else None
def a7b(): # чтобы идти дальше — надо вверх
    u=abs(math.sin(sec(48.9)*1.9)) if sec(48.9)>0 else 0; one(mx((-1.9,-3.0,-.8),(-1.7,-2.7,-.75),at(48.2,51.4)),(-.74,0,-.2),rn=0); film_(0,PG,0,S_G); dr(0,(GA-.02+.03*u,TH-r0+.07*u),.085,(1-.1*u,1+.25*u))
    if sec(49.6)>0: m=mat('yellow',.4,0,emit=.8); arrow((-.74,-.72,TH-.16),(-.74,-.72,TH+.10+.02*math.sin(nw()*6)),.016,m); lab('НАДО ВВЕРХ',YE,(-.74,-.7,.14))
def a7c(): # повисла, потяжелела, упала
    g=at(51.5,53.6); t=sec(53.75); f=max(0,t); z=TH-.1-.05*g-4.9*f*f; one(mx((-2.3,-3.6,-.9),(-2.6,-4.9,-1.0),at(51.4,55)),mx((-.8,0,-.35),(-.75,0,-.75),at(51.4,55)),rn=.4); film_(0,PG,0,S_G); dropshape(0,GA-.02+.01*math.sin(nw()*7)*(t<0),z,mx(.085,.15,g)) if z>-4 else None
    if f>.45: g2=at(54.35,55.0); dr(0,(GA-.02,TH-.06),.03+.05*g2); arrow((-.35,-.75,-.75),(-.35,-.75,-1.3),.035,mat('green',.4,0,emit=.6)) if 0 else None; lab('СТЕНА СУХАЯ',GR,(.35,-.6,-1.15))
def a8():
    q=lin(55.2,4.8); hduo(at(55.1,60.3),stain=q,rn=.5+.5*(math.sin(nw()*2.2)>-.2)); lab(f'ГОД {1+min(3,int(q*3.99))}',WH,(0,-.3,5.2))
def a8b(): # мороз рвёт штукатурку
    f=at(61.4,63.0); b=sec(63.3); one(mx((-2.6,-5.0,-.7),(-2.2,-4.3,-.9),at(60.3,65)),(.0,0,-1.05),rn=0,groove=False,wet=.95,frost=max(.01,f),hole=1 if b>0 else 0,c=(.55,.65,.75)); snow(2,34,-3,0,-3.5,2.5,-1.0,1); R=random.Random(4); pl=mat('plast',.85,.25,14)
    lab('ВОДА' if f<.5 else 'ЛЁД',CY,(.3,-.6,.55))
    if b<=0 and f>.4:
        P=[(.14,-.56),(.05,-.75),(.12,-1.0),(.03,-1.3),(.12,-1.55),(.0,-1.75)]
        for i,(p,q) in enumerate(zip(P,P[1:])):
            if f*1.6-.6>i*.17: p_,q_=V((p[0],-.64,p[1])),V((q[0],-.64,q[1])); d=q_-p_; cyl((p_+q_)/2,.014,d.length,mat('dark',1,0),d.to_track_quat('Z','Y').to_euler(),0)
    if b>0:
        for i in range(12):
            z0=-.65-.1*i; vx,vz=-R.uniform(.3,1.0),R.uniform(-.2,.4); t=max(0,b-.05*(i%4)); Z=z0+vz*t-3.2*t*t; box((.07+vx*t,-.45+.3*(i%4),Z),(.14,.3,.16+.06*R.random()),pl,.015,(t*3*R.uniform(-1,1),t*3,0)) if Z>-4 else None
def a8c(): one(mx((-2.6,-5.4,-.5),(-2.4,-4.9,-.6),at(65,67)),(-.1,0,-.7),rn=.0,c=(.55,.65,.75)); snow(2,34,-3,0,-3.5,2.5,-1.0,1); lab('СУХО',GR,(.35,-.6,-1.5))
def brush(x,z):
    y=-.75; box((x,y,z),(.2,.24,.14),mat('sand',.9,.3,30),.02); box((x,y,z-.14),(.21,.25,.14),'metal',.01); tube([(x,y,z-.2),(x-.05,y,z-.5),(x-.12,y,z-.75)],[.07,.05,.06],'red'); c='cream'; sph((x-.1,y-.02,z-.72),(.17,.16,.15),c); [tube([(x-.24,y-.08,z-.62-.07*i),(x-.1,y-.2,z-.62-.07*i),(x+.03,y-.1,z-.62-.07*i)],.045,c) for i in range(4)]; tube([(x-.14,y,z-.85),(x-.35,y,z-1.3),(x-.6,y,z-1.9)],[.15,.18,.2],'yellow'); tor((x-.16,y,z-.88),.15,.05,c,(0,-.4,0))
def a9(): # замазали
    f=at(68.8,71.0); one(mx((-2.5,-4.2,-.5),(-2.1,-3.5,-.7),at(67,71.6)),(-.72,0,-.35),rn=0,c=(.25,.5,.72),fill=f); w=.13*math.sin(nw()*6); brush(-.74+w,mx(-1.1,TH-.07,at(68.0,68.7))) if sec(68.0)>0 else None; lab('ЗАМАЗАЛИ',RE,(-.74,-.6,.35)) if sec(69.2)>0 else None
def a9b(): s=mx(S_G-.35,S_WALL+.9,at(71.7,73.7)); one(mx((-2.5,-4.3,-.8),(-2.1,-4.5,-.9),at(71.7,74)),(-.45,0,-.45),rn=.6,fill=1,wet=.3*at(73.3,74)); film_(0,PW,0,s); dr(0,along(PW,s),.085); lab('СНОВА К СТЕНЕ',RE,(-.5,-.6,.45)) if sec(72.5)>0 else None
def bottle(c,a):
    """бутылка, наклон a; горлышко в точке c"""
    x,y,z=c; d=V((-math.sin(a),0,math.cos(a))); g=mat('film',.1,0,alpha=.55,emit=.2); p=V(c); q=(d).to_track_quat('Z','Y').to_euler(); cyl(p-d*.06,.055,.14,g,q,.01); cyl(p-d*.2,.15,.14,g,q,.01,.06); cyl(p-d*.5,.15,.46,g,q,.02); cyl(p-d*.52,.12,.34,W_(),q,0)
def a10(): # плещет воду на подоконник
    u=at(76.1,76.8); house(0,9,True,roof=False,h=6); yard((.25,.5,.72)); c=mx((.55,-.62,1.55),(.25,-.48,1.98),u); worker((1.25,-.85,-.02),((c[0]-1.25+.33,c[1]+.85-.0,c[2]-.12),(.45,-.5,.85)),(-.9,-.1),'smile',blink=bl(),head_tilt=.06); bottle(c,1.9*u)
    if u>.9:
        w=W_(); a=V(c); tube([a,a+V((-.07,.06,-.12)),V((c[0]-.1,-.32,SZ+.02))],[.045,.04,.05],w); s=at(76.9,77.6); sph((c[0]-.1-.1*s,-.24,SZ-.02),(.42*s+.05,.17,.03),w,seg=24)
        for i in range(8): x=-.35+.11*i; q=((i*.37+nw()*1.5)%1); drop((x,-.46,SZ-.1-1.3*q*q),.03) if s>.6 else None
    setup(mx((-.5,-5.8,2.1),(-.2,-4.9,1.8),at(74.2,79)),(.62,-.2,1.6),42,bg=(.25,.3,.33))
def a10b(): one(mx((-2.4,-5.2,-.3),(-2.2,-4.7,-.4),at(79,81.3)),(-.45,0,-.45),rn=0,c=(.25,.5,.72)); loop(0,'G',1.9); film_(0,PG,0,S_G,.022); lab('ХОРОШО',GR,(-.45,-.6,.55)) if sec(80.2)>0 else None
def a10c(): one(mx((-2.4,-5.2,-.5),(-2.0,-4.5,-.9),at(81.3,84.4)),(-.45,0,-.5),rn=0,c=(.25,.5,.72),groove=False,wet=.25); loop(0,'W',3); film_(0,PW,0,S_WALL+.3,.022); lab('ИЩИТЕ СНИЗУ',RE,(-.45,-.6,.55)) if sec(82.5)>0 else None
def a10d(): # жестяной отлив
    one(mx((-2.6,-5.0,.2),(-2.3,-3.3,-.35),at(84.4,88)),mx((-.4,0,-.1),(-.85,0,-.15),at(84.4,88)),rn=0,c=(.25,.5,.72),tin=True); P=[(.3,.25),(-1.04,.1),(-1.14,.02),(-1.19,-.2)]; L=plen(P)
    for j in range(3): u=(nw()/1.8+j/3)%1; s=u*1.5*L; dr(0,along(P,s),.055) if s<L else dropshape(0,-1.16,-.3-9*(u-.667)**2*4,.06)
    film_(0,P,0,L*.8,.016); m=mat('yellow',.4,0,emit=.9); (tor((-1.08,-.7,-.12),.24+.015*math.sin(nw()*6),.018,m,(math.pi/2,0,0)),lab('КРАЙ ЗАГНУТ',YE,(-1.0,-.6,.5))) if sec(86.3)>0 else None
def a11(): hduo(at(88,89.3),stain=1,peel=1,rn=1)
def a11b(): one(mx((-2.0,-3.4,-.8),(-2.3,-4.2,-.8),at(89.3,91.3)),(-.7,0,-.3),rn=.7); loop(0,'G',2.1,.4); film_(0,PG,0,S_G,.022)
def a11c():
    house(0,9,True,roof=False,h=6); yard(); rain(3,60,-2.5,2.5,0,4.5,-1.4); x=.85; worker((x,-1.1,-.02),((-.5,-.4,1.1),(.3,-.55,1.55)),(-.6,.1) if sec(93)<0 else (0,.05),'smile',blink=bl(),head_tilt=.05*math.sin(nw()*1.3)); tube([(x+.34,-1.72,1.35),(x+.3,-1.6,2.95)],.03,'metal'); cyl((x+.15,-1.3,3.1),1.15,.45,mat('red',.5,.03),r2=.05,bev=.02); sph((x+.15,-1.3,3.36),.06,'cream')
    for i in range(7): q=((i*.37+nw()*1.1)%1); drop((-.55+.18*i,-.37,SZ-.14-1.3*q*q),.028)
    setup(mx((-.5,-5.6,1.6),(-.1,-7.2,2.1),at(91.3,94)),mx((0,-.2,1.5),(.5,-.3,1.8),at(91.3,94)),42,bg=(.2,.25,.3))
main([(0,a1),(8.56,a2),(15.3,a3),(21.18,a3b),(24.62,a4),(30.48,a5),(37.8,a5b),(39.26,a6),(44.36,a7),(48.2,a7b),(51.38,a7c),(55.08,a8),(60.34,a8b),(65.06,a8c),(66.96,a9),(71.7,a9b),(74.18,a10),(78.98,a10b),(81.26,a10c),(84.46,a10d),(87.96,a11),(89.28,a11b),(91.3,a11c)])
