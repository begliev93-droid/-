"""Ролик 01 «Зачем хирург оперировал у зеркала».  python film.py still OUT [план…]  |  python film.py render OUT план…"""
import sys,os,json,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
T={l['id']:(l['start'],l['end']) for l in json.load(open(D+'/timing_film.json'))['lines']};TOTAL=json.load(open(D+'/timing.json'))['total']
a=lambda i,o=0:T[i][0]+o
# план: (имя, начало, набор)
S=[('s01',0,'op'),('s02',a('02',-.05),'op'),('s03',a('03',-.2),'ext'),('s04',a('04',-.1),'room'),('s05',a('05',-.1),'room'),('s06',a('06',-.1),'room'),('s07',a('07',-.15),'ext'),('s08',a('08',-.08),'anat'),
('s09',a('09',-.15),'op'),('s10',a('10',-.15),'op'),('s10b',a('10',1.55),'op'),('s11',a('11',-.08),'op'),('s12',a('12',-.15),'op'),('s12b',a('12',1.95),'op'),('s13',a('13',-.1),'op'),('s13b',a('13',2.75),'op'),('s14',a('14',-.12),'op'),('s14b',a('14',2.35),'op'),
('s15',a('15',-.12),'op'),('s15b',a('15',2.6),'op'),('s16',a('16',-.12),'clock'),('s17',a('17',-.12),'room3'),('s18',a('18',-.15),'table'),('s18b',a('18',2.45),'room'),('s19',a('19',-.15),'room3')]
S=[(n,b,(S[i+1][1] if i+1<len(S) else TOTAL),g) for i,(n,b,g) in enumerate(S)]
FPS=24;DK='#14353C';W1='#2F5F66';W2='#3F757B';CR='#EDE3CC'
def surgeon(op):
    k=dict(skin='light',hair='#2B1B14',eye='#3F7F5B',jaw=.28,nose=1)
    return Person(cloth='#F1EEE4',knit=False,short_sleeve=True,cap='#F4F2EA',mask='#8FC4BE',**k) if op else Person(cloth=CR,style='side',steth=True,**k)
def mech(g):return Person(skin='warm',hair='#5A3420',cloth='#6B4632',beard='#5A3420',width=1.16,nose=1.25,jaw=.1,face=(1.06,1,.98),eye='#6B4A2A',brow=1.4,style='short',gown='#E8E5DA' if g else None,cap='#F3F1EA' if g else None)
def met(g):return Person(skin='pale',hair='#C49A5A',eye='#3F78A8',cloth='#2F6C74',glasses=True,jaw=.5,face=(.92,1,1.06),width=.92,style='side',gown='#E8E5DA' if g else None,h=1.03)
def flakes(n,box_,r=.012,seed=1):
    R=random.Random(seed);m=mat('#EAF4F6',.9,emit=.6);bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1);me=bpy.data.meshes.new('f');bm.to_mesh(me);bm.free();me.materials.append(m);F=[]
    for i in range(n):o=link(bpy.data.objects.new('f',me));q=r*R.uniform(.5,1.5);o.scale=(q,)*3;F.append((o,[R.random() for _ in range(3)],R.uniform(.7,1.3),q))
    def up(t,vel,stretch=1):
        (x0,x1),(y0,y1),(z0,z1)=box_
        for o,p,k,q in F:
            f=[(p[i]+t*k*vel[i]/(b-a_))%1 for i,(a_,b) in enumerate(box_)];o.location=(x0+f[0]*(x1-x0)+.05*math.sin(t*3+p[0]*20),y0+f[1]*(y1-y0),z0+f[2]*(z1-z0))
            if stretch>1:o.rotation_euler=V(vel).to_track_quat('X','Z').to_euler();o.scale=(q*stretch,q*.7,q*.7)
    return up
def window(loc,w=.62,h=.8):
    e=empty(None,loc);box((w,.02,h),mat('#4C86A8',.4,emit=2.2),par=e,loc=(0,.10,0),bev=0);f=mat(CR,.7)
    for x in (-w/2,0,w/2):box((.045 if x else .03,.09,h+.05),f,par=e,loc=(x,0,0))
    for z in (-h/2,h/2,.08):box((w+.09,.09 if z!=.08 else .05,.045 if z!=.08 else .03),f,par=e,loc=(0,0,z))
    for i in range(7):ball((.09,.02,.05+.02*(i%3)),mat('#EAF4F6',.9),16,par=e,loc=(-w/2+.05+i*(w-.1)/6,.05,-h/2+.03))
    return flakes(60,((loc[0]-w/2,loc[0]+w/2),(loc[1]+.03,loc[1]+.08),(loc[2]-h/2,loc[2]+h/2)),.006,3)
def clock(loc,r=.17):
    e=empty(None,loc,(pi/2,0,0));cyl(r,.04,mat(CR,.6),par=e);torus(r,.016,mat('#22444B',.5),par=e,loc=(0,0,.02))
    k=mat('#1B3339',.6)
    for i in range(12):
        q=2*pi*i/12;box((.010 if i%3 else .016,.028 if i%3 else .045,.006),k,par=e,loc=(math.sin(q)*r*.80,math.cos(q)*r*.80,.024),rot=(0,0,-q),bev=.001)
    hs=[]
    for l,w,z in ((r*.50,.016,.030),(r*.74,.010,.037)):h=empty(e,(0,0,z));box((w,l,.005),k,par=h,loc=(0,l/2-.012,0),bev=.001);hs.append(h)
    cyl(.014,.02,k,par=e,loc=(0,0,.034))
    def up(hours):hs[0].rotation_euler.z=-2*pi*hours/12;hs[1].rotation_euler.z=-2*pi*(hours%1)
    return up
