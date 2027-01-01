"""Ролик 08 «Почему офицер не поверил компьютеру» (Петров, 1983).  python film.py still|render OUT [план…]"""
import sys,os,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
FPS=24;TOTAL=57.4
B=[('p01',0),('p02',3.36),('p03',5.06),('p04',7.54),('p05',9.96),('p06',12.46),('p07',13.98),('p08',15.46),('p09',16.88),('p10',18.0),('p11',21.36),('p12',23.66),('p13',26.06),('p14',27.95),('p15',30.14),('p16',31.84),('p17',33.34),('p18',36.14),('p19',37.42),('p20',40.64),('p21',42.48),('p22',44.38),('p23',45.6),
('p24',47.26),('p25',49.02),('p26',51.88),('p27',53.52),('p28',55.86)]
S=[(n,b,B[i+1][1] if i+1<len(B) else TOTAL) for i,(n,b) in enumerate(B)]
OR='#FF4A1C';G={};PEO={}
def grp(name,f):
    a=set(bpy.data.objects);r=f();G[name]=G.get(name,[])+[o for o in bpy.data.objects if o not in a];return r
def vis(*on):
    for k,L in G.items():
        for o in L:o.hide_render=k not in on
    for k,P in PEO.items():P.on=k in on
Rz=lambda a:M.Rotation(a,4,'Z')
def PP(P,root,yaw=0,L=None,R=None,elbow=(None,None),**k):
    if not P.on:return
    m=M.Translation(root)@Rz(yaw);r=m.to_3x3();f=lambda h:None if h is None else (m@V(h[0]),r@V(h[1]),r@V(h[2]),h[3])
    P.pose(root,yaw=yaw,L=f(L),R=f(R),elbow=tuple(None if e is None else r@V(e) for e in elbow),**k)
def walkfeet(root,yaw,ph,st=.2,z=.05):
    m=M.Translation(root)@Rz(yaw);return [m@V((sd*.10,-st*math.sin(ph+a),z+.08*max(0,math.cos(ph+a)))) for sd,a in((-1,pi),(1,0))]

def dup(o,par=None,loc=(0,0,0),rot=(0,0,0),sc=(1,1,1)):
    c=o.copy();c.parent=None;c.matrix_parent_inverse=M.Identity(4);link(c,par,loc,rot,sc);return c
YH=pi/2
_mx=mix
def mix(a,b,t):
    r=_mx(a,b,t);return r if isinstance(r,(int,float)) else V(r)
