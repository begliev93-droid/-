"""Ролик 02 «Как конь решал примеры».  python film.py still OUT [план…]  |  python film.py render OUT [план…]"""
import sys,os,json,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from horse import *
J=json.load(open(D+'/timing.json'));T={l['id']:l['start'] for l in J['lines']};TOTAL=J['total'];FPS=24;FONT=D+'/../engine/fonts/RubikBlack.ttf'
S=[('s01',0),('s02',3.12),('s03',5.86),('s04',T['04']-.06),('s05',T['05']-.06),('s06',T['06']-.06),('s07',T['07']-.06),('s08',T['08']-.06),('s09',T['09']-.06),('s10',T['10']-.05),('s10b',26.95),('s11',T['11']-.05),
('s12',T['12']-.06),('s13',T['13']-.05),('s14',T['14']-.05),('s15',T['15']-.05),('s16',T['16']-.05),('s17',T['17']-.05),('s17b',49.78),('s18',T['18']-.06),('s19',T['19']-.06),('s20',T['20']-.05),('s21',T['21']-.07)]
S=[(n,b,S[i+1][1] if i+1<len(S) else TOTAL) for i,(n,b) in enumerate(S)]
HITS=[3.40+.345*i for i in range(7)]      # семь ударов копытом (абс. время)
CR='#EDE3CC';W1='#2F5F66';W2='#4A868B';OR='#FF4A1C'
G={};PEO={}
def grp(name,f):
    a=set(bpy.data.objects);r=f();G[name]=[o for o in bpy.data.objects if o not in a];return r
def vis(*on):
    for k,L in G.items():
        h=not(k in on)
        for o in L:o.hide_render=h
    for k,P in PEO.items():P.on=k in on
def hat(par,col,r=1.,kind='bowler'):
    e=empty(par);m=mat(col,.75,bump=('noise',30,.2));k=r
    if kind=='bowler':ball((.128*k,.142*k,.115*k),m,36,shape=lambda p:(p.x,p.y,max(p.z,-.1)),par=e,loc=(0,0,.01));loft([(.0,.20*k,.225*k),(.010,.205*k,.232*k),(.016,.20*k,.226*k),(.016,.125*k,.14*k)],m,par=e)
    else:loft([(.0,.25*k,.27*k),(.010,.255*k,.277*k),(.018,.25*k,.27*k),(.018,.13*k,.145*k)],m,par=e);loft([(.0,.131*k,.147*k),(.05,.128*k,.144*k),(.10,.115*k,.133*k),(.125,.08*k,.10*k)],m,par=e)
    loft([(.018,.1345*k,.1505*k),(.042,.133*k,.149*k)],mat('#2A2220',.6),par=e,cap=False);return e
def suit(P,tie='#2A2220'):
    c=mat('#EFE7D6',.8);ball((.062,.012,.10),c,24,shape=lambda p:(p.x*(.55+.45*clamp(p.z+.5)),p.y,p.z),par=P.tor,loc=(0,-.122,.390),rot=(-.20,0,0))
    for sd in(-1,1):box((.038,.014,.026),mat(tie,.6),par=P.tor,loc=(sd*.020,-.112,.462),rot=(0,sd*.25,0),bev=.006);capsule((sd*.028,-.090,.478),(sd*.05,-.055,.500),.012,c,par=P.tor)
    for z in(.20,.11,.02):ball((.012,.007,.012),mat('#1E1A18',.4),10,par=P.tor,loc=(0,-.131*P.w-.001,z))
def stache(P,col):
    m=mat(col,.9,bump=('noise',60,1.))
    for sd in(-1,1):capsule((sd*.004,P.fy(.004,-.060)-.007,-.056),(sd*.046,P.fy(.046,-.066)-.004,-.068),.0115,m,.004,par=P.head)
def board(w,h,frame='#7A5238'):
    e=empty();box((w,.03,h),mat('#1F3B36',.85,bump=('noise',5,.2),var=.12),par=e,bev=.004);f=mat(frame,.6,bump=('noise',16,.3))
    for x in(-w/2,w/2):box((.05,.05,h+.05),f,par=e,loc=(x,0,0))
    for z in(-h/2,h/2):box((w+.05,.05,.05),f,par=e,loc=(0,0,z))
    for x in(-w*.36,w*.36):box((.045,.045,1.9),f,par=e,loc=(x,.05,-.75),rot=(-.08,0,0))
    return e
def chalk(s,size,par,loc=(0,-.018,0)):return text(s,size,mat('#F5EEDC',.95),FONT,par=par,loc=loc,rot=(pi/2,0,0))
def tap(t,hits,up=.24,amp=1.):
    """поднятая нога перед каждым ударом → высота 0..1"""
    h=0
    for q in hits:
        if q-up<=t<=q:f=(t-q+up)/up;h=max(h,ease(f/.62) if f<.62 else 1-((f-.62)/.38)**2)
    return h*amp