def shelf(loc):
    wd=mat('#6A4A33',.7,bump=('noise',18,.3));x,y,z=loc
    for k in range(2):box((.75,.18,.028),wd,loc=(x,y,z+.36*k))
    C=['#7FB7B2','#D9CFB2','#4F7F8C','#B7C9B0','#93A9B8'];R=random.Random(5)
    for k in range(2):
        for i in range(5):
            h=R.uniform(.11,.19);r=R.uniform(.028,.042);u=x-.29+i*.145;cyl(r,h,mat(C[(i+k*2)%5],.2),loc=(u,y,z+.36*k+h/2+.014),bev=.012);cyl(r*.55,.035,mat('#33474C',.5),loc=(u,y,z+.36*k+h+.03));box((r*1.2,.002,h*.4),mat('#F3EFE2',.8),loc=(u,y-r-.001,z+.36*k+h*.5),bev=0)
def room(front=True):
    for i in range(16):
        x=-2.4+i*.32
        for z,h,c in ((.55,1.1,W1),(2.1,1.96,W2)):box((.312,.05,h),mat(c,.75,bump=('noise',7,.25),var=.05 if i%2 else .1),loc=(x,1.5,z),bev=.008,seg=2)
    box((5.2,.09,.07),mat(CR,.6),loc=(0,1.46,1.12));box((5.2,5.6,.05),mat('#5B4636',.7,bump=('noise',9,.3),var=.12),loc=(0,-1.1,-.025))
    for x in (-2.35,2.35):box((.05,5.6,3.2),mat(W1,.8),loc=(x,-1.1,1.5))
    if front:box((5.2,.05,3.2),mat('#234B52',.8),loc=(0,-3.6,1.5))
    box((5.2,5.6,.05),mat('#2A5158',.9),loc=(0,-1.1,3.05))
def scalpel(hand):
    e=empty(hand.e,(-.006*hand.side,.047,-.090),(-.06,0,0));st=mat('#C9D3D6',.22,1);capsule((0,0,.045),(0,0,-.03),.0042,st,par=e)
    box((.0026,.011,.036),st,par=e,loc=(0,0,-.047),bev=.001);e.scale=(1.7,)*3;e.location.z-=.012;return e
def syringe(hand):
    e=empty(hand.e,(-.004*hand.side,.040,-.080),(.25,0,0));gl=mat('#BFE0E6',.1);st=mat('#C9D3D6',.25,1);cyl(.0095,.08,gl,par=e);cyl(.0125,.006,st,par=e,loc=(0,0,.042));cyl(.003,.05,st,par=e,loc=(0,0,.065));cyl(.010,.005,st,par=e,loc=(0,0,.09));cyl(.0011,.05,st,par=e,loc=(0,0,-.062),bev=0);return e
def show(e,on):
    for c in e.children_recursive:c.hide_render=not on
