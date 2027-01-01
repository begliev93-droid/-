"""Ролик 09 «Почему в кармане инженера растаял шоколад» (Перси Спенсер).  python film.py still|render OUT [план…]"""
import sys,os,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
FPS=24;TOTAL=56.0
B=[('h01',0),('h02',2.48),('h03',5.26),('h04',8.16),('h05',10.4),('h06',12.46),('h07',15.28),('h08',17.42),('h09',19.14),('h10',21.24),('h11',23.68),('h12',24.96),('h13',26.44),('h14',28.54),('h15',29.9),('h16',32.06),('h17',33.38),('h18',35.38),('h19',37.5),('h20',39.86),
('h21',41.98),('h22',44.1),('h23',46.2),('h24',48.88),('h25',51.2),('h26',52.58),('h27',54.44)]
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
class World:
    def __init__(s):
        s.W=bpy.context.scene.world.node_tree.nodes['Background'];s.sun=light('SUN',(0,0,5),(0,0,0),3,'#FFFFFF',.06);s.key=light('AREA',(0,-3,3),(0,0,1),100,'#FFFFFF',1.4);s.rim=light('AREA',(0,3,3),(0,0,1),100,'#A7DCEA',1.2);s.key.visible_glossy=s.rim.visible_glossy=False
        R=random.Random(9);ft=D+'/../engine/fonts/RubikBlack.ttf';wood=mat('#9A6E4A',.55,bump=('noise',14,.35),var=.12);wd2=mat('#6E4C34',.6,bump=('noise',16,.3),var=.1);steel=mat('#7E8A90',.35,.85);al=mat('#C4CCCE',.3,.85);dk=mat('#20282C',.5);cop=mat('#B8734A',.3,.9);led=mat('#7FE0C0',.4,emit=2);lw=mat('#FFE7B0',.4,emit=2.2);pn=mat('#5E6E70',.55,var=.05);crm=mat('#E8E2CC',.55);ch=mat('#4A2616',.18);org=mat(OR,.4,emit=.15);wh=mat('#F4F2EA',.45)
        def coat(P,tie,vest):
            w=P.w;box((.05,.012,.25),mat(tie,.6),par=P.tor,loc=(0,-.139,.30),rot=(-.05,0,0),bev=.004);box((.06,.02,.035),mat(tie,.6),par=P.tor,loc=(0,-.124,.452),bev=.008);g=mat('#DCDDD4',.8)
            for sd in(-1,1):box((.060,.012,.26),g,par=P.tor,loc=(sd*.066*w,-.136,.33),rot=(-.06,0,sd*.0),bev=.005);box((.11,.014,.12),g,par=P.tor,loc=(sd*.098*w,-.122*w**.5-.012,.02),rot=(0,0,sd*.32),bev=.006)
            [ball((.009,.005,.009),dk,10,par=P.tor,loc=(.012,-.140*w**.4,.14-.07*i)) for i in range(4)]
        def spencer():
            P=Person(cloth='#E9EAE2',gown='#E9EAE2',pants='#4A4A52',knit=False,hair='#4A3A2E',style='side',eye='#5A7A4C',skin='light',nose=1.25,jaw=.16,face=(1.05,1,1.0),width=1.10,brow=1.25);coat(P,'#2F6F86',0);return P
        def coll():
            P=Person(cloth='#DFE4E6',gown='#DFE4E6',pants='#5A4E44',knit=False,hair='#C9924E',style='short',eye='#4A7AA0',skin='pale',nose=.95,jaw=.42,face=(.94,1,1.06),width=.92,h=1.03,glasses=True);coat(P,'#7A3A56',0);return P
        s.K=grp('K',spencer);s.C=grp('C',coll);PEO.update(K=s.K,C=s.C)
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face);P.on=True;P.pose()
        # лаборатория
        def lab():
            w=mat('#A9BDB6',.9);w2=mat('#6F8F8A',.85);box((9,.1,3.6),w,loc=(0,3.2,1.8),bev=0);box((9,.08,1.1),w2,loc=(0,3.16,.55),bev=0);[box((.1,9,3.6),w,loc=(x,-1,1.8),bev=0) for x in(-4,4)];[box((.08,9,1.1),w2,loc=(x,-1,.55),bev=0) for x in(-3.96,3.96)];box((9,10,.1),mat('#8A7A62',.6,bump=('wave',3,.2,'X'),var=.08),loc=(0,-1,-.05),bev=0);box((9,10,.1),mat('#D9DDD2',.9),loc=(0,-1,3.6),bev=0)
            # окно
            box((1.7,.06,1.5),mat('#CFEAF2',.5,emit=1.7),loc=(-1.9,3.13,2.1),bev=0);[box((.07,.12,1.6),wh,loc=(-1.9+x,3.1,2.1)) for x in(-.87,0,.87)];[box((1.8,.12,.07),wh,loc=(-1.9,3.1,2.1+z)) for z in(-.77,0,.77)]
            # доска с волнами
            box((1.9,.05,1.2),mat('#2E4A42',.9),loc=(1.0,3.12,2.05),bev=.01);[box((1.96,.07,.05),wood,loc=(1.0,3.1,2.05+z)) for z in(-.62,.62)];ck=mat('#E8EEE8',.9);tube([(.2+.02*i,3.085,2.35+.12*math.sin(i*.42)) for i in range(80)],.007,ck,nurbs=False);tube([(.3,3.085,1.6),(.3,3.085,2.05)],.006,ck);tube([(.3,3.085,1.6),(1.6,3.085,1.6)],.006,ck);tube([(.3+.06*i,3.085,1.62+.38*math.exp(-((i-9)/4)**2)) for i in range(21)],.007,ck)
            # шкафы с приборами
            for x,y,rz in((3.0,2.75,0),(-3.55,1.2,pi/2),(3.55,.6,-pi/2)):
                e=empty(None,(x,y,0),(0,0,rz));box((1.1,.6,2.0),pn,par=e,loc=(0,0,1.0),bev=.02)
                for j,z in enumerate((1.65,1.15,.62)):
                    box((1.0,.02,.42),mat('#3C4A4E',.5),par=e,loc=(0,-.31,z),bev=.008);cyl(.13,.03,mat('#0E3A30',.2,emit=.25),par=e,loc=(-.28,-.325,z),rot=(pi/2,0,0));torus(.13,.012,al,par=e,loc=(-.28,-.335,z),rot=(pi/2,0,0));tube([(-.38+.0125*i,-.345,z+.05*math.sin(i*.9+j)) for i in range(17)],.004,led,par=e,nurbs=False)
                    [cyl(.028,.03,(crm,dk,al)[i%3],par=e,loc=(.0+.11*i,-.33,z+.09),rot=(pi/2,0,0)) for i in range(4)];[cyl(.016,.02,(led,lw)[i%2],par=e,loc=(.0+.11*i,-.325,z-.09),rot=(pi/2,0,0),bev=0) for i in range(4)]
            # антенна радара у стены
            d=empty(None,(-2.9,2.2,0),(0,0,.5));cyl(.05,1.3,steel,par=d,loc=(0,0,.65));[capsule((0,0,.5),(.45*math.cos(a),.45*math.sin(a),0),.025,steel,par=d) for a in(.3,2.4,4.5)];b=empty(d,(0,-.1,1.55),(1.15,0,0));loft([(0,.08,.08),(.05,.30,.30),(.13,.50,.50),(.25,.68,.68)],al,par=b,cap=False).modifiers.new('s','SOLIDIFY').thickness=.02;capsule((0,0,0),(0,0,.48),.018,steel,par=b);ball((.05,.05,.05),cop,14,par=b,loc=(0,0,.5))
            for x in(-1.2,1.2):box((1.2,.18,.05),mat('#FFF6DE',.5,emit=2.2),loc=(x,-.3,3.5),bev=.01)
        grp('lab',lab)
        def bench():
            box((3.0,.72,.06),wood,loc=(0,-.78,.87),bev=.012);[box((.08,.08,.84),wd2,loc=(x,y,.42),bev=.01) for x in(-1.42,1.42) for y in(-1.08,-.48)];box((2.9,.05,.16),wd2,loc=(0,-1.08,.76),bev=.008)
            # блок питания, провода
            e=empty(None,(1.08,-.80,.90));box((.46,.40,.34),pn,par=e,loc=(0,0,.17),bev=.02);cyl(.075,.02,crm,par=e,loc=(-.10,-.205,.22),rot=(pi/2,0,0));box((.006,.004,.06),dk,par=e,loc=(-.09,-.219,.235),rot=(0,.4,0),bev=0);[cyl(.022,.03,dk,par=e,loc=(.06+.08*i,-.21,.24),rot=(pi/2,0,0)) for i in range(2)];[cyl(.014,.02,(lw,led)[i],par=e,loc=(.06+.08*i,-.205,.13),rot=(pi/2,0,0),bev=0) for i in range(2)]
            tube([(.86,-.74,1.10),(.78,-.68,1.22),(.68,-.72,1.16)],.010,mat('#8A3A4A',.5));tube([(.86,-.84,1.00),(.80,-.90,1.02),(.70,-.84,1.02)],.010,dk)
        grp('bench',bench)
        # магнетрон: раструб смотрит к −X, край x=.30
        def mag():
            e=empty(None,(.58,-.78,.90));box((.26,.26,.07),dk,par=e,loc=(.0,0,.035),bev=.01);cyl(.085,.15,cop,par=e,loc=(0,0,.17),rot=(pi/2,0,0));[cyl(.115,.007,cop,par=e,loc=(0,-.06+.02*i,.17),rot=(pi/2,0,0),bev=0) for i in range(7)]
            for sd in(-1,1):box((.10,.05,.24),mat('#9A3A4A',.45),par=e,loc=(.03,sd*.125,.17),bev=.012)
            box((.08,.20,.05),mat('#9A3A4A',.45),par=e,loc=(.03,0,.315),bev=.012);cyl(.025,.09,mat('#DDEBE8',.1),par=e,loc=(.0,-.15,.17),rot=(pi/2,0,0))
            h=mat('#C9A24E',.3,.9);bm=bmesh.new();a=[(-.08,.03),(-.28,.10)];V_=[[bm.verts.new((x,y*r/.03*.03,.17+z*r/.03*.022)) for y,z in((-1,-1),(1,-1),(1,1),(-1,1))] for x,r in a];[bm.faces.new((V_[0][i],V_[0][(i+1)%4],V_[1][(i+1)%4],V_[1][i])) for i in range(4)];o=frombm(bm,h,smooth=False,par=e);o.modifiers.new('s','SOLIDIFY').thickness=.006
            s.ml=ball((.016,.016,.016),mat('#FF5A70',.4,emit=5),14,par=e,loc=(.09,-.135,.06))
        grp('mag',mag);wv=mat('#9CEBFF',.5,emit=2.4,alpha=.42);s.wv=grp('waves',lambda:[torus(1,.022,wv,seg=40) for _ in range(7)])
        # шоколадка: оранжевая обёртка + растаявшая масса; локально: лежит на ладони (+Y — от ладони)
        def choc():
            e=empty();ball((.052,.026,.066),ch,28,shape=lambda p:(p.x*(1+.15*math.sin(p.z*5)),p.y,p.z*(1+.10*math.sin(p.x*6))),par=e,loc=(0,.004,0));box((.060,.018,.050),ch,par=e,loc=(.0,.024,.012),rot=(.1,.2,.1),bev=.008)
            bm=bmesh.new();n=14;G_=[[bm.verts.new((-.046+.092*i/n,-.018+.010*math.sin(i*1.9+j)+.034*abs(i/n-.5)*2*(1 if j<6 else .7),-.085+.016*j+.004*math.sin(i*2.3))) for i in range(n+1)] for j in range(7)]
            for a,b in zip(G_,G_[1:]):[bm.faces.new((a[i],a[i+1],b[i+1],b[i])) for i in range(n)]
            o=frombm(bm,org,par=e,loc=(0,.004,-.012),sub=1);o.modifiers.new('k','SOLIDIFY').thickness=.0025;return e
        s.ch=grp('choc',choc);s.dr=grp('choc',lambda:[(tube([(0,0,0)]*4,.0068,ch),ball((.0095,.0095,.013),ch,14)) for _ in range(4)])
        s.stain=grp('stain',lambda:[ball((a,.006,b),ch,20,par=s.K.tor,loc=(-.108+x,-.151,z),rot=(0,0,-.32)) for a,b,x,z in((.040,.030,0,.045),(.020,.040,.02,.01),(.014,.030,-.024,.02))]);s.tip=grp('tip',lambda:box((.05,.008,.05),org,par=s.K.tor,loc=(-.108,-.143,.085),rot=(.1,.1,-.32),bev=.003))
        # кукуруза
        ye=mat('#F2C23E',.35);kern=lambda:ball((.0085,.006,.0105),ye,10,shape=lambda p:(p.x*(1-.35*max(0,p.z)),p.y,p.z));gl=mat('#CFE9EE',.05,alpha=.30)
        def bowl():
            e=empty();loft([(0,.045,.045),(.006,.06,.06),(.03,.088,.088),(.065,.108,.108)],crm,par=e,cap=True).data.polygons
            k=kern();k.parent=e;k.location=(0,0,.05)
            for i in range(110):a=R.uniform(0,6.3);r=.092*math.sqrt(R.random());dup(k,e,(r*math.cos(a),r*math.sin(a),.056+.016*(1-(r/.092)**2)+R.uniform(0,.006)),(R.random()*6,R.random()*6,0))
            return e
        s.bw=grp('bowl',bowl)
        def popc(k):
            r=random.Random(k);bm=bmesh.new();[bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r.uniform(.011,.016),matrix=M.Translation((r.gauss(0,.011),r.gauss(0,.011),r.gauss(0,.009)))) for _ in range(7)];return frombm(bm,mat('#FFF6DC',.8),loc=(0,0,-90))
        P0=[popc(k) for k in range(4)];s.pc=grp('pop',lambda:[dup(P0[i%4],None,(0,0,-90)) for i in range(150)]);s.kr=grp('kern',lambda:[dup(k0,None,(0,0,-90)) for k0 in[kern()] for _ in range(14)])
        s.egg=grp('egg',lambda:(lambda e:(ball((.026,.026,.034),mat('#DDA273',.45),32,shape=lambda p:(p.x*(1-.16*p.z),p.y*(1-.16*p.z),p.z),par=e),e)[-1])(empty()));s.cup=grp('cup',lambda:(loft([(0,.022,.022),(.004,.024,.024),(.02,.014,.014),(.035,.026,.026),(.045,.029,.029)],wh,loc=(.06,-.78,.90)),))
        s.crk=grp('crk',lambda:[tube([(.0262*math.sin(a+.16*math.sin(i*2.4))*(1-.3*(z/.034)**2),-.0262*math.cos(a+.16*math.sin(i*2.4))*(1-.3*(z/.034)**2),z) for i,z in enumerate((-.014,-.006,.002,.010,.018))],.0009,dk,nurbs=False,par=s.egg) for a in(-.5,.15,.7)])
        yk=mat('#FFC83A',.15,emit=.3);s.yk=grp('boom',lambda:[ball((.02,.02,.02),(yk,mat('#FFFBEF',.2),yk)[i%3],14) for i in range(46)]);s.sh=grp('boom',lambda:[box((.016,.003,.014),mat('#DDA273',.45),bev=0) for _ in range(20)])
        s.spl=grp('splat',lambda:[ball((a,.006,b),(yk,mat('#FFFBEF',.2))[i%2],20,par=s.C.head,loc=(x,s.C.fy(x,z)-.004-(.035 if abs(z-.02)<.03 else 0),z)) for i,(x,z,a,b) in enumerate(((.02,.095,.034,.028),(-.07,.03,.026,.03),(.075,-.05,.022,.034),(-.03,-.105,.028,.018),(.055,.05,.018,.022),(-.085,-.04,.014,.022)))])
        # термометр
        def thermo():
            e=empty(None,(0,3.05,1.9));box((.30,.03,.95),wood,par=e,bev=.02);box((.22,.012,.84),wh,par=e,loc=(0,-.018,0),bev=.006);cyl(.018,.60,mat('#DCEBEE',.1),par=e,loc=(0,-.035,.04));rd=mat('#C8344A',.4,emit=.3);ball((.036,.03,.036),rd,20,par=e,loc=(0,-.035,-.30));cyl(.011,.34,rd,par=e,loc=(0,-.045,-.14));[box((.05 if i%5==0 else .028,.004,.005),dk,par=e,loc=(.055,-.027,-.20+.022*i),bev=0) for i in range(24)]
            [text(x,.045,dk,font=ft,par=e,loc=(-.065,-.028,z),rot=(pi/2,0,0)) for x,z in(('0',-.20),('10',-.09),('20',.02),('30',.13),('40',.24))]
        grp('thermo',thermo)
        # современная кухня и микроволновка
        def micro(e,w=.50,h=.29,d=.36):
            bd=mat('#DDE3E4',.3,.5);box((w,d,h),bd,par=e,loc=(0,0,h/2),bev=.012);box((w*.70,.02,h*.86),dk,par=e,loc=(-w*.13,-d/2-.008,h/2),bev=.008);gw=mat('#FFDFA0',.4,emit=1.6);box((w*.54,.01,h*.58),gw,par=e,loc=(-w*.14,-d/2-.019,h/2),bev=.004);box((.016,.03,h*.66),al,par=e,loc=(w*.195,-d/2-.03,h/2),bev=.006);box((w*.20,.006,.045),mat('#0A2A2A',.3),par=e,loc=(w*.37,-d/2-.002,h*.80),bev=0)
            [box((.020,.006,.014),mat('#AEB8BA',.5),par=e,loc=(w*.30+.032*i,-d/2-.003,h*.60-.030*j),bev=.002) for i in range(3) for j in range(4)];tt=empty(e,(-w*.14,-d/2-.027,h*.24));cyl(.095,.004,mat('#8A7A5A',.5),par=tt,scale=(1,.05,1));return tt
        def kitchen():
            w=mat('#E4ECE8',.8);tq=mat('#3F8F94',.5);box((6,.1,3.2),w,loc=(0,.6,1.6),bev=0);box((6,5,.1),mat('#C9A77A',.5,bump=('wave',2,.2,'X')),loc=(0,-1.5,-.05),bev=0);tl=mat('#F2F6F2',.2);[[box((.24,.02,.12),tl,loc=(-2.4+.25*i+(.125 if j%2 else 0),.54,1.0+.13*j),bev=.006) for i in range(20)] for j in range(5)]
            box((5,.65,.05),mat('#EDE8DC',.3),loc=(0,.25,.90),bev=.01);[(box((.62,.60,.84),tq,loc=(-2.2+.64*i,.26,.45),bev=.01),box((.16,.02,.02),al,loc=(-2.2+.64*i,-.05,.78),bev=.005)) for i in range(8)];box((2.3,.36,.045),mat('#B98A5A',.5,bump=('noise',12,.3)),loc=(.1,.38,1.68),bev=.008);[box((.03,.3,.16),al,loc=(x,.42,1.60)) for x in(-.9,1.1)]
            for x,c in((-.75,'#C8785A'),(-.55,'#5E8FA8'),(.98,'#E2C25E')):cyl(.055,.15,mat(c,.5),loc=(x,.36,1.78),bev=.01)
            e=empty(None,(.85,.38,1.705));cyl(.05,.08,mat('#D9D4C4',.7),.06,par=e,loc=(0,0,.04));[capsule((0,0,.08),(.11*math.cos(a),.11*math.sin(a),.20+.03*(i%3)),.014,mat('#5E8F5A',.7),.005,par=e) for i,a in enumerate([.7*k for k in range(9)])]
            cyl(.07,.16,mat('#B0563E',.4) if 0 else mat('#7A9AA8',.4),loc=(-.95,.15,1.0));cyl(.045,.09,wh,loc=(-.60,.02,.97),bev=.01);torus(.028,.007,wh,loc=(-.55,.02,.97),rot=(pi/2,0,0))
            [(box((.62,.34,.80),tq,loc=(-1.0+.64*i,.38,2.72),bev=.01),box((.02,.02,.16),al,loc=(-.78+.64*i,.20,2.42),bev=.005)) for i in range(5)];box((1.3,.05,1.1),mat('#D6F0F6',.5,emit=1.8),loc=(-2.0,.56,2.1),bev=0);[box((.06,.08,1.15),wh,loc=(-2.0+x,.54,2.1)) for x in(-.66,0,.66)]
        grp('kit',kitchen);s.mw=grp('micro',lambda:(lambda e:(micro(e),e)[-1])(empty(None,(.20,.36,1.705))));s.mlt=grp('micro',lambda:light('AREA',(.13,-.05,1.85),(.13,-1,1.6),4,'#FFDFA0',.25));s.dish=grp('micro',lambda:(lambda e:(cyl(.10,.006,mat('#DDE8EA',.2),par=e),ball((.055,.055,.03),mat('#D9904E',.6),20,par=e,loc=(.02,0,.03)),ball((.05,.05,.05),wh,16,par=e,loc=(-.05,0,.02)),e)[-1])(empty(None,(.13,.155,1.765))))
        # первая печь: 1,75 м
        def rad():
            e=empty();bd=mat('#CBD3D2',.32,.6);box((.78,.70,1.70),bd,par=e,loc=(0,0,.90),bev=.04);[box((.06,.06,.08),dk,par=e,loc=(x,y,.03)) for x in(-.33,.33) for y in(-.29,.29)];box((.60,.04,.46),mat('#9AA6A8',.3,.8),par=e,loc=(0,-.36,1.28),bev=.02);box((.42,.02,.28),mat('#FFDFA0',.4,emit=1.5),par=e,loc=(0,-.385,1.28),bev=.01);capsule((-.24,-.42,1.03),(.24,-.42,1.03),.014,al,par=e);box((.62,.02,.16),pn,par=e,loc=(0,-.355,1.62),bev=.01)
            [cyl(.032,.03,(crm,dk)[i%2],par=e,loc=(-.22+.15*i,-.375,1.62),rot=(pi/2,0,0)) for i in range(4)];[box((.56,.012,.016),dk,par=e,loc=(0,-.353,.30+.055*i),bev=0) for i in range(9)];[tube([(x,.30,1.75),(x,.36,1.95),(x+.05,.5,2.0),(x+.05,.6,1.6)],.02,cop,par=e) for x in(-.2,.2)];return e
        s.rd=grp('rad',rad)
        # ящик-резонатор (разрез) и еда
        def cav():
            m=mat('#AEB8BC',.3,.8);e=empty();box((.90,.03,.66),m,par=e,loc=(0,.33,.33),bev=.005);[box((.03,.66,.66),m,par=e,loc=(x,0,.33),bev=.005) for x in(-.45,.45)];[box((.93,.66,.03),m,par=e,loc=(0,0,z),bev=.005) for z in(0,.66)];box((.2,.16,.10),cop,par=e,loc=(0,.1,.73),bev=.02);s.door=empty(e,(-.465,-.33,0));box((.93,.025,.66),m,par=s.door,loc=(.465,0,.33),bev=.008);torus(.03,.008,dk,par=s.door,loc=(.84,-.03,.33),rot=(0,pi/2,0));return e
        s.cv=grp('cav',cav)
        def food():
            e=empty();sk=mat('#D9964E',.7,bump=('noise',14,.4),var=.12,emit=.12);inn=mat('#FFE9A6',.7,emit=.28);o=ball((.34,.24,.22),sk,48,shape=lambda p:(p.x,max(p.y,-.25),p.z),par=e);ball((.315,.012,.200),inn,48,par=e,loc=(0,-.066,0));return e
        s.fd=grp('food',food);hot=mat('#FF8A5A',.4,emit=.8);wb=mat('#7FD0F0',.25,emit=.3)
        s.mol=grp('food',lambda:[(lambda e:(ball((.019,.019,.019),mat('#E0506A',.35),14,par=e),[ball((.012,.012,.012),wb,12,par=e,loc=(sd*.017,0,.015)) for sd in(-1,1)],e)[-1])(empty()) for _ in range(26)]);s.fw=grp('food',lambda:[tube([(0,0,0)]*26,.008,mat('#9CEBFF',.5,emit=2.2),nurbs=False) for _ in range(5)])
        s.stm=grp('steam',lambda:[ball(1,mat('#FFFFFF',1,alpha=.10),14) for _ in range(16)])
        s.clo=grp('cloth',lambda:ball((.07,.022,.055),mat('#6FA0B8',.95,bump=('noise',30,.5)),24,shape=lambda p:(p.x+.1*math.sin(p.z*6),p.y,p.z+.15*math.sin(p.x*5))))
        s.cart=grp('cart',lambda:(lambda e:(box((.95,.85,.05),wood,par=e,loc=(0,0,.17),bev=.01),[cyl(.07,.05,dk,par=e,loc=(x,y,.07),rot=(0,pi/2,0)) for x in(-.4,.4) for y in(-.33,.33)],e)[-1])(empty()))
    def mood(s,w,ws,sun,se,sc='#FFFFFF',key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.hide_render=se<=0;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def room(s,tgt=(0,0,1.2),key=(.9,-2.4,2.6),ke=70,w='#C2D2CE',ws=.70):s.mood(w,ws,(0,0,1),0,'#FFFFFF',key,ke,'#FFE9C8',(-1.9,2.3,2.4),60,'#CFEFFA',tgt)
    def waves(s,t,k=1,org_=(.30,-.78,1.07),far=.62):
        for i,o in enumerate(s.wv):q=(t*.9+i/7)%1;r=(.06+.20*q)*min(1,k);o.location=(org_[0]-far*q,org_[1],org_[2]);o.rotation_euler=(0,pi/2,0);z=r*min(1,(1-q)*3)*k;o.scale=(max(.001,z),max(.001,z),max(.001,z))
    def chocin(s,m,t,k=1,drip=1):
        """масса на ладони: m — матрица руки; капли тянутся вниз"""
        b=m@M.Translation((0,.030,-.075));s.ch.matrix_basis=b
        for i,(a,o) in enumerate(s.dr):
            p=b@V(((-.034,-.01,.016,.038)[i],.006,(-.04,-.055,-.05,-.03)[i]));l=(.03,.085,.055,.04)[i]*drip*ease((t*.55-.10*i)/1)+.004;q=p+V((0,0,-l));settube(a,[p,p.lerp(q,.33),p.lerp(q,.7),q],[1.25,.8,.55,.6]);o.location=q
    def popf(s,t,src=(.03,-.78,.95),n=150,rate=1,t0=0,wide=1,stay=False):
        """попкорн: вылет из миски по дугам"""
        for i,o in enumerate(s.pc):
            r=random.Random(i);b=t0+i/n*rate;q=t-b
            if q<0:o.location=(0,0,-90);continue
            a=r.uniform(0,6.28);v=r.uniform(.25,1.15)*wide;vz=r.uniform(2.0,4.3)*(.6+.4*wide);x=src[0]+v*math.cos(a)*q;y=src[1]+v*math.sin(a)*q*.9;z=src[2]+vz*q-4.9*q*q
            land=lambda f:(vz+math.sqrt(max(0,vz*vz+19.6*(src[2]-f))))/9.8
            tq=land(.915);fl_=.915
            if abs(src[1]+v*math.sin(a)*tq*.9+.78)>.34 or abs(src[0]+v*math.cos(a)*tq)>1.45 or (src[0]+v*math.cos(a)*tq>.25 and src[0]+v*math.cos(a)*tq<.8):fl_=.02;tq=land(.02)
            if q>=tq:q=tq;x=src[0]+v*math.cos(a)*q;y=src[1]+v*math.sin(a)*q*.9;z=fl_
            o.location=(x,y,z);o.rotation_euler=(q*7*r.random(),q*9*r.random(),i);o.scale=(1.35,)*3
    def stand(s,P,x=0,y=0,yaw=0,t=0,**k):
        d=dict(head=(.02,0,0),L=((.235,-.06,.80),(0,-.1,-1),(-1,0,0),dict(curl=.4)),R=((-.235,-.06,.80),(0,-.1,-1),(1,0,0),dict(curl=.4)),breath=math.sin(t*2+x));d.update(k);PP(P,(x,y,0),yaw,**d)
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);K,C=s.K,s.C;fl=dict(curl=.35);LB=('lab','bench','mag');hm=lambda P,i:P.hand[i].e.matrix_basis;on_b=(.03,-.78,.90);s.ml.scale=(1+.3*math.sin(t*9),)*3;gk=0
        PK=(-.155,-.245,.895);pk=lambda q:(mix((-.235,-.06,.80),PK,q),mix((0,-.1,-1),(.25,.12,-1),q),mix((1,0,0),(.1,1,0),q),dict(curl=.25))
        if sh in('h01','h07','h24'):
            vis('lab','K',*(['choc'] if sh!='h24' or t>.0 else []),'stain');s.room(tgt=(-.1,-.2,1.1),key=(.6,-2.2,2.2),ke=48)
            if sh=='h01':q=ease((t-.15)/.55);p=mix(PK,(-.11,-.42,1.17),q);s.stand(K,t=t,head=(mix(.35,.16,q),-.12,0),R=(p,mix((.25,.12,-1),(.55,-.55,.25),q),mix((.1,1,0),(-.05,.15,1),q),dict(curl=mix(.25,.22,q),spread=.22,thumb=.1)),L=((.30,-.22,1.10),(.3,-.5,.8),(-.2,0,1),dict(curl=.3,spread=.15)));s.chocin(hm(K,0),t*1.3,drip=q);K.face(up=.75*q,brow=.8*q,sad=.35*q,open=.18*q,smile=-.2,blink=bl(.25,1.7),gaze=hm(K,0).translation);aim(cam,mix((.25,-2.25,1.55),(.05,-1.55,1.42),ease(u)),mix((0,-.05,1.22),(-.02,-.1,1.28),ease(u)),lens=33)
            elif sh=='h07':w_=.03*math.sin(t*5);s.stand(K,t=t,head=(.25,-.1,0),R=((-.13,-.42,1.16+w_*.4),(.60,-.35,.10),(-.05,.05,1),dict(curl=.15+.12*math.sin(t*6),spread=.25,thumb=.1)));s.chocin(hm(K,0),t*1.5+.4);K.face(frown=.4,sad=.3,gaze=hm(K,0).translation);c=hm(K,0)@V((0,.02,-.07));aim(cam,mix(c+V((.14,-.62,.24)),c+V((.05,-.48,.15)),ease(u)),c+V((0,0,-.02)),lens=38)
            else:
                q=ease((t-.45)/.5);s.stand(K,t=t,head=(.3,0,0),R=(mix(PK,(-.17,-.40,1.02),q),mix((.25,.12,-1),(.60,-.45,.1),q),mix((.1,1,0),(-.05,.1,1),q),dict(curl=.2,spread=.2,thumb=.1)));s.chocin(hm(K,0),t,drip=q)
                if q<.02:[setattr(o,'hide_render',True) for o in G['choc']]
                K.face(gaze=(0,-.4,1));aim(cam,mix((.16,-1.15,1.08),(.10,-.98,1.14),ease(u)),mix((-.10,-.12,.90),(-.10,-.28,1.02),ease(u)),lens=36)
        elif sh in('h02','h23'):
            vis('kit','micro','steam');s.mood('#DCE8E6',.75,(-.5,-.6,.6),1.4,'#FFF2DA',(.8,-1.9,2.6),22,'#FFF2DC',None,0,tgt=(.2,.3,1.7));s.dish.rotation_euler=(0,0,t*1.3)
            for i,o in enumerate(s.stm):q=(t*.5+i/16)%1;o.location=(-.60+.02*math.sin(q*9+i),.02,1.03+.22*q);z=(.010+.028*q)*math.sin(pi*q);o.scale=(max(.001,z),)*3
            if sh=='h02':aim(cam,mix((.9,-2.5,1.75),(.35,-1.35,1.80),ease(u)),mix((-.1,.3,1.55),(.17,.3,1.80),ease(u)),lens=31)
            else:aim(cam,mix((.16,-.95,1.84),(-.35,-3.0,1.70),ease(u)),mix((.16,.3,1.84),(.05,.3,1.45),ease(u)),lens=30)
        elif sh=='h03':vis(*LB,'K','C');s.room();s.stand(K,.0,0,t=t,head=(.15,.2,0),L=((.42,-.50,1.02),(.2,-1,0),(0,0,-1),dict(curl=.5)));s.stand(C,-1.5,1.2,yaw=pi+.3,t=t,head=(0,.1,0),R=((-.24,-.36,1.35+.05*math.sin(t*5)),(0,-.8,.6),(0,0,-1),dict(curl=.8,index=.1)));K.face(gaze=(.6,-.8,1.0),blink=bl(1));C.face();aim(cam,mix((2.3,-4.3,2.3),(.9,-3.5,1.9),ease(u)),mix((-.2,.6,1.5),(0,0,1.25),ease(u)),lens=27)
        elif sh=='h04':vis(*LB,'K');s.room();tw=.5*math.sin(t*3.3);s.stand(K,.10,0,t=t,lean=.10,head=(.10-.15*ease((t-1.5)/.3),.30*(1-ease((t-1.5)/.3)),0),L=((.52,-.58,1.06),(.35+.1*tw,-1,.1),(-.3*tw,0,-1),dict(curl=.9,thumb=.9)),R=((-.20,-.44,.95),(.2,-1,0),(0,0,-1),dict(curl=.3)));K.face(smile=.45,brow=.2,blink=bl(.7,1.9),gaze=(.58,-.78,1.05) if t<1.55 else (.2,-3,1.5));aim(cam,mix((-.7,-2.5,1.65),(-.25,-2.05,1.55),ease(u)),(.20,-.1,1.24),lens=31)
        elif sh in('h05','h06'):
            vis(*LB,'K','waves');s.room(ke=52);s.waves(t,1,far=.75)
            if sh=='h05':s.stand(K,-.12,-.02,t=t,head=(.14,.25,0),lean=.06,L=((.24,-.46,.95),(.1,-1,0),(0,0,-1),dict(curl=.3)),R=((-.20,-.34,1.12),(.8,-.5,.2),(0,1,0),dict(curl=.6)));K.face(brow=.15,blink=bl(1.3),gaze=(.5,-.8,1.05));aim(cam,mix((1.25,-2.0,1.50),(.7,-1.9,1.48),ease(u)),(.10,-.4,1.17),lens=32)
            else:
                q=ease((t-.55)/.35);w=ease((t-1.7)/.3);s.stand(K,-.12,.02,t=t,head=(.10+.22*q,-.18*q,.05*w),lean=.04,R=pk(q)[:1]+pk(q)[1:3]+(dict(curl=.3+.25*math.sin(t*9)*q),),L=(mix((.24,-.46,.95),(.27,-.30,1.16),q),mix((.1,-1,0),(.2,-.6,.8),q),mix((0,0,-1),(-1,0,.2),q),dict(curl=.35)));K.face(brow=.6*q,frown=.45*w,up=.5*q*(1-w),open=.14*w,smile=-.25*q,blink=bl(.4,1.5),gaze=(.4,-.9,1.1) if t<.6 else (-.25,-.45,.85));aim(cam,mix((.35,-2.05,1.65),(.0,-1.55,1.62),ease(u)),(-.10,-.05,1.20),lens=32)
        elif sh=='h08':
            vis('lab','thermo','K');s.room(tgt=(0,2,1.8),key=(.8,.6,2.9),ke=45)
            s.stand(K,.52,2.45,yaw=.25,t=t,head=(0,-.35,0),R=((-.20,-.30,1.30),(-.3,-.3,1),(0,0,1),dict(curl=.15,spread=.2)),L=((.26,-.28,1.26),(.3,-.3,1),(0,0,1),dict(curl=.15,spread=.2)));K.face(brow=.7,frown=.2,up=.2,smile=-.1,blink=bl(.9),gaze=(0,1.6,1.9));aim(cam,mix((-.05,.9,1.95),(.18,.15,1.75),ease((t-.5)/.9)),mix((.0,3.0,1.92),(.30,2.7,1.62),ease((t-.5)/.9)),lens=30)
        elif sh=='h09':
            vis('lab','C','cloth');s.room();a=t*11;p=V((.075+.03*math.cos(a),-.235,.985+.035*math.sin(a)));s.stand(C,0,0,t=t,head=(.34,.12,0),lean=.06,L=(tuple(p+V((.085,-.02,.05))),(-1,.25,-.5),(0,1,0),dict(curl=.35)),R=((-.20,-.22,.95),(.7,-.3,-.2),(0,1,0),dict(curl=.8)));s.clo.location=p+V((0,.012,0));C.face(frown=.8,sad=.2,smile=-.7,blink=bl(.8),gaze=(.07,-.25,.95));aim(cam,mix((.35,-2.0,1.5),(.15,-1.6,1.42),ease(u)),(.0,0,1.20),lens=32)
        elif sh=='h10':
            vis(*LB,'K','bowl');s.room();y=mix(2.2,.05,ease(u*1.15));x=mix(-1.1,-.05,ease(u*1.15));mv=u<.84;yaw=mix(.42,0,ease((u-.6)/.3));b=.025*abs(math.sin(t*8))*mv;L_=((.10,-.33,1.10),(-.6,-.6,.1),(0,.1,1),dict(curl=.45,thumb=.3));R_=((-.10,-.33,1.10),(.6,-.6,.1),(0,.1,1),dict(curl=.45,thumb=.3));PP(K,(x,y,b),yaw,head=(.04,0,.03*math.sin(t*8)),L=L_,R=R_,feet=walkfeet((x,y,0),yaw,t*8,.22 if mv else 0),lean=.05);K.face(smile=.9,brow=.5,blink=bl(.8,2.0),gaze=(0,-3,1.4));s.bw.matrix_basis=M.Translation((x,y,b))@Rz(yaw)@M.Translation((0,-.40,1.125));aim(cam,mix((.5,-3.2,1.7),(.25,-2.3,1.62),ease(u)),mix((-.5,1,1.2),(-.02,0,1.20),ease(u)),lens=31)
        elif sh in('h11','h12','h13'):
            vis(*LB,'bowl','waves',*(['K','pop','kern'] if sh!='h11' else ['K']));s.room(ke=52,tgt=(0,-.6,1.0));s.waves(t,1,far=.30)
            if sh=='h11':q=ease(t/.55);p=mix((-.35,-.70,1.12),on_b,q);s.bw.matrix_basis=M.Translation(p);hb=ease((t-.65)/.4);s.stand(K,-.15,.02,t=t,lean=.14,head=(.28,.10,0),R=(tuple(V(p)+mix((.045,.07,.055),(-.15,.22,.10),hb)+V((0,0,0))),(.75,-.65,-.05),(.5,.2,-.6),dict(curl=.55,thumb=.5)));K.face(smile=.4,gaze=p);aim(cam,mix((-.25,-1.95,1.45),(-.05,-1.65,1.35),ease(u)),(.10,-.55,1.06),lens=34)
            elif sh=='h12':
                s.bw.matrix_basis=M.Translation(V(on_b)+V((.003*math.sin(t*60),0,0)));s.stand(K,-.05,.05,t=t,lean=.10,head=(.22,.0,0),R=((-.26,-.35,1.0),(.2,-1,0),(0,0,-1),fl));K.face(up=.8,brow=.8,open=.15,gaze=on_b,blink=bl(.16,.58));T_=(.10,.50,.78,.92,1.02,1.1,1.16,1.22,1.26,1.3,1.34,1.38,1.42,1.45)
                for i,o in enumerate(s.pc):
                    q=t-T_[i] if i<14 else -1
                    if q<0:o.location=(0,0,-90);continue
                    r=random.Random(i+5);o.location=(.03+r.uniform(-.5,.35)*q,-.78+r.uniform(-.35,.3)*q,.96+(1.7+.6*r.random())*q-4.9*q*q*.6);o.scale=(1.5,)*3;o.rotation_euler=(q*9,q*7,i)
                for i,o in enumerate(s.kr):r=random.Random(i);o.location=(.03+r.uniform(-.06,.06),-.78+r.uniform(-.06,.06),.972+.018*abs(math.sin(t*16+i*2)))
                aim(cam,mix((-.10,-1.60,1.38),(-.02,-1.42,1.28),ease(u)),mix((.05,-.72,1.00),(.04,-.7,1.10),ease(u)),lens=34)
            else:s.bw.matrix_basis=M.Translation(V(on_b)+V((.004*math.sin(t*60),0,0)));[setattr(o,'location',(0,0,-90)) for o in s.kr];a=.05*math.sin(t*9);s.popf(t+.25,rate=1.9,wide=1.15);s.stand(K,-.05,.12,t=t,head=(-.12,.15*math.sin(t*3),0),L=((.33,-.24,1.42+a),(.25,-.2,1),(0,-.6,.6),dict(curl=.1,spread=.25)),R=((-.33,-.24,1.42-a),(-.25,-.2,1),(0,-.6,.6),dict(curl=.1,spread=.25)));K.face(smile=1,brow=.9,up=.7,open=.35,blink=bl(1.1),gaze=(.2,-1,1.9));aim(cam,mix((.1,-2.3,1.5),(.25,-3.2,1.75),ease(u)),(.02,-.2,1.32),lens=29)
        elif sh=='h14':vis('lab','bench','K','egg','pop');s.room();s.popf(9,wide=1.1);q=ease((t-.1)/.35);p=mix((-.22,-.45,1.0),(-.13,-.36,1.30),q);s.stand(K,0,0,t=t,head=(.03,-.16*q,.05),R=(tuple(p),(.25,-.25,1),(.3,-1,.1),dict(curl=.75,index=.55,thumb=.65,spread=.1)));K.face(smile=.5,brow=.6*q,frown=.2,blink=bl(.65),gaze=V(p)+V((.02,-.05,.12)));s.egg.matrix_basis=hm(K,0)@M.Translation((-.012,.046,-.098));aim(cam,mix((.1,-1.9,1.5),(-.02,-1.4,1.43),ease(u)),(-.05,-.1,1.33),lens=33)
        elif sh in('h15','h16'):
            vis(*LB,'waves','K','C',*(['egg','cup','crk'] if sh=='h15' else ['cup','boom','splat']));s.room(tgt=(0,-.5,1.0),ke=55);s.waves(t,.7,far=.22);j=.0025+.0055*u;dy=0
            if sh=='h15':
                s.egg.matrix_basis=M.Translation((.06+j*math.sin(t*67),-.78+j*.5*math.sin(t*53),.968))@M.Rotation(.10*math.sin(t*41)*(.3+u),4,'Y');[setattr(o,'hide_render',t<(.75,1.15,1.5)[i]) for i,o in enumerate(s.crk)];s.stand(C,.10,-.08,t=t,lean=.42*ease(t/.9),head=(-.05,0,0),L=((.24,-.42,.94),(0,-1,0),(0,0,-1),fl),R=((-.24,-.42,.94),(0,-1,0),(0,0,-1),fl));s.stand(K,-.48,.05,t=t,lean=.06,head=(.14,.28,0),R=((-.20,-.35,.96),(.1,-1,0),(0,0,-1),fl));C.face(brow=.7,up=.5,blink=bl(.7),smile=-.05,gaze=(.06,-.78,.97));K.face(frown=.3,brow=.4,up=.3,blink=bl(1.2),gaze=(.06,-.78,.97));aim(cam,mix((.20,-2.15,1.42),(.09,-1.48,1.22),ease(u)),mix((-.08,-.3,1.14),(.03,-.5,1.08),ease(u)),lens=33)
            else:
                q=t;rc=ease(t/.12);s.stand(C,.10,-.08,t=t,lean=.42-.46*rc,head=(-.10*rc,0,0),L=(mix((.24,-.42,.94),(.34,-.24,1.30),rc),mix((0,-1,0),(.4,-.2,1),rc),mix((0,0,-1),(0,-1,.2),rc),dict(curl=.1,spread=.25)),R=(mix((-.24,-.42,.94),(-.34,-.24,1.30),rc),mix((0,-1,0),(-.4,-.2,1),rc),mix((0,0,-1),(0,-1,.2),rc),dict(curl=.1,spread=.25)));s.stand(K,-.52,.10,t=t,head=(0,.45,0),lean=-.06*rc,R=((-.15,-.30,1.25),(.5,-.2,.8),(0,1,0),dict(curl=.4)));[setattr(o,'hide_render',t<.09) for o in G['splat']];C.face(blink=1 if t<.75 else bl(1.05),open=.25,sad=.7,brow=.6,up=.3);K.face(up=.9,brow=1,open=.3*(t<.6),smile=.2+.8*ease((t-.6)/.3),gaze=C.Mh.translation)
                for i,o in enumerate(s.yk+s.sh):
                    r=random.Random(i);a,b=r.uniform(0,6.28),r.uniform(.1,1.2);v=r.uniform(1.2,3.4);x=.06+v*math.cos(a)*math.cos(b)*q;y=-.78+v*math.sin(a)*math.cos(b)*q*.7;z=.97+v*math.sin(b)*q-4.9*q*q;tb=abs(x)<1.4 and abs(y+.78)<.35;z=max(z,.905 if tb else .01);o.location=(x,y,z);k=r.uniform(.5,1.2)*(1.3 if i<len(s.yk) else 1);o.scale=(k,k,k*(.25 if z in(.905,.01) else 1));o.rotation_euler=(q*9*r.random(),q*8,0)
                aim(cam,mix((.10,-1.6,1.28),(-.05,-2.1,1.45),ease(u)),mix((.04,-.5,1.12),(-.14,-.1,1.24),ease(u)),lens=32)
        elif sh in('h17','h25','h26','h27'):
            vis('lab','bench','K',*(['mag'] if sh!='h26' else []),*(['pop'] if sh!='h25' else []),*(['bowl'] if sh in('h26','h27') else []),*(['cloth'] if sh=='h26' else []),*(['stain'] if sh!='h17' else []));s.room();s.bw.matrix_basis=M.Translation((-.45,-.78,.90))
            if sh!='h25':s.popf(9,wide=1.1)
            if sh=='h17':q=ease((t-.75)/.25);s.stand(K,0,0,t=t,head=(.06-.10*q,.10*(1-q),0),R=(mix((-.07,-.24,1.12),(-.25,-.30,1.36),q),mix((.3,-.1,1),(.08,-.10,1),q),mix((0,1,0),(.3,-1,0),q),dict(curl=1.3,index=mix(1.1,.03,q),thumb=.9)),L=((.14,-.26,1.02),(-1,-.2,.1),(0,1,0),dict(curl=.6)));K.face(frown=.6*(1-q),brow=.9*q,up=.8*q,smile=.7*q,open=.18*q*(t<1.5),blink=max(.2*(1-q),bl(.5,1.6)),gaze=(.3,-2,1.9) if q<.5 else (0,-3,1.5));aim(cam,mix((.3,-1.85,1.5),(.1,-1.35,1.45),ease(u)),(-.04,0,1.34),lens=32)
            elif sh=='h25':q=ease((t-.1)/.25);s.stand(K,0,0,t=t,lean=.08*q,head=(.0,0,.06*q),R=(mix((-.235,-.06,.80),(-.10,-.46,1.20),q),mix((0,-.1,-1),(.14,-1,.10),q),mix((1,0,0),(.3,0,-1),q),dict(curl=1.35,index=.05,thumb=.9)));K.face(brow=.8*q,smile=.6,up=.2,open=(.12+.1*math.sin(t*16))*(t<1),blink=bl(.45),gaze=(0,-3,1.45));aim(cam,mix((.15,-1.95,1.48),(.05,-1.65,1.46),ease(u)),(.0,-.05,1.28),lens=32)
            elif sh=='h26':
                q=ease((t-.72)/.25);a=.05*math.sin(t*5);s.stand(K,0,.05,t=t,head=(.05,mix(.38,-.38,q),0),L=((.30,-.34,1.16+a*(1-q)+.05*(1-q)),(.1,-1,.15),(0,.1,1),dict(curl=.35,spread=.12)),R=((-.30,-.34,1.16+.05*q+a*q),(-.1,-1,.15),(0,.1,1),dict(curl=.35,spread=.12)));s.clo.location=hm(K,1)@V((0,.045,-.07));b=hm(K,0)@V((0,.022,-.07));s.bw.matrix_basis=M.Translation(b);K.face(brow=.5,frown=.3*(1-q),smile=mix(-.3,.9,q),blink=bl(.72),gaze=(.35,-.5,1.2) if q<.5 else (-.35,-.5,1.2));aim(cam,mix((.1,-1.95,1.55),(.0,-1.75,1.5),ease(u)),(0,-.1,1.24),lens=30)
            else:
                q=ease((t-.15)/.35);p=mix((-.25,-.50,1.02),(-.045,-.225,1.375),q);s.stand(K,0,0,t=t,head=(-.02,0,-.05),R=(mix((-.25,-.50,1.02),(-.13,-.21,1.29),q),mix((.1,-1,-.2),(.75,-.1,.75),q),mix((0,0,-1),(0,1,0),q),dict(curl=.8,index=.6,thumb=.8)));o=s.pc[0];o.location=hm(K,0)@V((-.02,.040,-.115));o.scale=(1.3 if t<.62 else .001,)*3;K.face(smile=.9,brow=.4,open=.2*(.35<t<.62)+.10*(t>.62)*abs(math.sin(t*12)),blink=bl(1.15),gaze=(0,-3,1.45));K.eyes[0][1].rotation_euler=(mix(K.eyes[0][1].rotation_euler.x,.47,max(0,1-abs(t-1.2)/.16)),0,0);aim(cam,mix((.1,-1.65,1.47),(.02,-1.9,1.5),ease(u)),(0,0,1.32),lens=32)
        elif sh=='h18':
            vis('food');s.mood('#1B5A66',1.1,(0,0,1),0,key=(-.8,-1.8,1.4),ke=34,kc='#FFE9C8',rim=(.9,1.0,1.0),re=22,tgt=(0,0,0));q=ease(t/1.2)
            for i,e in enumerate(s.mol):r=random.Random(i*3+1);a=r.uniform(0,6.28);k=math.sqrt(r.random())*.9;x,z=.285*k*math.cos(a),.172*k*math.sin(a);j=.010*q;e.location=(x+j*math.sin(t*47+i*2),-.090,z+j*math.sin(t*53+i));e.rotation_euler=(0,(t*(2+14*q)+i)*(1 if i%2 else -1),0)
            for i,o in enumerate(s.fw):
                x0=-.36+.18*i;pts=[]
                for j in range(26):z=.95-.95*min(1,j/25)*clamp(t/.7)-.04*0;pts.append((x0*.8+.035*math.sin(z*26+t*16+i),-.10,z))
                settube(o,pts)
            c=s.fd;aim(cam,mix((.25,-1.9,.40),(.05,-1.5,.20),ease(u)),mix((0,0,.04),(0,0,-.03),ease(u)),lens=40)
        elif sh=='h19':
            vis('lab','bench','cav','waves','K');s.room(tgt=(0,-.6,1.2),ke=60);s.cv.location=(0,-.74,.92);q=ease((t-1.35)/.45);s.door.rotation_euler=(0,0,mix(-1.95,0,q))
            for i,o in enumerate(s.wv):w=(t*.9+i/7)%1;k=abs(((w*3)%2)-1);o.location=(.30*math.sin(i*2.1+t*2.5),-.72,.98+.52*k);o.rotation_euler=(0,0,0);z=(.07+.10*math.sin(pi*w))*(1-q);o.scale=(max(.001,z),)*3
            hd=s.door;bpy.context.view_layer.update();a=mix(-1.95,0,q);hx=V((-.465,-.33-.74,1.25))+V((.84*math.cos(a)+.03*math.sin(a),.84*math.sin(a)-.06,0));s.stand(K,-.10,.10,t=t,lean=.05,head=(.05,.05,0),L=((.35,-.25,1.62),(.1,-1,.1),(0,0,-1),dict(curl=.3)),R=((-.35,-.25,1.62),(-.1,-1,.1),(0,0,-1),dict(curl=.3)));K.face(smile=.7,brow=.4,blink=bl(1.0),gaze=(0,-.8,1.3));aim(cam,mix((.55,-2.75,1.75),(.15,-2.35,1.62),ease(u)),(0,-.5,1.36),lens=31)
        elif sh in('h20','h21','h22'):
            vis('lab','rad','K',*(['C','cart'] if sh=='h22' else []));s.room();s.rd.matrix_basis=M.Identity(4)
            if sh=='h20':q=ease(t/1.0);s.stand(K,-.72,-.05,t=t,head=(0,.35,0),L=(mix((.235,-.06,.80),(.36,-.20,1.28),q),mix((0,-.1,-1),(1,-.2,.1),q),mix((-1,0,0),(0,-.2,1),q),dict(curl=.1,spread=.15)));K.face(smile=1,brow=.6,blink=bl(1.1),gaze=(0,-3,1.5));aim(cam,mix((.35,-1.5,1.5),(.15,-3.4,1.45),ease(u*1.1)),mix((0,-.3,1.35),(-.22,0,1.05),ease(u*1.1)),lens=31)
            elif sh=='h21':q=ease((t-.25)/.35);a=.03*math.sin(t*7);s.stand(K,-.66,-.16,t=t,head=(-.05,.25*q,0),L=(mix((.235,-.06,.80),(.20,-.10,1.74+a),q),mix((0,-.1,-1),(1,0,0),q),mix((-1,0,0),(0,0,-1),q),dict(curl=.03,spread=0,thumb=.3)));K.face(brow=.8*q,up=.4,smile=.5,blink=bl(.9),gaze=(0,-.3,1.8) if t>.3 else (0,-3,1.4));aim(cam,mix((-.1,-3.3,.9),(-.22,-3.0,1.15),ease(u)),(-.24,0,1.08),lens=30)
            else:
                x=mix(.35,-.10,u);s.cart.location=(x,.2,0);s.rd.matrix_basis=M.Translation((x,.2,.19+.004*math.sin(t*31)))@M.Rotation(.012*math.sin(t*6),4,'Y')
                for P,dy,pz in((K,-.20,0),(C,.42,1.3)):px=x+.92;PP(P,(px,.2+dy,0),-pi/2,lean=.48,head=(-.35,0,0),L=((.15,-.42,1.22),(0,-.3,1),(0,-1,0),dict(curl=.05)),R=((-.15,-.42,1.14),(0,-.3,1),(0,-1,0),dict(curl=.05)),feet=walkfeet((px+.25,.2+dy,0),-pi/2,t*5+pz,.20))
                K.face(blink=.75+.2*math.sin(t*9),frown=.8,sad=.3,open=.2,smile=-.4);C.face(blink=.6,frown=.8,open=.25);aim(cam,mix((.5,-4.0,1.35),(.25,-3.7,1.3),ease(u)),(x+.35,.1,1.05),lens=31)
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