leg=lambda h:{'fr':(-.62*h,1.15*h,.55*h)}
def PP(P,root,yaw=0,L=None,R=None,elbow=(None,None),**k):
    """поза: руки в системе персонажа (перед ним = −Y)"""
    if not P.on:return
    m=M.Translation(root)@M.Rotation(yaw,4,'Z');r=m.to_3x3();f=lambda h:None if h is None else (m@V(h[0]),r@V(h[1]),r@V(h[2]),h[3])
    P.pose(root,yaw=yaw,L=f(L),R=f(R),elbow=tuple(None if e is None else r@V(e) for e in elbow),**k)
def walkfeet(root,yaw,ph,st=.22):
    m=M.Translation(root)@M.Rotation(yaw,4,'Z');F=[]
    for i,sd in enumerate((-1,1)):q=ph+(0 if i else pi);F.append(m@V((sd*.09,-st*math.sin(q),.05+.07*max(0,math.cos(q)))))
    return F
class Yard:
    def __init__(s):
        W=bpy.context.scene.world.node_tree.nodes['Background'];W.inputs[0].default_value=lin('#A8D0D6');W.inputs[1].default_value=.55
        R=random.Random(7);bm=bmesh.new();t=bmesh.new();bmesh.ops.create_uvsphere(t,u_segments=10,v_segments=7,radius=1);tv=[v.co.copy() for v in t.verts if v.co.z>-.35];ix={tuple(v):i for i,v in enumerate(tv)};tf=[[ix[tuple(v.co)] for v in f.verts] for f in t.faces if all(v.co.z>-.35 for v in f.verts)];t.free()
        for i in range(-22,46):
            for j in range(-44,24):
                x=i*.165+(.08 if j%2 else 0)-.9;y=j*.15-.3;
                if x<-3.35 or x>5.5 or y>3.7:continue
                a=.082*R.uniform(.92,1.05);b=.074*R.uniform(.92,1.05);z=R.uniform(-.008,.004);vs=[bm.verts.new((x+v.x*a,y+v.y*b,z-.030+v.z*.030)) for v in tv]
                for f in tf:bm.faces.new([vs[q] for q in f])
        frombm(bm,mat('#8E8674',.8,bump=('noise',3,.1),var=.18));box((14,14,.05),mat('#4C4A42',.95),loc=(0,-1,-.052))
        wl=mat(W2,.85,bump=('noise',6,.35),var=.07);lo=mat(W1,.85,bump=('noise',6,.35),var=.08);cr=mat(CR,.7);gl=mat('#173840',.15);wd=mat('#6A4A33',.7,bump=('noise',18,.3),var=.1)
        def wall(c,rz,w,wins,door=None,h=5.2):
            e=empty(None,c,(0,0,rz));box((w,.2,h),wl,par=e,loc=(0,.1,h/2),bev=0);box((w,.06,.95),lo,par=e,loc=(0,-.02,.475),bev=.01);box((w,.10,.07),cr,par=e,loc=(0,-.03,.97));box((w,.14,.10),cr,par=e,loc=(0,-.04,3.15))
            for x,z in wins:
                box((.80,.06,1.15),cr,par=e,loc=(x,-.01,z),bev=.01);box((.66,.07,1.0),gl,par=e,loc=(x,-.012,z),bev=0);box((.035,.08,1.0),cr,par=e,loc=(x,-.014,z));box((.66,.08,.035),cr,par=e,loc=(x,-.014,z+.14));box((.94,.16,.06),cr,par=e,loc=(x,-.06,z-.61))
            if door is not None:
                box((1.65,.10,2.45),cr,par=e,loc=(door,-.02,1.225),bev=.02)
                for i in range(7):box((.19,.10,2.25),wd,par=e,loc=(door-.60+i*.2,-.05,1.15),bev=.012)
                for z in(.35,1.15,2.0):box((1.4,.12,.11),wd,par=e,loc=(door,-.065,z))
            return e
        wall((0,4.0,0),0,10,[(-1.9,1.95),(2.0,1.95),(-1.9,4.15),(0,4.15),(2.0,4.15)],door=.0)
        wall((-3.5,-1.3,0),pi/2,12,[(-3.0,1.95),(-1.15,1.95),(.75,1.95),(2.9,1.95),(-3,4.15),(-1.15,4.15),(.75,4.15),(2.9,4.15)])
        wall((0,-7.2,0),pi,12,[(-2.1,1.95),(-.55,1.95),(1.3,1.95),(-2.1,4.15),(-.5,4.15),(1.3,4.15)])
        # фонарь, бочка, тюки
        k=mat('#22353A',.5,.4);cyl(.045,2.7,k,.03,loc=(-2.5,1.9,1.35));cyl(.11,.12,k,.06,loc=(-2.5,1.9,.06));cyl(.10,.26,mat('#F6E3AE',.3,emit=1.2),.13,loc=(-2.5,1.9,2.82));cyl(.17,.10,k,.03,loc=(-2.5,1.9,3.0))
        hy=mat('#C9AD6A',.95,bump=('wave',40,.9,'X'),var=.1);[box((.9,.5,.42),hy,loc=l,rot=(0,0,z),bev=.06) for l,z in(((1.75,3.25,.21),.05),((1.7,3.3,.63),-.1),((2.4,2.7,.21),.5),((-2.9,-4.6,.21),1.5))]
        light('SUN',(3,-5,7),(0,0,0),2.3,'#FFE2B8',.06);light('AREA',(3.5,-4.5,3.4),(0,-1,1.2),150,'#FFE9CB',2.5);light('AREA',(-2.8,1.5,3.5),(0,-1,1.5),90,'#A7DCEA',1.6)
        s.h=Horse();G['horse']=s.h.parts+[c for e in s.h.e.values() for c in e.children_recursive]
        def own():
            P=Person(skin='pale',hair='#E9E6DF',eye='#4A7A8C',cloth='#3B4A48',beard='#E9E6DF',style='under',gown='#40524F',knit=False,nose=1.3,jaw=.15,face=(1,1,1.03),brow=1.6,pants='#2B3336');suit(P);return P
        s.O=grp('O',own)
        def a():P=Person(skin='warm',hair='#4A3226',eye='#5A4630',cloth='#55606B',style='under',gown='#59646E',knit=False,nose=1.15,jaw=.35,width=1.1,brow=1.3,face=(1.05,1,1));suit(P,'#7C2F2A' if 0 else '#22353A');stache(P,'#4A3226');return P
        def b():P=Person(skin='light',hair='#8A7A66',eye='#4A6A8C',cloth='#6B6152',style='under',gown='#766B5A',knit=False,nose=.9,jaw=-.05,width=1.22,glasses=True,face=(1.1,1,.95),h=.95);suit(P);stache(P,'#8A7A66');return P
        def f():P=Person(skin='light',hair='#2A1B15',eye='#3F7F5B',cloth='#2C5A62',style='side',gown='#2E6069',knit=False,nose=1.05,jaw=.5,width=.94,glasses=True,h=1.04,face=(.95,1,1.05));suit(P,'#E0B24A');return P
        s.A=grp('A',a);s.Bm=grp('B',b);s.F=grp('F',f)
        PEO.update(O=s.O,A=s.A,B=s.Bm,F=s.F)
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face)
        pl=lambda e,z=.093,tl=-.10:(setattr(e,'location',(0,.008,z)),setattr(e,'rotation_euler',(tl,0,0)),e)[2]
        s.hO=grp('hO',lambda:pl(hat(s.O.head,OR,1.10,'wide')));s.hA=grp('hA',lambda:pl(hat(s.A.head,OR,1.12)));s.hAd=grp('hAd',lambda:pl(hat(s.A.head,'#2E373B',1.12)));s.hB=grp('hB',lambda:pl(hat(s.Bm.head,OR,1.14)));s.hBd=grp('hBd',lambda:pl(hat(s.Bm.head,'#3A342C',1.14)))
        def hh():e=hat(s.h.h,OR,1.15,'wide');e.location=(0,.020,.105);e.rotation_euler=(-.50,.0,0);return e
        s.hH=grp('hH',hh)
        s.bd=grp('bd',lambda:board(.95,.72));s.tx={}
        for k_,sz in(('3+4',.34),('12+5',.27),('20−8',.27),('7 мая',.23),('x²+17y',.20)):s.tx[k_]=grp('t'+k_,lambda:chalk(k_,sz,s.bd))
        grp('t=',lambda:chalk('= ?',.20,s.bd,(0,-.018,-.20)))
        def scr():
            e=empty();f=mat('#8A6142',.6,bump=('noise',16,.3));cl=mat('#DCCFAE',.9,bump=('noise',25,.3))
            for x in(-.8,.8):box((.06,.06,2.35),f,par=e,loc=(x,0,1.20));box((.07,.62,.06),f,par=e,loc=(x,0,.06))
            for z in(.28,2.34):box((1.66,.055,.06),f,par=e,loc=(0,0,z))
            box((1.56,.02,2.04),cl,par=e,loc=(0,0,1.31),bev=.004)
            for i in range(9):torus(.018,.005,f,seg=16,par=e,loc=(-.72+.18*i,0,2.31))
            return e
        s.scr=grp('scr',scr)
        def lens():e=empty(s.Bm.hand[0].e,(0,.045,-.085));m=mat('#2A2220',.5);capsule((0,0,.05),(0,0,-.10),.010,m,par=e);torus(.055,.007,mat('#C9A24A',.25,1),par=e,loc=(0,0,-.16),rot=(pi/2,0,0));cyl(.053,.004,mat('#CFE6EA',.05,alpha=.35),par=e,loc=(0,0,-.16),rot=(pi/2,0,0));return e
        s.lens=grp('lens',lens)
        def nb():e=empty(s.F.hand[1].e,(0,.040,-.085));box((.13,.020,.18),mat('#7A2F2A' if 0 else '#3A2C24',.6),par=e,bev=.005);box((.122,.016,.172),mat('#F3EFE2',.8),par=e,loc=(.006,.006,0),bev=.002);return e
        s.nb=grp('nb',nb)
        s.pf=grp('dust',lambda:[ball(1,mat('#CFC4AC',1),12) for _ in range(9)]);s.pr=[(R.uniform(0,2*pi),R.uniform(.6,1.2),R.uniform(.7,1.2)) for _ in range(9)]
        # табло с подковами
        def shoes(n,cols,sz,z,kx=1.):
            E=empty(None,(0,2.6,0));box((2.3,.08,3.3),mat('#5B4030',.7,bump=('noise',9,.4),var=.15),par=E,loc=(0,.06,1.7),bev=.03);gold=mat('#F0A93A',.30,.6);dk=mat('#2E2622',.7);L=[]
            for i in range(n):
                r,c=divmod(i,cols);rows=(n-1)//cols+1;e=empty(E,((c-(cols-1)/2)*sz*2.75*kx,0,z-(r-(rows-1)/2)*sz*2.95));P=[(math.sin(a)*sz*(1-.12*(abs(a)>2)),0,math.cos(a)*sz*1.12) for a in[-2.45+.49*i_ for i_ in range(11)]]
                L.append((e,tube(P,sz*.17,gold,par=e,rad=[.8]+[1]*9+[.8]),tube(P,sz*.15,dk,par=e,rad=[.8]+[1]*9+[.8])))
            return E,L
        s.q10=grp('q10',lambda:shoes(10,2,.140,2.02,1.35));s.q35=grp('q35',lambda:shoes(35,5,.100,2.02))
    def dust(s,t,hits,c=(-.15,-.56)):
        for i,(o,(a,v,k)) in enumerate(zip(s.pf,s.pr)):
            q=[t-h for h in hits if 0<=t-h<.30]
            if not q:o.hide_render=True;continue
            f=min(q)/.30;r=.07+.16*v*ease(f**.6);o.hide_render=False;o.location=(c[0]+math.cos(a)*r,c[1]+math.sin(a)*r,.015+.07*v*math.sin(f*pi*.8));o.scale=(.014*k*(1-f)**.7+.0005,)*3
    def frame(s,sh,t,d,cam,abs_t):
        u=t/d;h=s.h;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);br=.006*math.sin(t*2);z=pi
        place(s.bd,(1.5,-.2,1.5),(0,0,1),(0,1,0));bd=lambda x,y,zz,rz=0:setattr(s.bd,'matrix_basis',M.Translation((x,y,zz))@M.Rotation(rz,4,'Z'))
        if sh=='s01':
            vis('horse','O','hO','bd','t3+4','t=');bd(.66,-.45,1.74,-.08);q=ease((t-1.3)/.6);hp=tap(t,[3.4],.3)
            h.pose(neck=(.02+.03*math.sin(t*1.6),.10-.16*q),head=(.02+.05*math.sin(t*2.1),.12-.30*q+.08*math.sin(t*1.3),.10*math.sin(t*1.1)),bob=br,t=t,tail=.1*math.sin(t*1.5),ears=(.05+.1*math.sin(t*3),.0));h.face(look=(-.15+.35*q if t>.9 else .3,0),up=.5,blink=bl(.55,2.1),smile=.5)
            PP(s.O,(-.12,-2.62,0),z-.02,lean=.05,head=(.0,-.15,.05*math.sin(t*3)),R=((-.12,-.52,1.30+.03*math.sin(t*5)),(.35,-1,.35),(.9,.3,.1),dict(curl=1.3,index=.05,thumb=.9)),breath=math.sin(t*2));s.O.face(gaze=h.Mh.translation)
            aim(cam,mix((.66,-4.85,1.84),(.50,-4.10,1.82),ease(u)),mix((.15,-.9,1.62),(.17,-.9,1.68),u),lens=39)
        elif sh in('s02','s17b'):
            vis('horse','dust');H=HITS if sh=='s02' else [49.95,50.30];at=abs_t;k=tap(at,H)
            if sh=='s17b':k=max(k,.62*ease((at-50.38)/.2)*(1-ease((at-50.95)/.25)))
            h.pose(legs=leg(k),bob=br-.008*k,neck=(.12,0),head=(.1,0,0),t=t);h.face();s.dust(at,H+([51.2] if sh=='s17b' and 0 else []));sk=max([0]+[math.exp(-(at-q)*16)*(at>=q) for q in H])
            aim(cam,V(mix((.62,-2.20,.36),(.40,-1.85,.30),u) if sh=='s02' else mix((-.95,-1.95,.42),(-.85,-1.80,.42),u))+V((0,0,.012*sk*math.sin(at*90))),(-.13,-.55,.36),lens=36)
        elif sh=='s03':
            vis('horse','O','hO','A','hAd','B','hBd','bd','t3+4');bd(1.25,-1.0,1.5,-.5);h.pose(neck=(.05,.15*math.sin(t)),head=(.05,.1,0),bob=br,t=t,tail=.25*math.sin(t*2),legs=leg(.0));h.face(blink=bl(.8))
            PP(s.O,(.15,-2.55,0),z,head=(.05,.05,0),R=((-.16,-.45,1.28+.03*math.sin(t*4)),(.2,-1,.3),(.9,.3,0),dict(curl=1.2,index=.05)));PP(s.A,(-1.35,-1.9,0),1.1,head=(0,.1*math.sin(t*1.5),0),breath=math.sin(t*2));PP(s.Bm,(-1.75,-1.1,0),1.3,head=(.05,-.15+.1*math.sin(t*1.2),0));[q.face(gaze=h.Mh.translation) for q in(s.O,s.A,s.Bm)]
            aim(cam,mix((3.9,-6.2,3.3),(3.3,-5.4,2.3),ease(u)),mix((-.2,-.6,1.9),(-.1,-1.1,1.35),ease(u)),lens=33)
        elif sh=='s04':
            vis('horse');q=ease((t-.5)/.25)-ease((t-.85)/.3);h.pose(neck=(-.04,.05),head=(-.08+.22*q,.10,.12*math.sin(t*2)),bob=br,t=t,ears=(.35*q,.0));h.face(look=(.05,.05),up=.6,smile=1,blink=bl(.62));aim(cam,mix((.55,-3.35,1.80),(.35,-2.95,1.78),ease(u)),(0,-1.1,1.72),lens=46)
        elif sh=='s05':
            i=0 if t<.95 else 1 if t<1.72 else 2;k=('12+5','20−8','7 мая')[i];vis('horse','bd','t'+k);t0=(0,.95,1.72)[i];p=ease((t-t0)/.14);bd(.42,-1.0,1.66-.05*(1-p),-.04);e=t-t0;n=math.sin(min(1,max(0,e-.15)/.4)*2*pi*1)*.10
            h.pose(root=(-.42,0,0),neck=(.06,-.05),head=(.05+n,-.12,.05*(-1)**i),bob=br,t=t,ears=(.1*i,.2-.1*i));h.face(look=(.42,-.05),up=.4,smile=.6,blink=bl(.92,1.69));aim(cam,mix((.03,-4.45,1.68),(.03,-4.2,1.68),u),(.03,-1.2,1.56),lens=37)
        elif sh=='s06':
            vis('horse','O','hO','bd','t3+4');bd(1.25,.2,1.75,-.25);q=ease((t-1.9)/.5);sr=math.sin(t*3.2)
            h.pose(root=(-.34,0,0),neck=(.05,.12),head=(.08,.10,.10+.04*math.sin(t*1.7)),bob=br,t=t,ears=(.1,.3));h.face(look=(.25,0),half=.25+.35*max(0,sr*.5+.5)*(t<2),smile=1,blink=bl(2.4))
            PP(s.O,(.42,-1.62,0),-.12,side=-.03,head=(-.06*q,.35*(1-q)-.05,.05),R=((-.40,-.03+.03*sr,1.45+.05*sr),(-.95,-.1,.25),(-.15,.75,-.2),dict(curl=.2,thumb=.2)),L=(mix((.20,-.25,1.02),(.20,-.40,1.34),q),(-.1,-.3,1),(-.9,-.1,0),dict(curl=mix(.9,1.25,q),index=mix(.9,.02,q),thumb=.9)),breath=math.sin(t*2));s.O.face(smile=.8,brow=.5*q,gaze=(0,-4.5,1.6) if q>.5 else h.Mh.translation,blink=bl(.9,2.0))
            aim(cam,mix((.30,-4.35,1.62),(.22,-3.75,1.62),ease(u)),(.06,-1.5,1.50),lens=42)
        elif sh=='s07':
            vis('horse','A','B','hAd','hBd','lens');q=math.sin(t*1.5);h.pose(neck=(.10,.10*q),head=(.10,.22+.05*q,.08),bob=br,t=t,ears=(.5,-.1));h.face(look=(.45,-.15),up=.5+.3*(t>1.3),smile=-.3,blink=bl(.7,1.25))
            PP(s.Bm,(.66,-1.42,0),-1.30,lean=.20+.02*q,head=(.06,-.1,.08),R=((-.10,-.36,1.33+.01*q),(-.05,-.35,1),(0,-1,0),dict(curl=1.2,thumb=.9)),L=((.14,.18,.95),(-.6,.4,-.3),(0,1,0),dict(curl=.5)));s.Bm.face(gaze=h.Mh@V((.05,-.3,0)),frown=.4,smile=-.2,up=.4)
            PP(s.A,(-.66,-1.38,0),1.25,lean=.10,head=(.16,.25+.2*math.sin(t*1.8),0),L=((.02,-.20,1.24),(-.5,-.2,1),(0,.9,.2),dict(curl=1.0,index=.3,thumb=.8)),R=((-.05,-.22,1.02),(.9,-.1,.1),(0,1,0),dict(curl=.5)));s.A.face(gaze=(-.1,-.6,.9) if t<1.3 else h.Mh.translation,frown=.5,smile=-.5)
            aim(cam,mix((.10,-4.9,1.60),(.03,-4.35,1.58),ease(u)),(0,-1.4,1.42),lens=38)
        elif sh in('s08','s15'):
            e=sh=='s15';H=[.30+.42*i for i in range(12)];k=tap(t,H,.26);vis('horse','A','hA','dust');s.dust(t,H)
            h.pose(legs=leg(k),neck=(.06,0),head=(.03+.03*math.sin(t*3),0,0),bob=br-.006*k,t=t,tail=.2*math.sin(t*2));h.face(look=(-.1,.05),blink=bl(1.3),up=.3)
            if e:
                q=ease((t-1.7)/.9);PP(s.A,(0,-2.62,0),z,lean=.04+.26*q,head=(.10+.16*q,0,0),L=((.13,-.16,.98+.03*q),(-.2,-.5,-.4),(-1,0,0),dict(curl=1.45,thumb=1)),R=((-.13,-.16,.98+.03*q),(.2,-.5,-.4),(1,0,0),dict(curl=1.45,thumb=1)),breath=math.sin(t*5)*.8);s.A.face(gaze=(-.15,-.6,.15),frown=.7*q,smile=-.4*q,up=.3)
                aim(cam,mix((4.9,-2.4,1.40),(3.5,-2.5,1.36),ease(u)),mix((0,-1.45,1.08),(0,-1.66,1.06),ease(u)),lens=34)
            else:
                PP(s.A,(0,-2.62,0),z,lean=.03,head=(.03,0,0),L=((.12,-.38,1.12),(-.1,-1,.3),(-.3,0,1),dict(curl=.25)),breath=math.sin(t*2));s.A.face(gaze=h.Mh.translation,brow=.4,smile=.3)
                aim(cam,mix((5.1,-3.0,1.55),(4.9,-2.2,1.5),ease(u)),(0,-1.42,1.12),lens=31)
        elif sh=='s09':
            vis('horse','F','nb');q=ease(t/1.25);y=mix(-1.9,-2.75,q);w=1-ease((t-1.1)/.25);h.pose(root=(-.75,.9,0),yaw=.35,neck=(.1,0),bob=br,t=t);h.face(look=(.1,0),blink=bl(1.6))
            g=ease((t-1.35)/.3)-ease((t-2.35)/.35);root=(.05,y,.012*abs(math.sin(t*6))*w);R=mix((-.20,-.10+.12*math.sin(t*6)*w,.88),(-.035,-.215,1.335),g)
            PP(s.F,root,0,head=(.04-.06*g,.05*math.sin(t*2),.03),lean=.03,feet=walkfeet(root,0,t*6,.10*w),R=(R,mix((0,-.2,-1),(.25,.25,1),g),mix((1,0,0),(.4,.9,0),g),dict(curl=.35+.85*g,index=.35-.25*g,thumb=.4)),L=((.10,-.22,1.10),(-.75,-.25,.45),(0,1,.15),dict(curl=.55,thumb=.6)),breath=math.sin(t*2));s.F.face(gaze=(0,-5.5,1.6),smile=.35,brow=.35*g,frown=.25*(1-g),blink=bl(.5,1.85))
            aim(cam,mix((.25,-4.9,1.55),(.12,-4.55,1.60),ease(u)),(0,y,1.48),lens=46)
        elif sh in('s10','s10b'):
            x=mix(-2.5,0,ease((t-.10)/1.75)) if sh=='s10' else 0;mv=clamp((1.85-t)/.2) if sh=='s10' else 0;s.scr.matrix_basis=M.Translation((x,-1.98,0))@M.Rotation(.01*math.sin(t*20)*mv,4,'Y');P0=(x-1.22,-1.98,.01*abs(math.sin(t*7))*mv);q=ease((t-.9)/.8) if sh=='s10' else 1
            vis('horse','A','hA','scr','F') if sh=='s10' else vis('horse','scr','A','hA')
            h.pose(neck=(.04,0),head=(.03-.06*q,0,.0) if sh=='s10' else (.02,.10*math.sin(t*2.6),.28*ease((t-.35)/.3)-.5*ease((t-.95)/.3)),bob=br,t=t,ears=(.3*q,.3*q) if sh=='s10' else (.1+.6*ease((t-.9)/.3),.7-.7*ease((t-.9)/.3)));h.face(up=.5*q,look=(-.05,0) if sh=='s10' else (.25,.0),smile=.1-.7*q,blink=bl(1.2) if sh=='s10' else bl(.3,.95))
            PP(s.A,(.22 if sh=='s10' else 0,-2.85,0),z,lean=0,head=(0,0,.05*q));s.A.face(gaze=(0,-1.9,1.6),brow=.6*q,up=.3)
            PP(s.F,P0,pi/2,lean=.20*mv+.02,head=(-.08,0,0),feet=walkfeet(P0,pi/2,t*7,.24*mv),R=((-.13,-.42,1.20),(0,-.3,1),(0,-1,.1),dict(curl=.15)),L=((.13,-.42,1.16),(0,-.3,1),(0,-1,.1),dict(curl=.15)));s.F.face(gaze=(x,-1.98,1.5),smile=.2,frown=.3)
            if sh=='s10':aim(cam,mix((3.9,-5.0,3.5),(3.7,-4.7,3.3),u),(-.05,-1.75,1.02),lens=34)
            else:aim(cam,mix((2.05,-.55,1.86),(1.75,-.75,1.84),ease(u)),(0,-1.38,1.72),lens=42)
        elif sh=='s11':
            vis('horse');q=ease((t-.35)/.5);h.pose(neck=(.04+.10*q,0),head=(.06+.10*q,0,.06+.22*q),bob=br,t=t,ears=(.1+.9*q,.1+.9*q));h.face(look=(.10,.15*(1-q)),half=.50*q,smile=-.6*q,up=.6*(1-q),blink=bl(.4));aim(cam,mix((.10,-3.05,1.76),(.08,-2.70,1.72),ease(u)),(0,-1.1,1.68),lens=46)
        elif sh in('s12','s13'):
            k='q10' if sh=='s12' else 'q35';vis(k);E,L=getattr(s,k);n=9 if sh=='s12' else 2;gi=set(range(9)) if sh=='s12' else {8,26};t0=1.95 if sh=='s12' else 1.05;st=.135 if sh=='s12' else .35
            for i,(e,g,dk) in enumerate(L):
                on=i in gi;o=sorted(gi).index(i) if on else 0;ti=t0+o*st;f=clamp((t-ti)/.18);lit=on and t>=ti;g.hide_render=not lit;dk.hide_render=lit
                ap=ease((t-.05-i*(.045 if sh=='s12' else .014))/.18);e.scale=(max(.001,ap)*(1+.35*math.sin(f*pi)*lit),)*3;e.location.y=-.10*math.sin(f*pi)*lit
            aim(cam,mix((.25,-1.75,1.55),(0,-1.35,1.55),ease(u)),(0,2.6,1.52),lens=44)
        elif sh=='s14':
            vis('horse','A','hA','F','nb');q=ease((t-1.75)/.45);H=[.3+.42*i for i in range(9)];h.pose(legs=leg(tap(t,H)),neck=(.05,0),head=(.04*math.sin(t*3),0,0),bob=br,t=t);h.face(blink=bl(1.1));PP(s.A,(0,-2.66,0),z,lean=.16,head=(.18,0,0));s.A.face(gaze=(-.15,-.6,.2),frown=.5)
            PP(s.F,(-1.45,-2.02,0),pi/2,lean=.06,head=(.03,mix(.42,-.42,q),.06*(1-2*q)),L=((.06,-.25,1.14),(-.75,-.2,.4),(0,1,.15),dict(curl=.55)),R=((-.06,-.27,1.18),(.5,-.1,-.5),(.2,.9,0),dict(curl=.9,thumb=.9)));s.F.face(gaze=mix(tuple(h.Mh.translation),(0,-2.66,1.6),q),frown=.55*(1-q),brow=.9*q,up=.6*q,smile=.1+.3*q,blink=bl(1.75))
            aim(cam,mix((3.9,-1.90,1.62),(3.5,-1.92,1.62),ease(u)),(0,-1.93,1.46),lens=37)
        elif sh=='s16':
            vis('A','hA','F','nb');q=ease((t-1.55)/.85);PP(s.A,(0,-2.62,0),z,lean=mix(.28,.16,q),head=(mix(.30,-.06,q),0,0),breath=math.sin(t*3));s.A.face(gaze=(-.1,-.7,mix(.5,1.5,q)),frown=.6*(1-q),up=.2+.5*q,brow=.7*q,smile=-.3+.3*q,blink=bl(1.5));PP(s.F,(-1.9,-2.0,0),1.9,head=(.02,-.1,0),L=((.06,-.25,1.14),(-.75,-.2,.4),(0,1,.15),dict(curl=.55)));s.F.face(gaze=s.A.Mh.translation,up=.5,brow=.5)
            hd=V((0,-2.36,1.50));aim(cam,mix((2.15,-2.05,1.52),(1.75,-2.05,1.53),ease(u)),hd+V((0,0,.02)),lens=46,dof=(0,-2.4,1.5),fstop=3.2)
        elif sh=='s17':
            vis('horse');q=ease((t-.30)/.25);h.pose(neck=(.02,0),head=(.02,-.10,0),bob=br,t=t,ears=(0,0));h.face(look=(-.15,-.22+.38*q),up=.2+.8*q,blink=bl(.22));e=h.Mh@V((.085,-.16,.055));aim(cam,e+V((.52,-.95,.13))*mix(1.0,.72,ease(u)),e+V((-.02,0,-.01)),lens=58)
        elif sh=='s18':
            vis('O','hO','A','hA','B','hB');g=ease((t-2.15)/.3)
            for i,(P,x) in enumerate(((s.A,-.60),(s.O,0),(s.Bm,.60))):
                q=ease((t-.75-.12*i)/.45);PP(P,(x*1.0,-2.7+(.12 if i==1 else 0),0),z+(-.0),lean=mix(.09,.02,q),head=(mix(.36,-.05,q),(0,0,0)[i]+g*(-.55,0,.55)[i]*-1,.04*math.sin(t*2+i)),breath=math.sin(t*2+i),L=(mix((.12,-.16,.98),(.34,-.24,1.14),g),mix((-.2,-.5,-.4),(.7,-.5,.2),g),mix((-1,0,0),(0,0,1),g),dict(curl=mix(1.3,.2,g))),R=(mix((-.12,-.16,.98),(-.34,-.24,1.14),g),mix((.2,-.5,-.4),(-.7,-.5,.2),g),mix((1,0,0),(0,0,1),g),dict(curl=mix(1.3,.2,g))))
                P.face(gaze=(0,-1.0,mix(.3,1.5,q)) if g<.5 or i==1 else (0,-2.6,1.5),frown=.5*(1-q),brow=.8*g+.3*q,up=.3*g,sad=.4*g,smile=-.2,blink=bl(.7+.1*i,2.15))
            aim(cam,mix((-.25,1.15,1.62),(.05,.75,1.60),ease(u)),(0,-2.7,1.42),lens=40)
        elif sh=='s19':
            vis('horse','bd','tx²+17y','t=');bd(.42,-.9,1.72,-.04);h.pose(root=(-.34,0,0),neck=(.08,-.05),head=(.07,-.05,.20+.04*math.sin(t*6)),bob=br,t=t,ears=(.9,.3));h.face(look=(.05,0),half=.35,smile=-.2,chew=t*14,blink=bl(.75));aim(cam,mix((.03,-4.45,1.70),(.03,-4.1,1.70),u),(.03,-1.2,1.60),lens=37)
        elif sh=='s20':
            vis('horse','O','hO');q=ease((t-.15)/.9);sr=math.sin(t*3);h.pose(neck=(.10+.16*q,0),head=(.05+.22*q,0,.05*math.sin(t*1.4)),bob=br,t=t,ears=(.3,.3),tail=.3*math.sin(t*2));h.face(half=.3+.35*q,look=(0,0),smile=1,blink=bl(1.0))
            nz=h.Mh@V((0,-.36,.06));m=(M.Translation((0,-2.10,0))@M.Rotation(z,4,'Z')).inverted();a=m@nz
            PP(s.O,(0,-2.10,0),z,lean=.06+.05*q,head=(.05,0,.06),R=((a.x-.07,a.y+.06+.03*sr,a.z+.06+.02*sr),(.1,-.75,.55),(.35,-.55,-.75),dict(curl=.25,thumb=.2)),L=((a.x+.11,a.y+.05,a.z-.10),(-.1,-.8,.35),(-.85,-.3,.3),dict(curl=.3,thumb=.3)),breath=math.sin(t*2));s.O.face(smile=1,gaze=h.Mh.translation,brow=.5,sad=.25,blink=bl(1.5))
            aim(cam,mix((3.5,-2.6,1.62),(2.9,-2.4,1.62),ease(u)),(0,-1.72,1.46),lens=38)
        elif sh=='s21':
            vis('horse','hH','O','F');q=ease((t-.1)/.4);wv=math.sin(t*9)*.16
            h.pose(root=(0,-.05,0),neck=(.02,0),head=(-.02+.06*math.sin(t*4),.06*math.sin(t*1.5),.09*math.sin(t*2.2)),bob=br,t=t,ears=(.35,.35));h.face(up=.5,smile=1,blink=bl(.9,2.3),look=(0,0))
            PP(s.O,(-.57,-1.0,0),.18,side=.03*math.sin(t*3),head=(0,.0,.07),R=((-.24,-.20,1.42+.02*q),(-.15+wv,-.1,1),(.1,-1,.1),dict(curl=.12,thumb=.1,spread=.2)),breath=math.sin(t*2));PP(s.F,(.57,-1.0,0),-.18,side=-.03*math.sin(t*3),head=(0,0,-.07),L=((.24,-.20,1.46+.02*q),(.15-wv,-.1,1),(-.1,-1,.1),dict(curl=.12,thumb=.1,spread=.2)),breath=math.sin(t*2));[P.face(smile=1,brow=.4,gaze=(0,-4.5,1.6),blink=bl(b_)) for P,b_ in((s.O,1.3),(s.F,.6))]
            aim(cam,mix((.15,-4.85,1.66),(0,-4.5,1.66),ease(u)),(0,-.9,1.52),lens=37)
        if sh in('s01','s04','s05','s06','s07','s09','s11','s19','s21'):
            for o in h.tail:o.hide_render=True
if __name__=='__main__':
    mode,out=sys.argv[1:3];want=sys.argv[3:] or [x[0] for x in S];os.makedirs(out,exist_ok=True);W=324 if mode=='still' else int(os.environ.get('W','576'))
    sc=reset(W,W*16//9,8 if mode=='still' else int(os.environ.get('SPP','6')),world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;cam=camera();cs=Yard()
    for n,b,e in S:
        if n not in want:continue
        F=range(math.ceil(b*FPS),math.ceil(e*FPS));t0=time.time()
        if mode=='still':F=[F[int(len(F)*q)] for q in map(float,os.environ.get('Q','.5').split(','))]
        for f in F:
            p=f'{out}/{n}_{f:05d}.jpg' if mode=='still' else f'{out}/{f:05d}.jpg'
            if mode!='still' and (f%int(os.environ.get('STEP','1')) or os.path.exists(p)):continue
            cam.data.dof.use_dof=False;cs.frame(n,f/FPS-b,e-b,cam,f/FPS);sc.render.filepath=p+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p+'.tmp.jpg',p)
        print('SHOT',n,len(F),round(time.time()-t0,1),flush=True)