class Op:
    """Операция: лежит полусидя лицом к камере, слева механик с зеркалом, справа метеоролог"""
    def __init__(s):
        room();s.win=window((-1.15,1.44,1.75));s.clk=clock((.0,1.44,2.30));shelf((1.18,1.38,1.55));s.clk(2.3)
        fr=mat('#C9D0CC',.4,.3);box((1.0,1.95,.16),mat('#D8DAD0',.9,bump=('noise',8,.4)),loc=(0,-.45,.60),bev=.06);box((1.04,2.0,.05),fr,loc=(0,-.45,.50))
        for x in (-.47,.47):
            for y in (-1.38,.5):cyl(.022,.5,fr,loc=(x,y,.25))
        for x in (-.47,.47):cyl(.022,1.2,fr,loc=(x,.62,.85))
        for z in (1.05,1.25,1.44):capsule((-.47,.62,z),(.47,.62,z),.016,fr)
        ball((.44,.17,.36),mat('#E9E6DB',.9,bump=('noise',7,.5)),32,shape=lambda p:tuple(math.copysign(abs(c)**.75,c) for c in p),loc=(0,.40,.96),rot=(-.72,0,0))
        ball((.29,.10,.17),mat('#F3F0E6',.9,bump=('noise',9,.5)),32,shape=lambda p:tuple(math.copysign(abs(c)**.75,c) for c in p),loc=(0,.60,1.24),rot=(-.55,0,0))
        # одеяло и операционная простыня
        N=lambda p:p+V((0,0,.018*noise.noise(p*7)+.012*noise.noise(p*17)))
        def cloth(x0,x1,y0,y1,f,col,n=64):
            bm=bmesh.new();G=[[bm.verts.new(N(V((mix(x0,x1,i/n),mix(y0,y1,j/n),0))+V((0,0,f(mix(x0,x1,i/n),mix(y0,y1,j/n)))))) for i in range(n+1)] for j in range(n+1)]
            for j in range(n):
                for i in range(n):bm.faces.new((G[j][i],G[j][i+1],G[j+1][i+1],G[j+1][i]))
            o=frombm(bm,mat(col,.9,bump=('noise',30,.2)));d=o.modifiers.new('s','SOLIDIFY');d.thickness=.012;return o
        def leg(x,y):
            b=max(math.exp(-((x-.12)/.10)**2),math.exp(-((x+.12)/.10)**2));e=max(0,(abs(x)-.44)/.12);return .70+.13*b-.30*e**1.5+.02*math.exp(-((y+1.25)/.1)**2)*b
        cloth(-.56,.56,-1.40,-.06,leg,'#5E8F93')
        s.p=surgeon(1);s.body();P=s.p
        def lay(p):return p
        dr=mat('#A9CFC6',.85,bump=('noise',16,.35))
        s.dr=loft([(-.10,.235,.185),(-.04,.205,.162),(.05,.185,.146),(.14,.178,.139),(.215,.183,.137),(.235,.186,.136)],dr,par=P.tor,cap=False,fn=lambda p:p+V((0,0,.012*math.sin(math.atan2(p.y,p.x)*9))))
        ball((.066,.02,.050),P.S,28,par=P.tor,loc=(-.055,-.134,.075),rot=(-.05,0,.22));torus(.058,.010,dr,par=P.tor,loc=(-.055,-.146,.075),rot=(pi/2-.05,0,.22),scale=(1.08,.84,1))
        s.m=mech(1);s.m.reach=1.12;s.n=met(1);s.mir=mirror();s.sc=scalpel(P.hand[0]);s.sy=syringe(P.hand[0]);show(s.sy,0)
        # поднос
        st=mat('#B9C4C7',.28,1);s.tray=empty();box((.30,.20,.012),st,par=s.tray,bev=.005)
        for i in range(5):capsule((-.10+i*.05,-.06,.012),(-.10+i*.05,.05,.012),.0045,st,par=s.tray)
        s.sc2=empty(s.n.hand[0].e,(.0,.047,-.092),(-.06,0,0));s.sc2.scale=(1.7,)*3;capsule((0,0,.045),(0,0,-.05),.005,st,par=s.sc2)
        # лампа
        lm=mat('#DDE3DC',.4);cyl(.012,1.0,fr,loc=(.12,-.05,2.55));cyl(.21,.15,lm,.07,loc=(.12,-.05,2.02));ball(.07,mat('#FFF2D0',1,emit=9),20,loc=(.12,-.05,1.955))
        light('SPOT',(.12,-.05,1.93),(0,.05,.9),95,'#FFE7BE',.09,spot=2.3);light('AREA',(-1.6,-2.6,2.5),(0,.1,1.1),55,'#FFD9AE',1.3);light('AREA',(.5,-3.2,1.9),(0,.2,1.2),30,'#FFF1DC',1.1);light('AREA',(1.9,-1.2,2.3),(0,.2,1.1),20,'#8CCBE0',1.4);light('AREA',(-1.1,1.2,1.9),(0,.2,1.2),16,'#8CCBE0',.7);light('AREA',(0,1.3,2.8),(0,.3,1.3),14,'#FFFFFF',1.)
        s.sw=[ball((.006,.006,.0085),mat('#D7EEF2',.05),12) for _ in range(5)];[setattr(o,'hide_render',True) for o in s.sw]
    def body(s,t=0,hd=(.55,0,0),work=1,R=None,L=None,br=0,off=(0,0),curl=.95):
        P=s.p;T0=M.Translation((0,.0,.76))@Euler((-.72,0,0)).to_matrix().to_4x4();w=lambda v:T0@V(v);d=T0.to_3x3()
        ox=off[0]+.016*work*math.sin(t*2.3);oz=off[1]+.010*work*math.sin(t*3.1+1)
        R=R or (w((-.085+ox,-.275,.165+oz)),d@V((.16,.62,-.55)),d@V((.85,.25,.3)),dict(curl=curl,thumb=.95,index=.62,spread=.02))
        L=L or (w((.125-ox*.4,-.215,.13)),d@V((-.55,.35,-.42)),d@V((-.1,.95,.05)),dict(curl=.32,thumb=.35,spread=.12))
        P.pose((0,0,0),hip=.76,lean=-.72,head=hd,R=R,L=L,elbow=(d@V((1,-.1,-.5)),d@V((-1,-.1,-.5))),breath=math.sin(t*2.2+br)*1.4,legs=False)
    def crew(s,t,mlook=None,nlook=None,mir=(-.20,-.44,1.10),n=None,up=None,mf={},nf={},pass_=0,mh=(0,0,0),nh=(0,0,0)):
        H=s.p.Mh.translation;c=V(mir)+V((.004*wob(t,1),.003*wob(t,2),.005*wob(t,3)));nn=V(n) if n is not None else (H-c);mm=place(s.mir,c,nn,up or (.25,0,1));g=mm@V((0,-.235,-.004))
        ax=(mm.to_3x3()@V((0,1,0))).normalized();z=(mm.to_3x3()@V((0,0,1))).normalized()
        s.m.pose((-.64,-.06,0),yaw=.95,lean=.14,head=(.22+mh[0]+.02*wob(t,4),.05+mh[1],.03+mh[2]),R=grip(g,ax,(-.70,-.20,1.15),-1),breath=wob(t,5));s.m.face(**{**dict(gaze=mlook or c,smile=-.15,sad=.3,up=.35),**mf})
        tr=V((.50,-.22,1.03+.004*wob(t,7)));s.tray.matrix_basis=M.Translation(tr)@M.Rotation(-.5,4,'Z')
        h0=V((.50,-.30,1.10));h1=V((.24,-.32,1.13));q=mix(h0,h1,pass_)
        s.n.pose((.68,.14,0),yaw=-.95,lean=.08,head=(.25+nh[0]+.02*wob(t,8),nh[1],nh[2]-.02),R=(tr+V((.13,.0,-.035)),V((-1,-.1,.0)),V((0,.1,1)),dict(curl=.25,thumb=.2)) if 0 else (V(q),V((-.75,.1,-.35)),V((.1,.3,-1)),dict(curl=.75,thumb=.95,index=.5)),L=(tr+V((.16,.06,-.03)),V((-1,-.25,.0)),V((0,.0,1)),dict(curl=.2,thumb=.1)),breath=wob(t,9));s.n.face(**{**dict(gaze=nlook or V((0,-.1,.95)),smile=-.1,brow=.3),**nf})
    def frame(s,sh,t,d,cam):
        P=s.p;s.win(t,(.25,0,-.35));bl=lambda t0:max(0,1-abs(t-t0)/.10)
        show(s.sy,sh=='s12');show(s.sc,sh not in('s12','s09x'));s.sc2.children[0].hide_render=sh!='s10b'
        for o in s.sw:o.hide_render=sh not in('s15','s15b')
        u=t/d;B=V((0,-.10,.95))
        if sh=='s01':
            s.body(t,(.62,-.12,0),br=1);M0=V((-.17,-.40,1.13));H=P.Mh.translation;C=H+V((.36,-.14,.16));C=C.lerp(M0,.22*ease(u));n=((C-M0).normalized()+(H+V((0,-.1,0))-M0).normalized())
            s.crew(t,mir=M0,n=n,up=(.1,0,1));P.face(gaze=M0+V((0,0,.02)),frown=.45,up=.5,blink=bl(1.5)+bl(3.3));aim(cam,C+V((.004*wob(t),0,.004*wob(t,3))),M0+V((-.015,0,-.02)),lens=54,dof=(C-M0).length+(H-M0).length*.8,fstop=5)
        elif sh=='s02':
            q=ease(u*1.25);s.body(t,(.55-.12*q,-.15*(1-q),0));s.crew(t);P.face(gaze=V((0,-2.4,1.6)) if u>.45 else s.mir.matrix_basis.translation,frown=.3,up=.4,brow=.3*q,blink=bl(.62));aim(cam,mix((.05,-1.5,1.55),(0,-3.05,1.86),q),mix((0,.2,1.15),(0,.12,1.06),q),lens=42)
        elif sh=='s09':
            s.body(t,(.42,0,0),work=0,R=(V((-.17,-.12,1.12)),V((.25,.05,1)),V((.7,-.7,0)),dict(curl=.95,thumb=.95,index=.62)));s.crew(t);P.face(gaze=V((0,-2,1.45)),frown=kf(t,(.2,0),(.9,.95)),up=.25,sad=kf(t,(0,.5),(.6,0)),blink=bl(.45));aim(cam,mix((.04,-1.18,1.36),(.02,-.92,1.33),ease(u)),(-.01,.3,1.22),lens=50,dof=(0,.2,1.25),fstop=4)
        elif sh=='s10':
            s.body(t);s.crew(t,mf=dict(blink=bl(.7)),mh=(0,kf(t,(0,-.12),(1,.05)),0));P.face(gaze=s.mir.matrix_basis.translation,frown=.4);aim(cam,mix((-.25,-1.95,1.52),(-.42,-1.65,1.46),u),(-.42,.05,1.28),lens=46)
        elif sh=='s10b':
            q=ease((t-.35)/.8);s.body(t);s.crew(t,pass_=q,nf=dict(blink=bl(.3),brow=.6),nlook=V((.2,-.3,1.1)));P.face(gaze=s.mir.matrix_basis.translation,frown=.4);aim(cam,mix((.22,-1.95,1.52),(.36,-1.65,1.46),u),(.40,.05,1.28),lens=46)
        elif sh=='s11':
            s.body(t);H1=s.n.Mh.translation if hasattr(s.n,'Mh') else V((.6,.1,1.5));q=ease((t-.25)/.4);s.crew(t,mlook=mix((0,-.1,1),(.66,.05,1.55),q),nlook=mix((0,-.1,1),(-.66,.05,1.52),q),mf=dict(sad=.9,brow=.7,smile=-.6,blink=bl(1.0),width=.8),nf=dict(up=.9,brow=1,sad=.6,open=.28 if t>.6 else 0,smile=-.3,blink=bl(.75)),mh=(-.2*q,.12*q,0),nh=(-.2*q,-.12*q,0));P.face(gaze=s.mir.matrix_basis.translation,frown=.4);aim(cam,mix((0,-3.0,1.62),(0,-2.75,1.60),u),(0,.1,1.30),lens=44)
        elif sh in('s12','s12b','s14b'):
            T0=M.Translation((0,0,.76))@Euler((-.72,0,0)).to_matrix().to_4x4()
            if sh=='s12':s.body(t,off=(0,kf(t,(.15,.05),(.75,.0),(1.5,0),(2,.03))),work=.15)
            elif sh=='s12b':s.body(t,off=(kf(t,(.3,-.03),(1.3,.035)),kf(t,(0,.035),(.4,.0))),work=.1)
            else:s.body(t,off=(.02*math.sin(t*3),.01*math.sin(t*4.1)),work=1.2,curl=.9+.12*math.sin(t*5))
            s.crew(t,mir=(-.44,-.30,1.24));P.face(gaze=T0@V((-.05,-.15,.07)),frown=.6)
            c={'s12':((.34,-1.02,1.46),(.24,-.84,1.38)),'s12b':((.30,-.88,1.36),(.17,-.74,1.28)),'s14b':((.10,-1.02,1.50),(.02,-.84,1.42))}[sh];aim(cam,mix(*c,u),(-.03,-.10,.985),lens=52,dof=(-.05,-.14,.95),fstop=5)
        elif sh in('s13','s13b'):
            mv=.055*math.sin(t*2.6);s.body(t,(.62,0,0),off=(mv-.01,.03),work=0);H=P.Mh.translation;hd=P.hand[0].e.matrix_basis.translation
            if sh=='s13':M0=V((-.06,-.52,1.16));C=H+V((.05,-.02,.36));tg=hd+V((0,.03,-.05));n=(C-M0).normalized()+(tg-M0).normalized();s.crew(t,mir=M0,n=n);P.face(gaze=M0,frown=.6);aim(cam,C.lerp(M0,.12*ease(u)),(-.05,-.37,1.03),lens=42)
            else:s.crew(t);P.face(gaze=s.mir.matrix_basis.translation+V((.06*math.sin(t*5),0,0)),frown=.7,sad=.5,up=.6,blink=bl(1.1));aim(cam,mix((.10,-1.05,1.38),(.06,-.90,1.34),u),(-.02,.28,1.22),roll=.05*math.sin(t*2),lens=46)
        elif sh=='s14':
            q=ease((t-.9)/.6);s.body(t,(mix(.6,.25,q),mix(-.14,.10,q),.06*q),work=1.2);s.crew(t);g=mix(tuple(s.mir.matrix_basis.translation),(.5,-1.2,2.0),q);P.face(gaze=V(g),frown=mix(.7,.25,q),blink=max(bl(.9),.30*q+.05*math.sin(t*3)),brow=.3*q);aim(cam,mix((-.16,-1.18,1.42),(-.10,-1.02,1.40),u),(0,.26,1.20),lens=46)
        elif sh in('s15','s15b'):
            if sh=='s15':q=u;s.body(t,(.35+.12*math.sin(t*1.8),.16*math.sin(t*1.3),.14*math.sin(t*1.5)),work=.4);b=.42+.28*math.sin(t*2.4)
            else:q=ease(t/.7);s.body(t,(mix(.40,-.12,q),.12*q,.10*q),work=.05,L=(V((.22,-.10,.90)),V((-.3,-.8,-.15)),V((0,0,-1)),dict(curl=.3)));b=mix(.4,1,ease(t/.6)) if t<1.6 else mix(1,.12,ease((t-1.6)/.35))
            s.crew(t,mf=dict(sad=1,brow=.5,smile=-.6),nf=dict(sad=.9,brow=.7,smile=-.5));P.face(gaze=V((0,-2,1.5)),sad=.8,brow=.2,blink=b);H=P.Mh
            for i,o in enumerate(s.sw):
                x=(-.078,-.03,.02,.066,.10)[i];sl=((t*.18+i*.37)%1);z=.085-.05*sl;o.matrix_basis=H@M.Translation((x,P.fy(x,z)-.003,z));o.scale=(ease(sl*4)*ease((1-sl)*4)+.001,)*3
            aim(cam,mix((.10,-1.12,1.40),(.0,-1.0,1.38),u) if sh=='s15' else mix((.12,-1.45,1.62),(.05,-1.7,1.70),u),(0,.30,1.22) if sh=='s15' else (0,.2,1.12),roll=.10*math.sin(t*1.6) if sh=='s15' else .02,lens=56 if sh=='s15' else 46)