CR='#D8243E'
class World:
    def __init__(s):
        s.W=bpy.context.scene.world.node_tree.nodes['Background'];s.sun=light('SUN',(0,0,5),(0,0,0),3,'#FFFFFF',.02);s.key=light('AREA',(0,-3,3),(0,0,1),100,'#FFFFFF',1.2);s.rim=light('AREA',(0,3,3),(0,0,1),100,'#A7DCEA',1.2);s.key.visible_glossy=s.rim.visible_glossy=False
        R=random.Random(8);ft=D+'/../engine/fonts/RubikBlack.ttf';pn=mat('#5C6B6A',.6,var=.05);pd_=mat('#37454A',.6);dk=mat('#20282C',.5);al=mat('#B9C2C6',.35,.7);steel=mat('#6A757A',.4,.8);led=mat('#7FE0C0',.4,emit=2.2);lw=mat('#FFE7B0',.4,emit=2.2);lr=mat(CR,.4,emit=3);wd=mat('#8A6242',.6,bump=('noise',18,.35),var=.12)
        gold=mat('#E2C25E',.35,.6);un='#66744E'
        def uni(big=False,**k):
            P=Person(cloth=un,pants='#47523A',knit=False,**k);box((.05,.012,.20),mat('#2E3A30',.6),par=P.tor,loc=(0,-.130,.335),rot=(-.05,0,0),bev=.004);box((.06,.018,.035),mat('#2E3A30',.6),par=P.tor,loc=(0,-.118,.455),bev=.008)
            for sd in(-1,1):
                box((.062,.11,.014),mat('#4A5638' if not big else '#C9A84E',.6),par=P.tor,loc=(sd*.150,.0,.450),rot=(0,sd*.38,0),bev=.005);[ball((.008,.008,.004),gold if not big else mat('#FFF1B8',.3,.5),10,par=P.tor,loc=(sd*.152+x,-.02+.02*j,.459)) for j in range(2) for x in((-.012,.012) if big else(0,))]
                box((.045,.012,.20),mat('#5A6844',.85),par=P.tor,loc=(sd*.052,-.128,.37),rot=(-.05,0,sd*.0+0),bev=.005);box((.07,.010,.05),mat('#5A6844',.85),par=P.tor,loc=(sd*.090,-.130,.24),bev=.005)
            [ball((.009,.005,.009),gold,10,par=P.tor,loc=(0,-.128+.004*i,.05+.06*i)) for i in range(3)]
            if big:[box((.022,.006,.014),mat(c,.5),par=P.tor,loc=(.075+.025*i,-.131,.315),bev=.002) for i,c in enumerate((CR,'#E2C25E','#5A8AC0'))]
            else:
                torus(.158,.010,dk,par=P.head,loc=(0,.012,.03),rot=(0,pi/2,pi/2),scale=(1.18,1,1));[ball((.022,.038,.045),dk,16,par=P.head,loc=(sd*.158,.008,-.002)) for sd in(-1,1)]
            return P
        s.K=grp('K',lambda:uni(True,hair='#7A6A54',style='side',eye='#4A86A8',nose=1.12,jaw=.22,face=(1.02,1,1.02),width=1.06,brow=1.15))
        s.O1=grp('O1',lambda:uni(hair='#2A1C14',style='short',skin='warm',eye='#5A4630',nose=1.2,jaw=.1,face=(1.06,1,.96),width=1.14,brow=1.3));s.O2=grp('O2',lambda:uni(hair='#B98A52',style='short',skin='pale',eye='#5A8A6A',nose=.95,jaw=.45,face=(.94,1,1.05),width=.92,h=1.02));s.O3=grp('O3',lambda:uni(hair='#4A3626',style='side',glasses=True,nose=1.05,jaw=.3,width=1.0))
        PEO.update(K=s.K,O1=s.O1,O2=s.O2,O3=s.O3)
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face);P.on=True;P.pose()
        # зал: экран у y=−6 (смотрит к +Y), люди лицом к −Y
        def room():
            w=mat('#6E8084',.85);box((9,.1,4.6),w,loc=(0,4.3,2.3),bev=0);[box((.1,11,4.6),w,loc=(x,-1,2.3),bev=0) for x in(-4.4,4.4)];box((9,11,.1),mat('#3E4C50',.7),loc=(0,-1,-.05),bev=0);box((9,11,.1),mat('#54646A',.9),loc=(0,-1,4.6),bev=0);box((9,.1,4.6),w,loc=(0,-6.3,2.3),bev=0)
            for x in(-2.4,0,2.4):box((.5,8,.06),mat('#DDF2F0',.5,emit=.9),loc=(x,-1,4.5),bev=.01)
            # шкафы ЭВМ сзади
            for i in range(9):
                x=-3.9+.975*i;box((.92,.6,2.5),pn if i%2 else pd_,loc=(x,3.9,1.25),bev=.02)
                if i%3==1:
                    for z in(2.0,1.35):q=empty(None,(x,3.575,z));cyl(.25,.03,mat('#2A3236',.3),par=q,rot=(pi/2,0,0));torus(.25,.014,al,par=q,rot=(pi/2,0,0));[box((.05,.035,.30),al,par=q,rot=(0,a,0),loc=(.10*math.sin(a),-.006,.10*math.cos(a)),bev=.005) for a in(0,2.09,4.19)];s.reel.append(q)
                else:
                    for j in range(5):
                        for k in range(6):cyl(.022,.02,(led,lw,dk,dk,led,lr if (j+k)%7==0 else dk)[(i*2+j*5+k*3)%6],loc=(x-.3+.12*k,3.59,1.1+.22*j),rot=(pi/2,0,0),bev=0,seg=12)
        s.reel=[];grp('room',room)
        def console(x,y,big=0):
            e=empty(None,(x,y,0));box((1.5,.55,.74),pn,par=e,loc=(0,-.80,.37),bev=.03);box((1.5,.62,.05),pd_,par=e,loc=(0,-.72,.765),rot=(0,0,0),bev=.015);box((1.5,.10,.24),pn,par=e,loc=(0,-1.02,.88),bev=.02)
            [cyl(.016,.014,(led,lw,lr,dk,al)[(i*3+j*2)%5],par=e,loc=(-.62+.075*i,-.62-.07*j,.797),bev=.002,seg=14) for i in range(18) for j in range(3) if not(.20<-.62+.075*i<.66) and not(big and abs(-.62+.075*i)<.10)]
            [(box((.24,.03,.16),mat('#0E2A2E',.2),par=e,loc=(xx,-.965,.885),bev=.01),[box((.16-.03*(k%3),.004,.008),led,par=e,loc=(xx-.01,-.948,.93-.025*k),bev=0) for k in range(4)]) for xx in(-.5,-.17,.17,.5)]
            box((.50,.50,.08),mat('#3A4A50',.8),par=e,loc=(0,.06,.46),bev=.03);box((.48,.08,.55),mat('#3A4A50',.8),par=e,loc=(0,.30,.80),bev=.03);cyl(.04,.42,steel,par=e,loc=(0,.06,.22));cyl(.24,.05,dk,par=e,loc=(0,.06,.03));return e
        grp('room',lambda:[console(0,0,1),console(-1.95,.5),console(1.95,.5),console(-1.05,-2.3)])
        # телефон на пульте Петрова
        ph=mat('#B8BFAF',.4)
        grp('room',lambda:(box((.19,.20,.07),ph,loc=(.44,-.66,.825),bev=.02),cyl(.055,.012,dk,loc=(.44,-.62,.867)),[cyl(.009,.006,ph,loc=(.44+.036*math.cos(a),-.62+.036*math.sin(a),.876),bev=0,seg=10) for a in[.6*i for i in range(9)]]))
        s.tube=grp('room',lambda:(lambda e:(capsule((0,0,-.085),(0,0,.085),.015,ph,par=e),[cyl(.030,.026,ph,par=e,loc=(0,-.018,z),rot=(pi/2,0,0)) for z in(-.095,.095)],e)[-1])(empty()));s.cord=grp('room',lambda:tube([(0,0,0)]*6,.006,dk))
        # большой экран
        sc_=mat('#0C2733',.5,emit=.35);ln=mat('#2F7C86',.5,emit=1.0);dt=mat('#58B7B0',.5,emit=1.1)
        def screen():
            box((7.6,.12,4.0),pd_,loc=(0,-6.15,2.45),bev=.05);s.scm=mat('#0C2733',.5,emit=.351);box((7.2,.02,3.6),s.scm,loc=(0,-6.08,2.45),bev=0)
            for i in range(13):box((.006,.006,3.6),ln,loc=(-3.6+.6*i,-6.065,2.45),bev=0)
            for i in range(7):box((7.2,.006,.006),ln,loc=(0,-6.065,.65+.6*i),bev=0)
            d=box((.055,.006,.055),dt,loc=(0,-300,0),bev=0);T_=[((2.3,1.55),1.15,.62),((1.5,2.0),.6,.35),((-2.1,1.55),1.2,.60),((-1.2,1.95),.7,.35),((-2.9,1.1),.4,.3),((.1,1.25),.5,.25)]
            for i in range(90):
                for j in range(26):
                    x,z=-3.5+.08*i,.75+.08*j
                    if any(((x-c[0])/a)**2+((z-c[1])/b)**2<1+.25*math.sin(x*7)+.2*math.sin(z*11) for c,a,b in T_):dup(d,None,(x,-6.062,z))
        grp('room',screen)
        im=mat(OR,.5,emit=1.5)
        def icon(m,par):
            e=empty(par);pr=[(0,.50),(.055,.40),(.075,.28),(.075,-.20),(.17,-.40),(.17,-.46),(.055,-.38),(-.055,-.38),(-.17,-.46),(-.17,-.40),(-.075,-.20),(-.075,.28),(-.055,.40)];bm=bmesh.new();bm.faces.new([bm.verts.new((x,0,z)) for x,z in pr]);o=frombm(bm,m,smooth=False,par=e);o.modifiers.new('s','SOLIDIFY').thickness=.03
            bm=bmesh.new();bm.faces.new([bm.verts.new((x,0,z)) for x,z in((-.05,-.42),(.05,-.42),(.0,-.66))]);frombm(bm,mat('#FFD27A',.5,emit=2.4),smooth=False,par=e).modifiers.new('s','SOLIDIFY').thickness=.03;return e
        s.ic=[grp('ic%d'%i,lambda:icon(im,None)) for i in range(5)];[setattr(e,'location',(1.10-.55*i,-6.03,2.95)) for i,e in enumerate(s.ic)]
        def many():
            o=icon(im,None);ch=list(o.children)
            for i in range(17):
                for j in range(8):e=empty(None,(-3.36+.42*i,-6.03,.95+.44*j));e.scale=(.40,)*3;[dup(c,e) for c in ch];s.mn.append(e)
            [setattr(c,'location',(0,-300,0)) for c in ch]
        s.mn=[];grp('many',many)
        tm=mat(CR,.5,emit=1.9);sgn=lambda g,t,z,sz:grp(g,lambda:text(t,sz,tm,font=ft,loc=(0,-6.03,z),rot=(pi/2,0,pi)))
        sgn('pusk','ПУСК',2.0,.86);sgn('att','РАКЕТНОЕ',2.18,.46);sgn('att','НАПАДЕНИЕ',1.68,.46)
        grp('pusk',lambda:[box(sz,tm,loc=(x,-6.03,z),bev=0) for sz,x,z in(((3.3,.02,.05),0,2.48),((3.3,.02,.05),0,1.52))])
        pl=mat('#2A0810',.6,emit=.3);grp('pusk',lambda:box((3.3,.02,.96),pl,loc=(0,-6.05,2.0),bev=0));grp('att',lambda:box((3.3,.02,1.10),pl,loc=(0,-6.05,1.93),bev=0))
        # сирена над экраном и на стене
        def siren(p):
            e=empty(None,p);cyl(.11,.05,dk,par=e);ball((.095,.095,.13),mat('#E0304A',.15,emit=1.4,alpha=.75),24,shape=lambda q:(q.x,q.y,max(q.z,-.1)),par=e,loc=(0,0,.04));r=empty(e,(0,0,.08));box((.10,.02,.09),al,par=r,loc=(0,.03,0),bev=.005)
            for k in(0,1):l=light('SPOT',(0,0,0),(0,-1,0),260,'#FF2A48',.05,spot=1.25);l.parent=r;l.rotation_euler=(pi/2,0,k*pi)
            return r
        s.sr=grp('siren',lambda:[siren((-1.15,-5.95,4.55-.22)),siren((3.0,3.5,3.2))]);s.sbig=grp('sbig',lambda:siren((0,0,1.5)));grp('sbig',lambda:(box((4,.1,4),mat('#6E8084',.85),loc=(0,.5,1.5),bev=0),box((.35,.5,.06),pd_,loc=(0,.22,1.46),bev=.01)))
        # часы
        def clock():
            e=empty(None,(0,4.2,3.3),(0,0,0));cyl(.42,.05,dk,par=e,rot=(pi/2,0,0));cyl(.385,.055,mat('#EEF1E6',.5),par=e,rot=(pi/2,0,0));torus(.40,.022,al,par=e,loc=(0,-.03,0),rot=(pi/2,0,0))
            [box((.012 if i%5 else .022,.006,.03 if i%5 else .07),dk,par=e,loc=(.335*math.sin(i*pi/30),-.031,.335*math.cos(i*pi/30)),rot=(0,i*pi/30,0),bev=0) for i in range(60)]
            out=[]
            for l,w,m,y in((.19,.028,dk,-.036),(.28,.020,dk,-.042),(.32,.008,lr,-.048)):h=empty(e,(0,y,0));box((w,.005,l),m,par=h,loc=(0,0,l/2-.03),bev=0);out.append(h)
            cyl(.022,.02,lr,par=e,loc=(0,-.05,0),rot=(pi/2,0,0));return out
        s.hd=grp('clock',clock)
        # радар
        def radar():
            e=empty(None,(0,-20,1.4));box((2.2,.1,2.9),pd_,par=e,loc=(0,.08,0),bev=.03);cyl(.80,.06,mat('#06241C',.3,emit=.3),par=e,rot=(pi/2,0,0));torus(.83,.05,al,par=e,loc=(0,-.03,0),rot=(pi/2,0,0));g=mat('#3FBF86',.5,emit=1.3);[torus(r,.004,g,par=e,loc=(0,-.033,0),rot=(pi/2,0,0)) for r in(.2,.4,.6,.78)];[box((1.56,.004,.006),g,par=e,loc=(0,-.033,0),rot=(0,a,0),bev=0) for a in(0,pi/2,pi/4,-pi/4)]
            sw=empty(e,(0,-.036,0))
            for i in range(26):
                a,b=i*.035,(i+1)*.035;bm=bmesh.new();bm.faces.new([bm.verts.new(p) for p in((0,0,0),(.78*math.sin(-a),0,.78*math.cos(a)),(.78*math.sin(-b),0,.78*math.cos(b)))]);frombm(bm,mat('#5CF0A8',.5,emit=1.8,alpha=.62*(1-i/26)),smooth=False,par=sw)
            [cyl(.05,.05,(al,dk)[i%2],par=e,loc=(-.75+.3*i,0,-1.12),rot=(pi/2,0,0)) for i in range(6)];[box((.16,.03,.05),(led,lw)[i%2],par=e,loc=(-.7+.28*i,0,1.13),bev=.005) for i in range(6)];return sw
        s.sw=grp('radar',radar)
        # снаружи: ночь, лес, антенны
        def outside():
            g=mat('#39503E',.97,bump=('noise',3,.6),var=.15);bm=bmesh.new();xs=[-60+2*i for i in range(61)];V_=[[bm.verts.new((x,y,.35*math.sin(x*.2)*math.cos(y*.23)+6*ease((-y-25)/30))) for x in xs] for y in xs]
            for a,b in zip(V_,V_[1:]):
                for i in range(60):bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
            frombm(bm,g,loc=(0,0,-.4));pm=[mat(c,.95,bump=('noise',6,.8)) for c in('#2E5A48','#37664F')]
            def pine(k):e=empty();cyl(.13,1.2,wd,par=e,loc=(0,0,.5));[loft([(0,1.25-.28*i,1.25-.28*i),(.12,1.15-.28*i,1.15-.28*i),(1.5,.05,.05)],pm[k%2],seg=14,par=e,loc=(0,0,.9+.85*i)) for i in range(4)];return e
            P0=[pine(0),pine(1)]
            for i in range(95):
                x,y=R.uniform(-32,32),R.uniform(-38,-9);
                if abs(x)<6 and y>-16:continue
                e=empty(None,(x,y,-.3+6*ease((-y-25)/30)),(0,0,R.random()*6));e.scale=(R.uniform(.8,1.7),)*3;[dup(c,e,c.location,c.rotation_euler,c.scale) for c in P0[i%2].children]
            for e in P0:e.location=(0,-400,0)
            cn=mat('#8C9690',.9,bump=('noise',5,.4),var=.08);ball((6,4.5,2.6),g,40,loc=(0,-9.5,-.5));box((3.4,2.4,2.6),cn,loc=(0,-6.3,1.1),bev=.08);box((1.5,.1,2.0),steel,loc=(0,-5.07,.95),bev=.03);box((1.9,.12,.12),mat('#FFE7B0',.4,emit=6),loc=(0,-5.0,2.15),bev=.01);light('AREA',(0,-4.6,2.3),(0,-2,0),60,'#FFE0A0',1);[box((.10,.14,1.9),mat('#E2C25E',.6),loc=(x,-5.04,.95)) for x in(-.85,.85)]
            for x,y,r in((-4.4,-11,2.1),(4.9,-13,2.7)):ball((r,r,r),mat('#E4EAE6',.6,bump=('wave',1.6,.5,'Z')),32,loc=(x,y,r*.6+1.2));cyl(r*.8,2.4,cn,loc=(x,y,.6))
            d=empty(None,(1.9,-8.8,3.1),(0,0,-.5));cyl(.12,2.4,steel,par=d,loc=(0,0,-.6));b=empty(d,(0,0,.8),(.75,0,0));loft([(0,.12,.12),(.10,.55,.55),(.30,1.0,1.0),(.55,1.35,1.35)],mat('#E4EAE6',.5),par=b,cap=False).modifiers.new('s','SOLIDIFY').thickness=.03;[capsule((math.cos(a)*1.2,math.sin(a)*1.2,.5),(0,0,1.35),.02,steel,par=b) for a in(0,2.1,4.2)];ball((.1,.1,.14),steel,12,par=b,loc=(0,0,1.35))
            for i in range(-9,10):
                if abs(i)<2:continue
                capsule((i*1.5,-2.2,-.2),(i*1.5,-2.2,1.7),.035,steel)
            for z in(.3,.7,1.1,1.5):[tube([(k*3.0,-2.2,z),(k*8.2,-2.2,z-.04),(k*13.5,-2.2,z)],.010,steel) for k in(-1,1)]
            return d
        s.dish=grp('out',outside)
        def stars():
            bm=bmesh.new()
            for _ in range(420):a=R.uniform(0,2*pi);z=R.uniform(-1,1);r=math.sqrt(1-z*z);bmesh.ops.create_icosphere(bm,subdivisions=1,radius=R.uniform(.10,.28),matrix=M.Translation((190*r*math.cos(a),190*r*math.sin(a),190*z)))
            return frombm(bm,mat('#FFFFFF',.5,emit=1.7))
        grp('stars',stars);s.moon=grp('moon',lambda:ball((7,7,7),mat('#F4F1DC',.9,emit=1.8),40))
        # коридор вниз: пол к −Y
        def corr():
            w=mat('#7C8C88',.9,bump=('noise',4,.4),var=.08);[box((.2,24,3),w,loc=(x,-10,1.5),bev=0) for x in(-1.5,1.5)];box((3.2,24,.1),mat('#46555A',.6),loc=(0,-10,0),bev=0);box((3.2,24,.1),w,loc=(0,-10,2.9),bev=0)
            for i in range(9):
                y=1-2.5*i;[box((.14,.25,2.9),pn,loc=(x,y,1.45),bev=.02) for x in(-1.36,1.36)];box((2.9,.25,.14),pn,loc=(0,y,2.8),bev=.02)
                if i%2==0:box((.5,.14,.05),mat('#FFF0CC',.4,emit=9),loc=(0,y-1.2,2.82),bev=.01);light('POINT',(0,y-1.2,2.6),(0,0,0),26,'#FFE3B0',.15)
            [tube([(x,2,z),(x,-10,z),(x,-21,z)],.05,(steel,mat('#9A5A50',.5))[i%2]) for i,(x,z) in enumerate(((-1.3,2.45),(-1.3,2.3),(1.3,2.45)))];box((3,.2,3),pd_,loc=(0,-21.6,1.5),bev=0);box((1.3,.1,2.2),mat('#8FD8D0',.5,emit=1.6),loc=(0,-21.45,1.1),bev=0);e=empty(None,(.68,-21.3,1.1),(0,0,1.05));box((1.4,.16,2.3),steel,par=e,loc=(.7,0,0),bev=.04);torus(.25,.03,mat('#C0A050',.5),par=e,loc=(.75,.14,0),rot=(pi/2,0,0))
        grp('corr',corr)
        # космос: Земля радиусом 60, центр (0,0,−63)
        ew=mat('#2F7FA8',.45,var=.0).copy();n=ew.node_tree.nodes;l=ew.node_tree.links;t=n.new('ShaderNodeTexCoord');x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=.055;x.inputs['Detail'].default_value=5;r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.52;r.color_ramp.elements[1].position=.56;r.color_ramp.elements[0].color=lin('#1F6690');r.color_ramp.elements[1].color=lin('#5E8A56');l.new(t.outputs['Object'],x.inputs['Vector']);l.new(x.outputs['Fac'],r.inputs[0]);l.new(r.outputs[0],n['Principled BSDF'].inputs['Base Color'])
        def earth():
            e=empty(None,(0,0,-63));ball((60,60,60),ew,128,par=e);cm=mat('#F2F6F6',.95);a=[]
            def puff(k):
                r=random.Random(k);bm=bmesh.new();[bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r.uniform(.5,1.1),matrix=M.Translation((r.gauss(0,1.7),r.gauss(0,1.0),0))@M.Scale(.32,4,(0,0,1))) for _ in range(16)];return frombm(bm,cm,loc=(0,0,-900))
            a=[puff(k) for k in range(5)]
            for i in range(560):
                z=R.uniform(.55,1);q=R.uniform(0,2*pi);r=math.sqrt(1-z*z);d=V((r*math.cos(q),r*math.sin(q),z))
                if math.sin(d.x*9+1)+math.sin(d.y*11)+.6*R.random()<.1:continue
                o=dup(a[i%5],e,d*60.25);o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y')@Euler((0,0,R.random()*.8)).to_quaternion();o.scale=(R.uniform(.5,1.5),)*3
            return e
        s.ea=grp('earth',earth);grp('earth',lambda:ball((61.6,61.6,61.6),mat('#7FD0FF',1,emit=.5,alpha=.07),96,loc=(0,0,-63)))
        def sat():
            e=empty();fo=mat('#D6B45A',.35,.7,bump=('noise',14,.9));cyl(.42,1.3,fo,par=e,loc=(0,0,.2));cyl(.46,.10,al,par=e,loc=(0,0,.85));loft([(-1.25,.34,.34),(-.5,.30,.30),(-.45,.30,.30)],mat('#DDE3E4',.4),par=e,cap=False).modifiers.new('s','SOLIDIFY').thickness=.03;ball((.29,.29,.10),mat('#1C3E66',.05),32,par=e,loc=(0,0,-1.10));torus(.33,.03,al,par=e,loc=(0,0,-1.25))
            for k in(-1,1):
                capsule((k*.4,0,.4),(k*.85,0,.4),.035,al,par=e);p=empty(e,(k*1.85,0,.4),(.35,0,0));box((2.0,.04,.95),mat('#26406E',.25,.3),par=p,bev=.01);[box((.02,.05,.97),al,par=p,loc=(-.9+.3*i,0,0),bev=0) for i in range(7)];[box((2.0,.05,.015),al,par=p,loc=(0,0,z),bev=0) for z in(-.25,0,.25)]
            capsule((.2,.2,.9),(.3,.3,1.5),.012,al,par=e);loft([(0,.04,.04),(.08,.22,.22),(.16,.32,.32)],mat('#E4EAE6',.5),par=e,loc=(-.15,.1,.95),rot=(.5,0,0),cap=False).modifiers.new('s','SOLIDIFY').thickness=.015;return e
        s.sat=grp('sat',sat)
        s.sn=grp('sunb',lambda:ball((5,5,5),mat('#FFF3C8',.5,emit=18),32))
        hm=mat('#FFD890',1,alpha=.985).copy();n=hm.node_tree.nodes;l=hm.node_tree.links;w_=n.new('ShaderNodeLayerWeight');a=n.new('ShaderNodeMath');a.operation='SUBTRACT';a.inputs[0].default_value=1;l.new(w_.outputs['Facing'],a.inputs[1]);b=n.new('ShaderNodeMath');b.operation='POWER';b.inputs[1].default_value=6;l.new(a.outputs[0],b.inputs[0]);c=n.new('ShaderNodeMath');c.operation='MULTIPLY';c.inputs[1].default_value=.30;l.new(b.outputs[0],c.inputs[0]);p=n['Principled BSDF'];l.new(c.outputs[0],p.inputs['Alpha']);p.inputs['Emission Color'].default_value=lin('#FFD890');p.inputs['Emission Strength'].default_value=1.6
        s.ha=grp('sunb',lambda:[ball((q,q,q),hm,48) for q in(11,20,34)]);s.gh=grp('glint',lambda:[ball((1,1,1),hm,24) for _ in range(9)])
        s.gl=grp('glint',lambda:[ball((1,1,.12),mat('#FFE9A8',.5,emit=7),20) for _ in range(9)])
        # глобус с дугами
        gm=mat('#2F7FA8',.45).copy();n=gm.node_tree.nodes;l=gm.node_tree.links;t=n.new('ShaderNodeTexCoord');x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=1.7;x.inputs['Detail'].default_value=4;r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.50;r.color_ramp.elements[1].position=.53;r.color_ramp.elements[0].color=lin('#1B587E');r.color_ramp.elements[1].color=lin('#6C9A5E');l.new(t.outputs['Object'],x.inputs['Vector']);l.new(x.outputs['Fac'],r.inputs[0]);l.new(r.outputs[0],n['Principled BSDF'].inputs['Base Color'])
        s.gb=grp('globe',lambda:ball((1,1,1),gm,80));grp('globe',lambda:ball((1.035,1.035,1.035),mat('#7FD0FF',1,emit=.5,alpha=.10),64));am=mat(CR,.5,emit=1.7);s.ar=grp('globe',lambda:[(tube([(0,0,0)]*19,.011,am,nurbs=False),ball((.028,.028,.028),mat('#FFD0B0',.5,emit=8),12)) for _ in range(14)])
    def mood(s,w,ws,sun,se,sc='#FFFFFF',key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.hide_render=se<=0;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def night(s,tgt,key=None,ke=0,rim=None,re=0,w='#1E3850',ws=.85,sun=(-.5,-.5,.7),se=2.2,kc='#FFEBD0'):s.mood(w,ws,sun,se,'#B9D6F5',key,ke,kc,rim,re,'#8FC4F0',tgt)
    def inn(s,red,t,tgt=(0,0,1.2),key=(.9,-1.9,2.3),ke=42):
        """зал: red 0…1 — тревога"""
        f=red*(.75+.25*math.sin(t*7));s.mood('#%02X%02X%02X'%tuple(int(mix(a,b,f)) for a,b in zip((70,104,114),(104,40,56))),mix(1.0,.95,f),(0,0,1),0,'#FFFFFF',key,ke*1.7,'#%02X%02X%02X'%tuple(int(mix(a,b,f)) for a,b in zip((255,236,210),(255,168,150))),(-1.6,2.2,2.9),85,'#9FE0E8' if f<.5 else '#FF7088',tgt)
        for r in s.sr:r.rotation_euler=(0,0,t*5.5)
        for i,q in enumerate(s.reel):q.rotation_euler=(0,t*(1.5+.7*(i%3))*(1 if i%2 else -1),0)
        n_=s.scm.node_tree.nodes['Principled BSDF'];c=lin('#0C2733') if red<.5 else lin('#5A1020');n_.inputs['Base Color'].default_value=c;n_.inputs['Emission Color'].default_value=c;n_.inputs['Emission Strength'].default_value=.35+.35*f
    def hdr(s,h=None):
        """трубка: None — на аппарате, иначе матрица руки"""
        m=M.Translation((.44,-.72,.895))@Euler((0,pi/2,0)).to_matrix().to_4x4()@M.Rotation(pi/2,4,'Z') if h is None else h;s.tube.matrix_basis=m;a=m@V((0,0,-.10));b=V((.44,-.74,.83));settube(s.cord,[a,a.lerp(b,.25)+V((.02,0,-.06)),a.lerp(b,.5)+V((.04,0,-.10)),a.lerp(b,.75)+V((.03,0,-.07)),b,b],[1]*6)
    def sitp(s,P,x,y,yaw=0,**k):
        PP(P,(x,y-.0,0),yaw,hip=.52,**k)
        if P.on:
            for i,sd in enumerate((-1,1)):tt,sh=P.leg[i];Hp=P.Mt@V((sd*.08,0,-.02));Kn=V((x+sd*.10,y-.44,.50));Ft=V((x+sd*.10,y-.42,.08));settube(tt,[Hp,Hp.lerp(Kn,.5),Kn+V((0,0,.02)),Kn.lerp(Ft,.5),Ft],[1.1,1.05,.95,.8,.75]);sh.matrix_basis=M.Translation(Ft+V((0,-.05,-.02)))
    def petrov(s,t,**k):
        d=dict(head=(.02,0,0),lean=.10,breath=math.sin(t*2),L=((.24,-.48,.86),(-.1,-1,-.05),(0,0,-1),dict(curl=.35)),R=((-.24,-.48,.86),(.1,-1,-.05),(0,0,-1),dict(curl=.35)));d.update(k);s.sitp(s.K,0,0,**d)
    def ops(s,t,look=0,w=(1,1,1)):
        for P,x,y,hy in((s.O1,-1.95,.5,-.35),(s.O2,1.95,.5,.35),(s.O3,-1.05,-2.3,0)):
            ty=.05*math.sin(t*9+x);s.sitp(P,x,y,head=(.06+.03*math.sin(t*1.7+x),hy*look*2.6+.08*math.sin(t*1.1+x*3),0),lean=.10,breath=math.sin(t*2+x),L=((.16,-.50,.86+max(0,ty)),(-.1,-1,-.1),(0,0,-1),dict(curl=.4)),R=((-.16,-.50,.86+max(0,-ty)),(.1,-1,-.1),(0,0,-1),dict(curl=.4)))
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);K,O1,O2,O3=s.K,s.O1,s.O2,s.O3;br=math.sin(t*2);RM=('room','K','O1','O2','O3','clock','stars');fl=dict(curl=.35);SC=(0,-6,2.4);I5=['ic%d'%i for i in range(5)];s.hdr()
        for i,e in enumerate(s.ic):e.scale=(1,1,1)
        s.hd[0].rotation_euler=(0,.13,0);s.hd[1].rotation_euler=(0,1.75,0);s.hd[2].rotation_euler=(0,int(t+2)*pi/30,0);FT=dict(up=.7,brow=.7,sad=.4,open=.14)
        if sh in('p01','p08','p09','p10','p11','p16','p18','p26'):
            red=dict(p08=ease((t-.15)/.2),p18=1).get(sh,1);on=[]
            if sh in('p01','p26'):on=['ic0','pusk']
            if sh=='p26':on=I5+['att']
            if sh=='p09':on=['ic0','pusk']
            if sh=='p10':T_=(-1,.12,1.18,1.90,2.74);on=[I5[i] for i in range(5) if t>T_[i]]
            if sh=='p11':on=I5+(['att'] if t<.0 or int(t*3.2)%4!=3 else [])
            if sh=='p16':on=I5
            if sh=='p18':on=['many']
            vis(*RM,'siren',*on);s.inn(red,t,tgt=(0,-2,1.5) if sh not in('p11',) else (0,0,1.2));s.petrov(t,head=(-.10,0,0));s.ops(t);[P.face() for P in(K,O1,O2,O3)]
            s.ic[0].location=(1.10,-6.03,2.95)
            if sh=='p01':s.ic[0].location=(0,-6.03,mix(2.75,3.55,u));s.ic[0].scale=(1.5,)*3;aim(cam,mix((.25,2.9,1.95),(.05,.6,1.95),ease(u)),mix((0,-6,2.15),(0,-6,2.45),ease(u)),lens=33)
            elif sh=='p08':aim(cam,mix((2.6,2.2,2.7),(1.9,2.9,2.5),ease(u)),(-.2,-3,1.45),lens=27)
            elif sh=='p09':s.ic[0].location=(0,-6.03,2.55+2.2*u*u if u>0 else 2.55);s.ic[0].location.z=mix(2.95,3.6,u**1.5);s.ic[0].scale=(1.4,)*3;aim(cam,(0,mix(-1.6,-2.5,ease(u)),2.3),(0,-6,2.55),lens=30)
            elif sh=='p10':
                for i,e in enumerate(s.ic):k=1+.55*max(0,1-abs(t-T_[i]-.06)/.16);e.scale=(k,k,k);e.location=(1.10-.55*i,-6.03,2.60+.10*math.sin(t*2+i)+.25*ease(t/3))
                aim(cam,mix((.35,-.9,2.0),(0,-1.35,2.4),ease(u)),(0,-6,2.5),lens=30)
            elif sh=='p11':s.petrov(t,head=(.0,.5*math.sin(t*2.4),0),lean=.02);s.ops(t,look=1);[P.face(**FT,gaze=(0,-5,2)) for P in(K,O1,O2,O3)];aim(cam,mix((-.5,1.9,1.9),(.5,1.5,2.0),ease(u)),(0,-5,1.9),lens=27)
            elif sh=='p16':
                for i,e in enumerate(s.ic):e.location=(1.10-.55*i,-6.03,2.6);k=1+.18*max(0,1-abs(t-.15-.17*i)/.12);e.scale=(k*1.0,)*3
                aim(cam,(0,mix(-.8,-1.6,ease(u)),2.45),(0,-6,2.5),lens=32)
            elif sh=='p18':
                for i,e in enumerate(s.mn):r=random.Random(i).random();k=.40*ease((t-.55*r)/.12);e.scale=(max(.001,k),)*3
                aim(cam,(0,mix(-2.6,-1.3,ease(u)),2.4),(0,-6,2.5),lens=30)
            else:
                [setattr(e,'location',(1.10-.55*i,-6.03,3.3)) for i,e in enumerate(s.ic)];aim(cam,mix((-.1,-1.5,2.2),(0,.9,1.9),ease(u)),(0,-6,2.4),lens=31)
        elif sh in('p02','p05','p15','p17','p23','p27','p28','p21'):
            red=dict(p02=1,p15=.75,p17=.6,p21=.7).get(sh,0);vis(*RM,*(['siren'] if red else []));s.inn(red,t,ke=dict(p02=46,p15=42).get(sh,44))
            if sh=='p02':q=ease((t-.45)/.3);s.petrov(t,head=(.03,.16*math.sin(max(0,t-.5)*7)*(t<1.4),0),lean=.12);s.ops(t);K.face(frown=.75*q,blink=max(.22*q,bl(.25)),brow=.3*(1-q),up=.5*(1-q),smile=-.15,gaze=(.0,-6,2.1));aim(cam,mix((.35,-1.55,1.38),(.15,-1.15,1.33),ease(u)),(0,0,1.26),lens=32)
            elif sh=='p05':ty=.03*max(0,math.sin(t*9));s.petrov(t,head=(.10-.10*ease((t-1.1)/.3),.22*math.sin(t*1.3),0),L=((.26,-.50,.86+ty),(-.1,-1,-.1),(0,0,-1),dict(curl=.4)),R=((-.26,-.50,.89-ty),(.1,-1,-.1),(0,0,-1),dict(curl=.4)));s.ops(t);K.face(smile=.15,blink=bl(.6,1.9),gaze=(0,-1.0,.9) if t<1.15 else (0,-6,2.2));O1.face(blink=bl(1));O2.face(blink=bl(1.5));aim(cam,mix((1.0,-2.7,2.2),(.45,-1.95,1.6),ease(u)),mix((0,.4,1.1),(0,.1,1.12),ease(u)),lens=30)
            elif sh=='p15':q=ease((t-.75)/.3);s.petrov(t,head=(.05,-.12*(1-q),.06*q),lean=.14,R=((-.085,-.27,.945),(.35,.05,1),(0,1,0),dict(curl=1.35,index=1.2,thumb=.5)));s.ops(t);K.face(frown=.8*(1-q),brow=.1+.7*q,up=.45*q,blink=max(.25*(1-q),bl(.4)),gaze=(.1,-6,2.5));aim(cam,mix((.22,-1.15,1.33),(.12,-.86,1.29),ease(u)),(0,0,1.25),lens=32)
            elif sh=='p17':q=ease((t-.25)/.3);o=ease((t-.9)/.35);s.petrov(t,head=(.0,.10*math.sin(t*4),.05),lean=.08,R=(mix((-.24,-.48,.86),(-.235,-.30,1.24),q),mix((.1,-1,-.05),(.02,-.12,1),q),mix((0,0,-1),(.05,-1,.1),q),dict(curl=mix(1.3,.03,o),spread=.26*o,thumb=mix(.9,-.1,o))));s.ops(t);K.face(brow=.7*q,frown=.25,up=.15,open=(.12+.10*math.sin(t*17))*(t>.2)*(t<2.3),blink=bl(1.2,2.5),gaze=(0,-5,1.9) if t<.8 else (.1,-2.4,1.3));aim(cam,mix((.15,-1.9,1.42),(-.02,-1.5,1.36),ease(u)),(-.05,0,1.22),lens=31)
            elif sh=='p21':
                if t<.95:vis('clock','room');s.inn(.7,t,tgt=(0,4,3),key=(.8,1.6,3.6),ke=40);s.hd[2].rotation_euler=(0,(int(t*2)+40)*pi/30,0);aim(cam,(.15,2.55,3.05),(0,4.2,3.3),lens=42)
                else:v=t-.95;s.petrov(t,head=(.04,.05*math.sin(t*2),0),L=((.10,-.46,.88),(-.9,-.4,0),(0,0,-1),dict(curl=.9)),R=((-.10,-.47,.90),(.9,-.4,0),(0,0,-1),dict(curl=.9)));s.ops(t);K.face(sad=.5,brow=.35,smile=-.25,blink=max(0,1-abs(v-.45)/.1),gaze=(.0,-5,2.0));aim(cam,(mix(.55,.45,v),mix(-1.25,-1.1,v),1.35),(0,0,1.24),lens=32)
            elif sh=='p23':q=ease((t-.2)/.6);s.petrov(t,head=(.12*q-.0,0,0),lean=.10-.24*q,R=(mix((-.24,-.48,.86),(-.06,-.18,1.40),ease((t-.75)/.3)),mix((.1,-1,-.05),(.9,.1,.4),ease((t-.75)/.3)),mix((0,0,-1),(0,1,0),ease((t-.75)/.3)),dict(curl=.3)));s.ops(t,look=1);K.face(smile=.5*q,sad=.5,blink=max(.9*(t>.4)*(t<1.2),0),open=.15*(t>.3)*(t<1));O1.face(smile=1,brow=.5);O2.face(smile=1,brow=.5);O3.face();aim(cam,mix((.3,-1.7,1.42),(.45,-2.1,1.72),ease(u)),(0,.1,1.20),lens=30)
            elif sh=='p27':n_=ease((t-.15)/.25);c=[ease((t-.35-.24*i)/.14) for i in range(5)];k=sum(c)/5;s.petrov(t,head=(.02,.05,.05),lean=.08,R=(mix((-.24,-.48,.86),(-.225,-.30,1.22),n_),mix((.1,-1,-.05),(.02,-.12,1),n_),mix((0,0,-1),(.05,-1,.1),n_),dict(curl=1.35*(1-k)+.03*k,index=1.35*(1-c[0])+.03,spread=.26*k,thumb=mix(1,-.1,c[4]))));s.ops(t);K.face(smile=.35+.5*k,brow=.4*k,blink=bl(.2,1.8),gaze=(-.2,-.3,1.3) if t<1.3 else (0,-2.4,1.3));O1.face(smile=.5);O2.face(smile=.5);aim(cam,mix((.1,-1.95,1.40),(.0,-1.60,1.36),ease(u)),(-.05,0,1.22),lens=31)
            else:
                q=ease((t-.1)/.3);s.petrov(t,head=(-.02,0,0),lean=.0,R=(mix((-.24,-.48,.86),(-.26,-.28,1.20),q),mix((.1,-1,-.05),(.25*math.sin(t*11),-.12,1),q),mix((0,0,-1),(.05,-1,.1),q),dict(curl=.08,thumb=.1,spread=.2)));s.ops(t);K.face(smile=.8,brow=.3,blink=bl(.75),gaze=(0,-3,1.3));O1.face(smile=.6);O2.face(smile=.6);aim(cam,mix((.05,-1.75,1.40),(.0,-2.05,1.44),ease(u)),(0,0,1.26),lens=31)
        elif sh=='p03':vis('out','stars','moon');s.moon.location=V((-45,-150,62));s.night((0,-5,1),sun=(-.4,-.3,.8),se=2.0);s.dish.rotation_euler=(0,0,-.5+.35*t);aim(cam,mix((4.5,10,3.0),(1.0,5.5,2.0),ease(u)),mix((0,-9,3.6),(0,-8,1.9),ease(u)),lens=31)
        elif sh=='p04':vis('corr');s.mood('#3A545C',.8,(0,0,1),0,key=(0,1.5,2.4),ke=40,kc='#FFE3B0',tgt=(0,-5,1));y=mix(2.0,-16.8,ease(u*.97)**1.0);aim(cam,(.25*math.sin(t*3)*.3,y,1.55+.025*math.sin(t*11)),(0,y-6,1.32),lens=27)
        elif sh in('p06','p24','p25'):
            vis('earth','sat','stars',*(['sunb','glint'] if sh=='p25' else []));s.mood('#0B1A2A',.35,(-.7,-.35,.55),4.2,'#FFF4DC');s.ea.rotation_euler=(.02*t,0,.03*t);R0=M.Translation((0,0,2.0))@Euler((.10*math.sin(t*.8),.15,.4+.12*t)).to_matrix().to_4x4();s.sat.matrix_basis=R0
            if sh=='p06':aim(cam,mix((4.5,-9.0,4.6),(3.4,-7.8,3.9),ease(u)),(0,0,1.5),lens=33)
            elif sh=='p24':aim(cam,mix((1.6,-5.6,-.5),(.7,-2.6,-1.3),ease(u)),mix((0,0,1.75),(-.05,0,.95),ease(u)),lens=35)
            else:
                s.sat.matrix_basis=M.Translation((.75,-7.6,5.7))@Euler((.35,.3,.5+.06*t)).to_matrix().to_4x4()@M.Scale(.55,4);s.mood('#0B1A2A',.4,(-.15,1,.16),4.5,'#FFE2A8');s.sn.location=(-5,150,-2+4*u);[setattr(o,'location',s.sn.location) for o in s.ha]
                C_=V((0,0,-63))
                for i,o in enumerate(s.gl):r=random.Random(i);x,y=r.uniform(-4.5,3.5),r.uniform(1,16);p=V((x,y,0));z=math.sqrt(60.9**2-x*x-y*y);p=C_+V((x,y,z));o.location=p;k=ease((t-.5-.16*i)/.3)*(.75+.25*math.sin(t*6+i*2));o.scale=(max(.001,k*r.uniform(.5,1.1)),max(.001,k*.55),max(.001,k));o.rotation_euler=((p-C_).to_track_quat('Z','Y')).to_euler();g=s.gh[i];g.location=p;g.scale=(max(.001,k*1.6),)*3
                aim(cam,mix((0,-13,7.0),(-.4,-11.5,6.4),ease(u)),mix((0,10,-1.0),(-.3,12,-1.6),ease(u)),lens=31)
        elif sh=='p07':vis('sbig');s.mood('#4A3A48',.35,(0,0,1),0,key=(1.2,-2,2.6),ke=60,kc='#FF9AA0',tgt=(0,0,1.5));s.sbig.rotation_euler=(0,0,t*9);aim(cam,mix((.45,-1.1,1.50),(.2,-.75,1.57),ease(u)),(0,0,1.57),lens=42)
        elif sh=='p12':vis('clock','room','siren');s.inn(.8,t,tgt=(0,4,3),key=(.8,1.6,3.6),ke=40);a=int(t*2)+clamp((t*2%1)/.12);s.hd[2].rotation_euler=(0,(a+5)*pi/30,0);s.hd[1].rotation_euler=(0,1.75+.10*u,0);aim(cam,mix((-.5,1.9,2.9),(-.05,2.85,3.2),ease(u)),(0,4.2,3.3),lens=40)
        elif sh in('p13','p19'):
            vis(*RM,*(['siren']));s.inn(.8 if sh=='p13' else .55,t,tgt=(.3,-.4,1.0))
            if sh=='p13':q=ease(t/.5);h=.035*math.sin(t*16)*.3;s.petrov(t,head=(.18,.38,0),lean=.16,L=(mix((.24,-.48,.86),(.40,-.50,1.00),q)+V((0,0,h)),(.15,-1,-.45),(0,0,-1),dict(curl=.45,spread=.15)));s.ops(t);K.face(sad=.4,frown=.3,brow=.3,blink=bl(1.0),gaze=(.44,-.7,.88));aim(cam,mix((1.35,-1.9,1.55),(.95,-1.45,1.35),ease(u)),(.16,-.28,1.05),lens=32)
            else:
                q=ease(t/.28);z=ease((t-.32)/.38);p=mix(mix((.24,-.48,.86),(.44,-.60,.95),q),(.215,-.075,1.135),z);dr=mix(mix((-.1,-1,-.05),(.0,-1,-.35),q),(-.15,-.25,1),z);pl=mix((0,0,-1),(-1,.15,.1),z);s.petrov(t,head=(.03,-.10*z,-.06*z),lean=.08,L=(p,dr,pl,dict(curl=.95 if t>.25 else .5,thumb=.9)));s.ops(t,look=.6*z)
                if t>.28:hm=K.hand[1].e.matrix_basis;c=hm@V((-.0,.030,-.065));hd=K.Mh;tgtm=hd@M.Translation((.160,-.035,-.045))@Euler((.50,0,0)).to_matrix().to_4x4()@M.Rotation(-pi/2,4,'Z');m0=M.Translation((.44,-.72,.895))@Euler((0,pi/2,0)).to_matrix().to_4x4()@M.Rotation(pi/2,4,'Z');l,qa,_=m0.decompose();l2,qb,_=tgtm.decompose();c=c if z<1 else c;qq=qa.slerp(qb,z);s.hdr(M.Translation(V(c).lerp(l2,z))@qq.to_matrix().to_4x4())
                K.face(frown=.35*z,brow=.15,open=(.16+.12*math.sin(t*17))*(t>1.0),blink=bl(.8,2.2),gaze=(.44,-.7,.9) if t<.35 else (-.1,-4,1.5));O1.face(**FT);O2.face(**FT);aim(cam,mix((.45,-2.1,1.52),(.28,-1.45,1.38),ease(u)),mix((.1,-.2,1.12),(.03,0,1.22),ease(u)),lens=31)
        elif sh=='p14':
            vis('globe','stars');s.mood('#0F2436',.5,(-.5,-.7,.5),3.4,'#FFF0DC');s.gb.rotation_euler=(.2,0,.25*t)
            for i,(a,b) in enumerate(s.ar):
                r=random.Random(i+3);L_=V((-.72+r.uniform(-.15,.15),-.62,.25+r.uniform(-.3,.3))).normalized();R1=V((.72+r.uniform(-.15,.15),-.62,.25+r.uniform(-.3,.3))).normalized();A,B_=(L_,R1) if i<5 else (R1,L_);t0=.05*i if i<5 else .62+.06*(i-5);q=ease((t-t0)/1.05);pt=lambda w:A.lerp(B_,w).normalized()*(1.01+.42*math.sin(pi*w));settube(a,[pt(q*j/18) for j in range(19)],[1]*19);a.hide_render=q<=.01;b.hide_render=q<=.01;b.location=pt(q)
            aim(cam,mix((.3,-4.3,.9),(0,-3.6,.7),ease(u)),(0,0,.12),lens=34)
        elif sh=='p20':vis(*RM,'siren',*I5);s.inn(.5,t,tgt=(0,-1,1.2));[setattr(e,'location',(1.10-.55*i,-6.03,2.7)) for i,e in enumerate(s.ic)];s.petrov(t,head=(-.08,0,0),lean=.05);s.ops(t*.15);[P.face() for P in(K,O1,O2,O3)];aim(cam,mix((1.6,3.0,2.9),(.9,3.3,3.2),u),(0,-3,1.5),lens=27)
        elif sh=='p22':vis('radar');s.mood('#2A4A4C',.5,(0,0,1),0,key=(1,-22,3),ke=35,kc='#CFF5E6',tgt=(0,-20,1.4));s.sw.rotation_euler=(0,t*3.4,0);aim(cam,mix((.35,-23.2,1.5),(.1,-22.5,1.45),ease(u)),(0,-20,1.4),lens=40)
if __name__=='__main__':
    mode,out=sys.argv[1:3];want=sys.argv[3:] or [x[0] for x in S];os.makedirs(out,exist_ok=True);W=int(os.environ.get('W','324' if mode=='still' else '648'))
    sc=reset(W,W*16//9,int(os.environ.get('SPP','8' if mode=='still' else '6')),world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.cycles.transparent_max_bounces=24;cam=camera();cs=World();cam.data.clip_end=400
    for n,b,e in S:
        if n not in want:continue
        F=range(math.ceil(b*FPS),math.ceil(e*FPS));t0=time.time()
        if mode=='still':F=[F[int(len(F)*q)] for q in map(float,os.environ.get('Q','.6').split(','))]
        for f in F:
            p=f'{out}/{n}_{f:05d}.jpg' if mode=='still' else f'{out}/{f:05d}.jpg'
            if mode!='still' and (f%int(os.environ.get('STEP','1')) or os.path.exists(p)):continue
            [cs.frame(n,f/FPS-b,e-b,cam) for _ in (0,1)];sc.render.filepath=p+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p+'.tmp.jpg',p)
        print('SHOT',n,len(F),round(time.time()-t0,1),flush=True)