class Room:
    def __init__(s,three=0):
        room();s.win=window((-.95 if not three else 0,1.44,1.70),.8,.9);shelf((.98,1.38,1.35));s.clk=clock((.98,1.44,2.42),.15);s.clk(10.2);s.three=three
        wd=mat('#6A4A33',.7,bump=('noise',18,.3));s.p=surgeon(0)
        if three:s.m=mech(0);s.n=met(0)
        box((.9,.5,.05),wd,loc=(-1.15,.95,.78));[box((.05,.05,.78),wd,loc=(-1.15+x,.95+y,.39)) for x in(-.4,.4) for y in(-.2,.2)]
        s.mir=mirror();place(s.mir,(-.85,.90,1.02),(.25,-1,.25),(.0,0,1)) if not three else None
        light('AREA',(-1.7,-2.4,2.4),(0,0,1.2),120,'#FFDDB2',1.3);light('AREA',(.7,-3.3,1.7),(0,0,1.3),70,'#FFF1DC',1.2);light('AREA',(2.1,-1.2,2.1),(0,0,1.2),34,'#8CCBE0',1.4);light('AREA',(-.95,1.2,1.8),(0,0,1.3),30,'#8CCBE0',.8);light('AREA',(.6,1.2,2.8),(0,0,1.4),30,'#FFFFFF',.8)
        for o in bpy.data.objects:
            if o.type=='LIGHT':o.visible_glossy=not three
    def frame(s,sh,t,d,cam):
        P=s.p;u=t/d;s.win(t,(.3,0,-.4));bl=lambda t0:max(0,1-abs(t-t0)/.10);br=math.sin(t*2)
        if sh=='s04':
            P.pose((0,0,0),yaw=.12*math.sin(t*.8),side=.015*wob(t),head=(.02,kf(t,(.2,-.35),(1.1,0)),.04),L=(V((.13,-.24,1.10+.004*br)),V((-.7,-.1,.35)),V((0,.9,.1)),dict(curl=.8,thumb=.6)),R=None,breath=br);P.face(smile=.65,gaze=mix((-1.5,-2,1.5),(0,-3,1.5),ease((t-.1)/.5)),brow=.25,blink=bl(.4)+bl(2.2));aim(cam,mix((.35,-3.1,1.42),(.12,-2.35,1.46),ease(u)),mix((.0,0,1.12),(0,0,1.28),ease(u)),lens=44)
        elif sh=='s05':
            q=ease((t-.45)/.45);h=lambda sd:(V((sd*.075+.0,-.235-.02*q,1.0-.05*q)),V((-sd*.9,-.05,-.25)),V((0,1,0)),dict(curl=.25+.4*q,thumb=.4))
            z=lambda sd:(mix((sd*.27,-.06,.80),tuple(h(sd)[0]),q),mix((-sd*.05,-.1,-1),tuple(h(sd)[1]),q),mix((-sd,.1,0),(0,1,0),q),h(sd)[3])
            P.pose((0,0,0),lean=.34*q+.02*math.sin(t*9)*q,head=(.12*q,.05,.08*q),L=z(1),R=z(-1),breath=br);P.face(smile=mix(.5,-.8,q),sad=1.0*q,brow=.1,frown=.1*q,blink=max(bl(.4),.45*q),up=0,open=0,gaze=(0,-1.2,.9) if q>.4 else (0,-3,1.5));aim(cam,mix((-.25,-2.6,1.38),(-.10,-2.25,1.34),u),(0,-.05,1.16),lens=44)
        elif sh=='s06':
            q=ease((t-1.35)/.35);P.pose((0,0,0),lean=mix(.22,.06,q),head=(.10-.08*q,.05-.05*q,.05),L=(V((.08,-.235,.97)),V((-.9,-.05,-.25)),V((0,1,0)),dict(curl=.5)),R=(V((-.09,-.25,1.0)),V((.9,-.05,-.2)),V((0,1,0)),dict(curl=.45)),breath=br)
            P.face(smile=-.45,sad=.7,frown=.2*(1-q),brow=.2+.8*q,up=q,blink=max(bl(.6),bl(1.35)),gaze=mix((.4,-1.4,.9),(0,-3,1.5),q));aim(cam,mix((.12,-1.55,1.50),(.05,-1.05,1.47),ease(u)),(0,-.08,1.44),lens=48,dof=(0,-.15,1.45),fstop=4)
        elif sh=='s18b':
            q=ease(t/.6);w=lambda i:.12+.62*(.5+.5*math.sin(t*4.2-i))
            f=lambda sd:(V((sd*.115,-.36,1.13+.05*q+.01*math.sin(t*2+sd))),V((-sd*.12,-.25,1)),V((-sd*.15,1,.2)),dict(curl=w(sd*.6),thumb=.5*w(1),spread=.25,index=w(sd*.6+.9)))
            P.pose((0,0,0),head=(mix(.34,.08,ease((t-1.8)/.7)),0,.03),lean=.03,L=f(1),R=f(-1),elbow=(V((.8,-.1,-1)),V((-.8,-.1,-1))),breath=br);P.face(smile=mix(.25,.9,ease((t-1.9)/.6)),brow=.35,gaze=(0,-.36,1.2) if t<1.9 else (0,-3,1.5),blink=bl(1.85));aim(cam,mix((0,-1.35,1.34),(0,-1.75,1.42),ease(u)),(0,-.1,1.30),lens=46)
        elif sh in('s17','s19'):
            e=sh=='s19';q=ease((t-.15)/.5);wv=math.sin(t*9)*.18*q
            P.pose((0,0,0),head=(.0,0,.04*math.sin(t*2)),side=.02*math.sin(t*2),L=None,R=grip((-.135,-.34,1.05),(.1,.1,1),(-.22,-.1,.95),-1) if e else None,breath=br)
            if e:(lambda a_:place(s.mir,V((-.135,-.34,1.05))+a_*.235,(.12,-1,.12),a_))(V((.1,.1,1)).normalized())
            else:place(s.mir,(-1.0,.9,1.02),(.4,-1,.2),(0,0,1))
            sl=math.sin(t*3)*.02;hop=abs(math.sin(t*5))*.012
            s.m.pose((-.50,.16,hop),yaw=.22,side=.03+sl,head=(0,.05,.08),L=(V((-.17,.0,1.30)),V((.9,-.35,-.25)),V((-.1,.1,-1)),dict(curl=.45)),R=(V((-.70,-.12,1.40+.02*q)),V((-.2+wv,-.1,1)),V((.1,-1,.1)),dict(curl=.12,thumb=.1,spread=.2)) if e else None,breath=br)
            s.n.pose((.50,.16,abs(math.sin(t*5+1))*.012),yaw=-.22,side=-.03+sl,head=(0,-.05,-.08),R=(V((.17,.0,1.31)),V((-.9,-.35,-.25)),V((.1,.1,-1)),dict(curl=.45)),L=(V((.70,-.12,1.43+.02*q)),V((.2-wv,-.1,1)),V((-.1,-1,.1)),dict(curl=.12,thumb=.1,spread=.2)) if e else None,breath=br)
            g=(0,-3,1.5);P.face(smile=1,brow=.4,gaze=g,blink=bl(.7));s.m.face(smile=.9,brow=.3,gaze=g if e else (0,-.3,1.5),blink=bl(1.1));s.n.face(smile=1,brow=.25,open=0,gaze=g if e else (0,-.3,1.5),blink=bl(.5))
            aim(cam,mix((0,-3.5,1.45),(0,-3.38,1.43),ease(u)) if e else mix((.5,-3.5,1.5),(.15,-3.1,1.45),ease(u)),(0,0,1.02 if e else 1.12),lens=38 if e else 42)
class Ext:
    def __init__(s):
        W=bpy.context.scene.world.node_tree.nodes['Background'];W.inputs[0].default_value=lin('#2C5C7A');W.inputs[1].default_value=.55
        sn=mat('#DDEBF0',.8,bump=('noise',3,.3));n=90;bm=bmesh.new();h=lambda x,y:.35*noise.noise(V((x*.16,y*.16,0)))+.10*noise.noise(V((x*.6,y*.6,3)))+max(0,(y-14)*.16)*(1+.8*noise.noise(V((x*.12,1,5))));s.h=h
        G=[[bm.verts.new((-30+60*i/n,-10+60*j/n,h(-30+60*i/n,-10+60*j/n))) for i in range(n+1)] for j in range(n+1)]
        for j in range(n):
            for i in range(n):bm.faces.new((G[j][i],G[j][i+1],G[j+1][i+1],G[j+1][i]))
        frombm(bm,sn,sub=1);wm=mat('#FFD98A',1,emit=5);s.g1=empty()
        def hut(x,y,w,d_,hh,c,rz):
            e=empty(s.g1,(x,y,h(x,y)+.45),(0,0,rz));box((w,d_,hh),mat(c,.7,bump=('noise',4,.2)),par=e,loc=(0,0,hh/2),bev=.08);box((w+.25,d_+.25,.16),mat('#1F4048',.7),par=e,loc=(0,0,hh+.05),bev=.05)
            ball((w*.55,d_*.56,.26),sn,24,par=e,loc=(0,0,hh+.12));[box((.16,.16,1.),mat('#22363B',.7),par=e,loc=(sx*w*.4,sy*d_*.4,-.4)) for sx in(-1,1) for sy in(-1,1)]
            k=int(w//1.1)
            for i in range(k):u=-w/2+(i+.5)*w/k;box((.56,.05,.5),mat(CR,.6),par=e,loc=(u,-d_/2-.01,hh*.55),bev=.03);box((.42,.06,.37),wm,par=e,loc=(u,-d_/2-.03,hh*.55),bev=.02)
            for i in range(9):ball((w/12,.16,.14),sn,14,par=e,loc=(-w/2+i*w/8,-d_/2-.06,hh+.12))
        hut(-1.9,6.2,3.4,2.4,1.7,'#3E7C83',.18);hut(2.2,8.4,3.6,2.4,1.6,'#C9BE9F',-.22);hut(-.4,12,3,2,1.6,'#54848A',.05)
        k=mat('#26383D',.6);ax,ay=1.0,5.2;z=h(ax,ay);cyl(.05,5.2,k,.025,loc=(ax,ay,z+2.6),par=s.g1);[capsule((ax-.6+.12*i,ay,z+3.4+.5*i),(ax+.6-.12*i,ay,z+3.4+.5*i),.018,k,par=s.g1) for i in range(4)];[capsule((ax,ay,z+4.6),(ax+dx,ay+dy,h(ax+dx,ay+dy)),.008,k,par=s.g1) for dx,dy in((1.6,.6),(-1.3,.9),(.2,-1.6))]
        ball(.06,mat('#FFE9B0',1,emit=14),12,loc=(ax,ay,z+5.22),par=s.g1);[box((.1,.1,1.2),k,loc=(x,3.4+.3*abs(x),h(x,3.4)+.5),par=s.g1) for x in()]
        # самолёт, занесённый снегом
        s.g2=empty(None,(.3,3.2,.30),(0,.05,-.95));e=s.g2;wh=mat('#D9D6C8',.45);tl=mat('#2F6C74',.5);gl=mat('#0E2730',.1)
        ball((.62,2.9,.66),wh,40,shape=lambda p:(p.x*(1-.55*max(0,p.y)),p.y,p.z*(1-.45*max(0,p.y))+.12*max(0,p.y)),par=e,loc=(0,0,.75));box((7.6,1.05,.13),wh,par=e,loc=(0,-.45,1.38),bev=.06);box((2.4,.6,.09),wh,par=e,loc=(0,2.55,1.05),bev=.04);box((.09,.8,1.25),tl,par=e,loc=(0,2.6,1.55),bev=.04,rot=(-.18,0,0))
        box((1.27,3.6,.13),tl,par=e,loc=(0,-.1,.74),bev=.06,scale=(1,.8,1))
        for x in(-.27,.27):box((.46,.34,.30),gl,par=e,loc=(x*1.05,-2.02,1.10),bev=.10,rot=(.55,0,x*.9))
        for sx in(-1,1):
            ball((.27,.62,.27),tl,24,par=e,loc=(sx*1.75,-.95,1.22));[box((.09,.035,1.25),k,par=e,loc=(sx*1.75,-1.58,1.22),rot=(0,a_+sx*.4,0),bev=.015) for a_ in(.3,.3+pi/2)];ball((.08,.12,.08),wh,14,par=e,loc=(sx*1.75,-1.6,1.22))
            for i in range(6):ball((.42,.5,.13),sn,18,par=e,loc=(sx*(.6+i*.6),-.45,1.46))
        for x,y,a_,b,c in((-1.5,.9,1.6,1.0,.62),(1.3,1.0,1.8,1.2,.7),(.2,-2.0,1.5,1.0,.55),(-.3,1.8,1.4,1.6,.6),(2.6,-.2,1.5,.9,.42)):ball((a_,b,c),sn,32,par=e,loc=(x,y,-.30))
        ball((.5,1.6,.16),sn,20,par=e,loc=(0,.2,1.42))
        light('SUN',(-6,-4,7),(0,6,0),1.5,'#A9D4F2',.2);light('AREA',(5,1,5),(0,5,1),260,'#BFE3F5',4)
        s.f=flakes(420,((-4.5,4.5),(-2,8),(-.3,6)),.014,2)
    def frame(s,sh,t,d,cam):
        u=t/d;storm=sh=='s07';show(s.g1,not storm);show(s.g2,storm)
        if storm:
            s.f(t+3,(9,-1.5,-3.2),9);aim(cam,mix((-1.4,-3.6,1.25),(-1.0,-3.1,1.15),u)+V((.03*wob(t,1,3),0,.03*wob(t,2,3))) if 0 else V(mix((-1.6,-6.3,1.9),(-1.2,-5.4,1.7),u))+V((.02*wob(t,1,4),0,.02*wob(t,2,4))),(.1,3.2,1.45),roll=.015*wob(t,5,3),lens=36)
        else:s.f(t,(1.3,0,-.9));aim(cam,mix((1.2,-5.6,3.0),(.2,-3.2,1.9),ease(u)),mix((0,7,2.3),(-.2,6.5,1.75),ease(u)),lens=36)
class Anat:
    def __init__(s):
        box((8,.1,8),mat('#173C44',.9),loc=(0,2.2,1));sk='#D98F84';c=mat(sk,.35,sss=.2);s.e=empty()
        P=[(-.50,-.62),(-.52,-.40),(-.53,-.12),(-.52,.18),(-.48,.42),(-.30,.50),(0,.44),(.30,.50),(.50,.42),(.54,.15),(.53,-.15),(.50,-.42),(.32,-.62),(.12,-.66),(.02,-.86)]
        pts=[];n=74
        def at(q):
            q=q*(len(P)-1);i=min(int(q),len(P)-2);f=q-i;g=lambda k:V(P[max(0,min(len(P)-1,k))]);p0,p1,p2,p3=g(i-1),g(i),g(i+1),g(i+2);return .5*((2*p1)+(p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f*f+(3*p1-p0-3*p2+p3)*f**3)
        for i in range(n):q=at(i/(n-1));pts.append((q.x,0,q.y))
        tube(pts,.125,c,rad=[(1+.16*math.cos(i*pi/2.0))*(1.12-.35*i/n)*min(1,.5+.14*min(i,n-1-i)) for i in range(n)],par=s.e)
        c2=mat('#E8AD95',.4,sss=.2);R=[]
        for r in range(5):
            for i in range(9):x=(-.33+.66*i/8)*(1 if r%2 else -1)*(1-.12*(r==4));R.append((x,-.02+.05*math.sin(i*2+r),.27-r*.155+.02*math.sin(i*1.9)))
        tube(R,.074,c2,par=s.e);ball((.135,.135,.12),c,28,par=s.e,loc=(-.50,0,-.66));ball(.085,c,20,par=s.e,loc=(.02,0,-.86));s.a=empty(s.e,(-.47,-.07,-.73));s.am=mat('#C8322E',.3,emit=.25);s.ap=[ball((.052,.052,.052),s.am,24,par=s.a) for _ in range(19)];s.lt=light('POINT',(-.42,-.5,-.95),(0,0,0),6,'#FF6A5A',.08)
        s.b=ball((1.02,.55,1.3),mat('#2C626B',.9,alpha=.16),48,loc=(0,.12,-.08),shape=lambda p:(p.x*(1-.12*math.cos(p.z*3)),p.y,p.z),par=s.e)
        light('AREA',(-2,-3,2.4),(0,0,0),150,'#FFE2BD',1.4);light('AREA',(2.6,-1.5,1),(0,0,0),70,'#8FD0E0',1.6);light('AREA',(0,1.6,2.6),(0,0,0),70,'#FFFFFF',1)
    def frame(s,sh,t,d,cam):
        u=t/d;q=ease((t-.8)/.9);pu=.5+.5*math.sin(t*(7+5*q));sw=1+.55*q+.16*pu*(.4+q)
        for i,o in enumerate(s.ap):
            f=i/18;o.location=(.02+.07*math.sin(f*2.2),-.05*f,-.03-.26*f);o.scale=(sw*(.82+.5*f*q),)*3
        s.am.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.12+.55*pu*q+.1*q;s.lt.data.energy=2+9*pu*q;s.e.rotation_euler=(0,0,.16*math.sin(t*.9-.6))
        aim(cam,mix((.12,-4.7,.05),(-.34,-2.35,-.62),ease(u*1.15)),mix((0,0,-.12),(-.40,0,-.80),ease(u*1.15)),lens=46)
class Clock:
    def __init__(s):
        room();s.c=clock((0,1.40,1.75),.36);s.win=window((-.95,1.44,1.45),.7,.9);shelf((1.05,1.38,1.1));light('AREA',(-1.3,-1.2,2.7),(0,1.4,1.7),48,'#FFDDB2',.7);light('AREA',(1.6,-.6,1.6),(0,1.4,1.6),16,'#8CCBE0',1);s.l=light('SPOT',(1.2,-.2,1.0),(0,1.4,1.75),40,'#FFE7BE',.1,spot=1.2)
    def frame(s,sh,t,d,cam):
        u=t/d;s.win(t*3,(.4,0,-.5));s.c(kf(t,(.1,2.0),(d-.9,3.83)));aim(cam,mix((.12,-.9,1.78),(0,-.25,1.76),ease(u)),(0,1.4,1.73),lens=44,roll=.02*math.sin(t))
class Table:
    """Зеркало на столе: в нём отражается врач"""
    def __init__(s):
        room();wd=mat('#6A4A33',.6,bump=('noise',18,.3),var=.1);box((1.5,.8,.06),wd,loc=(0,-.62,.80),bev=.02);s.p=surgeon(0);s.mir=mirror();st=mat('#C9D3D6',.22,1)
        [capsule((.22+.05*i,-.75,.837),(.24+.05*i,-.58,.837),.005,st) for i in range(3)];cyl(.04,.14,mat('#7FB7B2',.2),loc=(-.34,-.50,.90),bev=.012);cyl(.022,.03,mat('#33474C',.5),loc=(-.34,-.50,.985))
        light('AREA',(-1.7,-2.0,2.6),(0,-.3,1.2),70,'#FFDDB2',1.2);light('AREA',(2.1,-1.2,2.1),(0,0,1.2),30,'#8CCBE0',1.4);light('AREA',(.6,1.2,2.8),(0,0,1.4),26,'#FFFFFF',.8)
        for o in bpy.data.objects:
            if o.type=='LIGHT':o.visible_glossy=False
        light('AREA',(.9,-2.6,1.7),(0,0,1.4),40,'#FFF1DC',1.).visible_glossy=False
    def pre(s,t,u):
        s.C=mix((.42,-.10,1.50),(.36,-.16,1.47),ease(u));M0=V((0,-.66,1.13));n=(V(s.C)-M0).normalized()+(V((0,-.40,1.50))-M0).normalized();m=place(s.mir,M0,n,(0,0,1));s.gp=m@V((0,-.235,-.004));s.ax=m.to_3x3()@V((0,1,0))
    def frame(s,sh,t,d,cam):
        u=t/d;P=s.p;M0=V((0,-.66,1.13));br=math.sin(t*2);bl=max(0,1-abs(t-1.0)/.1)
        s.pre(t,u);P.pose((0,-.16,0),lean=.10,head=(.10,.06*math.sin(t*1.6),.05*math.sin(t*1.3)),R=(V((-.27,-.42,.86)),V((.1,-1,-.05)),V((0,0,-1)),dict(curl=.15)),L=grip(s.gp,s.ax,(.30,-.30,.90),1),elbow=(V((1,.2,-.3)),V((-1,.2,-.3))),breath=br);H=P.Mh.translation
        C=s.C;P.face(smile=.35,brow=.3,gaze=M0,blink=bl);aim(cam,C,M0+V((0,0,-.03)),lens=42,dof=(V(C)-M0).length+(H-M0).length*.8,fstop=6)
SETS=dict(op=Op,room=Room,room3=lambda:Room(1),ext=Ext,anat=Anat,clock=Clock,table=Table)
if __name__=='__main__':
    mode,out=sys.argv[1:3];want=sys.argv[3:] or [x[0] for x in S];os.makedirs(out,exist_ok=True);cur=None
    for g in dict.fromkeys(x[3] for x in S):
        sh=[x for x in S if x[3]==g and x[0] in want]
        if not sh:continue
        sc=reset(*((324,576,8) if mode=='still' else (int(os.environ.get('W','648')),int(os.environ.get('W','648'))*16//9,int(os.environ.get('SPP','8')))),world='#1B4048',strength=.35);sc.cycles.use_adaptive_sampling=False;cam=camera();cs=SETS[g]()
        for n,b,e,_ in sh:
            F=range(math.ceil(b*FPS),math.ceil(e*FPS));t0=time.time()
            if mode=='still':F=[F[int(len(F)*q)] for q in map(float,os.environ.get('Q','.55').split(','))]
            for f in F:
                p=f'{out}/{n}_{f:05d}.jpg' if mode=='still' else f'{out}/{f:05d}.jpg'
                if mode!='still' and f%int(os.environ.get('STEP','1')):continue
                if mode!='still' and os.path.exists(p):continue
                cam.data.dof.use_dof=False;cs.frame(n,f/FPS-b,e-b,cam);sc.render.filepath=p+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p+'.tmp.jpg',p)
            print('SHOT',n,len(F),round(time.time()-t0,1),flush=True)
