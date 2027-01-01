"""Ролик 05 «Зачем солдаты привязали банки к винтовкам» (Галлиполи, 1915).  python film.py still|render OUT [план…]"""
import sys,os,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
FPS=24;TOTAL=58.0
B=[('c01',0),('c02',1.62),('c03',3.36),('c04',6.72),('c05',10.24),('c06',11.9),('c07',14.56),('c08',17.34),('c09',18.54),('c10',19.86),('c11',22.22),('c12',25.16),('c13',27.24),('c14',29.22),('c15',32.68),('c16',35.94),('c17',36.92),('c18',39.0),
('c19',40.72),('c20',41.84),('c21',42.68),('c22',44.66),('c23',47.86),('c24',51.26),('c25',53.42),('c26',54.68),('c27',56.16)]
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
        s.W=bpy.context.scene.world.node_tree.nodes['Background'];s.sun=light('SUN',(0,0,5),(0,0,0),3,'#FFFFFF',.02);s.key=light('AREA',(0,-3,3),(0,0,1),100,'#FFFFFF',1.2);s.rim=light('AREA',(0,3,3),(0,0,1),100,'#A7DCEA',1.2);s.key.visible_glossy=s.rim.visible_glossy=False
        R=random.Random(5);wood=mat('#8A6242',.6,bump=('noise',18,.35),var=.12);old=mat('#7A6650',.85,bump=('noise',12,.5),var=.15);steel=mat('#59636A',.35,.85);dk=mat('#20282C',.5);cloth=mat('#CDBE9C',.95,bump=('noise',30,.5));rope=mat('#F0E6CC',.9)
        kh='#8E8258'
        def gear(P,col):
            b=mat(col,.8,bump=('noise',16,.3));torus(.155,.018,b,par=P.tor,loc=(0,0,.02),scale=(1.02,.80,1.4))
            for x in(-.085,.085):box((.055,.035,.065),b,par=P.tor,loc=(x,-.125,.055),bev=.01);tube([(x,-.118,.06),(x*1.05,-.128,.24),(x*1.05,.08,.40),(x*.95,.0,.475)],.011,b,par=P.tor)
            for i in range(4):ball((.009,.005,.009),mat('#C9B27A',.35,.7),10,par=P.tor,loc=(0,-.118-.006*(i in(1,2)),.10+.09*i))
            for _,f in P.leg:
                ball((.064,.088,.056),cloth,20,shape=lambda p:(p.x,p.y,max(p.z,-.5)),par=f,loc=(0,.012,.002))
                for y in(-.05,0,.05):torus(.058,.014,cloth,par=f,loc=(0,y,.004),rot=(pi/2,.12*(1 if y else -1),0),scale=(1.05,.92,1))
        def slouch(P,c='#9A8B60'):
            m=mat(c,.9,bump=('noise',24,.3));bm=bmesh.new();n=48;rg=[]
            for r,z in((.135,.100),(.165,.088),(.205,.082),(.250,.088)):rg.append([bm.verts.new((r*math.sin(a),r*1.05*math.cos(a),z+.05*((r-.135)/.115)**2*max(0,math.sin(a))**2)) for a in [2*pi*i/n for i in range(n)]])
            for a,b in zip(rg,rg[1:]):
                for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
            o=frombm(bm,m,par=P.head,loc=(0,.012,0));o.modifiers.new('s','SOLIDIFY').thickness=.008
            loft([(.088,.150,.160),(.13,.150,.160),(.19,.138,.150),(.222,.115,.128),(.226,.06,.09),(.212,.01,.03)],m,par=P.head,loc=(0,.012,0));torus(.151,.011,mat('#5E5238',.9),par=P.head,loc=(0,.012,.108),scale=(1,1.06,1.2))
        def kab(P):
            m=mat('#8C8468',.95,bump=('noise',26,.5));ball((.165,.178,.135),m,36,shape=lambda p:(p.x*(1-.18*max(0,p.z)),p.y,max(p.z,-.25)),par=P.head,loc=(0,.014,.115));
            for k in(-1,1):tube([(k*-.155,-.06,.10),(0,-.175,.15+.02*k),(k*.15,-.05,.17),(k*.12,.10,.20)],.016,m,par=P.head)
            torus(.160,.016,m,par=P.head,loc=(0,.014,.092),scale=(1,1.08,1))
        def aus(**k):P=Person(cloth=kh,pants='#857A54',knit=False,**k);gear(P,'#7A5A3A');slouch(P);return P
        s.K=grp('K',lambda:aus(hair='#5A3A22',style='under',eye='#4A86A8',nose=.95,jaw=.25,face=(1,1,1),width=.98,brow=1.))
        s.M1=grp('M1',lambda:aus(hair='#2B1B14',style='under',skin='warm',beard='#3A281C',nose=1.25,jaw=.1,face=(1.06,1,.96),width=1.16,h=.98))
        s.M2=grp('M2',lambda:aus(hair='#C58A4A',style='under',skin='pale',eye='#5A8A6A',nose=1.05,jaw=.45,face=(.94,1,1.05),width=.92,h=1.03))
        def tur(**k):P=Person(cloth='#7E8068',pants='#74765F',knit=False,**k);gear(P,'#5A4632');kab(P);return P
        s.T1=grp('T1',lambda:tur(hair='#1E1512',style='under',skin='warm',eye='#5A4630',nose=1.3,jaw=.2,width=1.06,brow=1.3))
        s.T2=grp('T2',lambda:tur(hair='#33241A',style='under',skin='light',eye='#4A4A36',beard='#33241A',nose=1.1,jaw=.1,width=1.14,brow=1.2))
        PEO.update(K=s.K,M1=s.M1,M2=s.M2,T1=s.T1,T2=s.T2)
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face);P.on=True;P.pose()
        # простые фигуры для дальних рядов (общая геометрия)
        kc,kp,sk,hc=mat('#8E8258',.9),mat('#6E6444',.9),mat('#D9A487',.6),mat('#9A8B60',.9)
        def sims(n,name):
            out=[];a=None
            for i in range(n):
                e=empty()
                if a is None:
                    a=[loft([(.80,.14,.10),(1.0,.155,.11),(1.25,.18,.115),(1.33,.10,.08)],kc,par=e),ball((.10,.11,.13),sk,16,par=e,loc=(0,-.01,1.49)),cyl(.21,.012,hc,seg=24,par=e,loc=(0,0,1.56)),cyl(.12,.11,hc,.10,seg=20,par=e,loc=(0,0,1.61)),box((.26,.14,.30),kp,par=e,loc=(0,.17,1.12),bev=.04),capsule((-.19,0,1.25),(-.20,.08,.90),.045,kc,par=e),capsule((.19,0,1.25),(.20,.08,.90),.045,kc,par=e)];L=[capsule((0,0,0),(0,0,-.76),.072,kp,par=empty(e,(x,0,.82)),r2=.055) for x in(-.08,.08)]
                else:
                    for o in a:dup(o,e,o.location,o.rotation_euler,o.scale)
                    L=[dup(L0[0],empty(e,(x,0,.82)),L0[0].location,L0[0].rotation_euler,L0[0].scale) for x in(-.08,.08)]
                if i==0:L0=L
                out.append((e,[l.parent for l in L]))
            return out
        s.far=grp('far',lambda:sims(16,'f'));s.sit=grp('sit',lambda:sims(14,'s'))
        # поле: траншея солдат (y −1.1…0.5), нейтральная полоса, траншея напротив (y 9…10.5)
        GZ=1.38
        def prof(x,y):
            k=.22*math.sin(x*.55)*ease((abs(x)-2)/3);y-=k;ch=lambda a,b:ease((y-a)/.10)*(1-ease((y-b+.10)/.10));z=GZ+.05*math.sin(x*1.1+y*.7)*math.cos(y*.9)
            if y>10.8:z+=3.5*ease((y-12)/16)*(.7+.3*math.sin(x*.3))
            if y<-1.5:z+=.25*math.sin(x*.4)
            return z*(1-ch(-1.15,.55))*(1-ch(8.95,10.6))+.02*math.sin(x*3+y*5)
        s.prof=prof
        def field():
            ys=[-9+.5*i for i in range(15)]+[-1.4,-1.2,-1.17,-1.13,-1.09,-1.05,-.9,-.6,-.3,0,.25,.43,.46,.49,.52,.55,.58,.75]+[1+.4*i for i in range(20)]+[8.9,8.95,8.98,9.02,9.05,9.2,9.6,10,10.4,10.5,10.54,10.58,10.62,10.9]+[11.5+1.2*i for i in range(18)]
            xs=[-18+.2*i for i in range(181)];bm=bmesh.new();V_=[[bm.verts.new((x,y+.22*math.sin(x*.55)*ease((abs(x)-2)/3),prof(x,y+.22*math.sin(x*.55)*ease((abs(x)-2)/3))+R.uniform(-.008,.008))) for x in xs] for y in ys]
            for a,b in zip(V_,V_[1:]):
                for i in range(len(xs)-1):bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
            frombm(bm,mat('#8F7452',.97,bump=('noise',9,.6),var=.16))
            bag=ball((.235,.13,.085),mat('#B5A57C',.95,bump=('noise',34,.45),var=.14),20,shape=lambda p:tuple(math.copysign(abs(c)**.62,c) for c in p),loc=(0,-40,0))
            sh=lambda x:.22*math.sin(x*.55)*ease((abs(x)-2)/3)
            for y0,sg in((.66,1),(8.86,-1),(-1.28,-1),(10.74,1)):
                for r_ in range(2 if y0 in(.66,8.86) else 1):
                    x=-12+.2*r_
                    while x<12:
                        if not(y0==.66 and r_==1 and abs(x)<.30):dup(bag,None,(x+R.uniform(-.02,.02),y0+sh(x)+R.uniform(-.02,.02),GZ+.05+.145*r_),(R.uniform(-.06,.06),R.uniform(-.06,.06),R.uniform(-.1,.1)),(R.uniform(.9,1.05),1,R.uniform(.95,1.1)))
                        x+=.45
            pl=box((.10,.035,1.45),old,loc=(0,-41,0),bev=.008);hp=box((1.25,.03,.15),old,loc=(0,-42,0),bev=.008);db=box((.10,.9,.03),old,loc=(0,-43,0),bev=.006)
            for i in range(-9,9):
                x=i*1.3+.55
                for y in(.455,-1.06,9.06,10.49):dup(pl,None,(x,y+sh(x),.70));[dup(hp,None,(x+.65,y+(.02 if y in(.455,10.49) else -.02)+sh(x),z),(0,R.uniform(-.02,.02),0)) for z in(.35,.62,.89,1.16)]
            for i in range(-70,70):dup(db,None,(i*.17,-.32+sh(i*.17),.045),(0,R.uniform(-.02,.02),R.uniform(-.04,.04)))
            # проволока
            for y in(3.4,5.9):
                for i in range(-8,9):q=(i*1.4+R.uniform(-.2,.2),y+R.uniform(-.2,.2));capsule((*q,1.3),(q[0]+R.uniform(-.1,.1),q[1],2.05),.028,old)
                for z in(1.62,1.95):tube([(-12+.3*i,y+.10*math.sin(i*1.9),z+.09*math.cos(i*1.9)) for i in range(81)],.006,steel,res=3)
            for _ in range(40):x,y=R.uniform(-10,10),R.uniform(1.5,8.3);q=R.uniform(.05,.16);ball((q,q,q*.6),mat('#7D6B52',.95,bump=('noise',8,.8)),10,loc=(x,y,prof(x,y)),rot=(0,0,R.random()*6))
        grp('field',field)
        s.lamp=grp('lamp',lambda:(box((.10,.10,.15),mat('#FFE2A0',.4,emit=5),loc=(-1.75,-.98,1.10),bev=.01),box((.13,.13,.02),dk,loc=(-1.75,-.98,1.19)),box((.13,.13,.02),dk,loc=(-1.75,-.98,1.01)),light('POINT',(-1.75,-.85,1.12),(0,0,0),16,'#FFD08A',.08)))
        # винтовка: ствол к +Y, спусковой крючок в (0,0,1.47)
        def rifle():
            e=empty()
            sec=[(-.42,.022,.060,1.465),(-.36,.024,.062,1.468),(-.20,.021,.040,1.497),(-.10,.019,.026,1.515),(-.02,.021,.027,1.525),(.10,.024,.030,1.527),(.45,.021,.026,1.533),(.66,.019,.022,1.537),(.70,.012,.014,1.537)]
            bm=bmesh.new();rg=[[bm.verts.new((a*math.copysign(abs(math.cos(q))**.8,math.cos(q)),y,z+b*math.copysign(abs(math.sin(q))**.8,math.sin(q)))) for q in[2*pi*i/20 for i in range(20)]] for y,a,b,z in sec]
            for a,b in zip(rg,rg[1:]):
                for i in range(20):bm.faces.new((a[i],a[(i+1)%20],b[(i+1)%20],b[i]))
            bm.faces.new(rg[0]);bm.faces.new(rg[-1][::-1]);frombm(bm,wood,sub=1,par=e);box((.046,.012,.120),steel,par=e,loc=(0,-.424,1.465),bev=.005)
            cyl(.0125,.80,steel,par=e,loc=(0,.42,1.560),rot=(pi/2,0,0));cyl(.018,.20,steel,par=e,loc=(0,.02,1.558),rot=(pi/2,0,0));capsule((.015,-.05,1.56),(.060,-.065,1.525),.006,steel,par=e);ball((.012,.012,.012),steel,14,par=e,loc=(.064,-.066,1.520));box((.030,.085,.055),steel,par=e,loc=(0,.085,1.478),bev=.006);box((.006,.016,.022),steel,par=e,loc=(0,.79,1.582),bev=.002);box((.03,.03,.016),steel,par=e,loc=(0,.14,1.580),bev=.003)
            for y in(.34,.655):torus(.026,.004,steel,par=e,loc=(0,y,1.545),rot=(pi/2,0,0),scale=(1,1.15,1.4))
            torus(.036,.0038,steel,par=e,loc=(0,.0,1.478),rot=(0,pi/2,0),scale=(.92,1.1,1));s.trg=empty(e,(0,.006,1.497));tube([(0,0,0),(0,.002,-.014),(0,-.003,-.026),(0,.006,-.040)],.0042,steel,par=s.trg);return e
        s.rf=grp('rifle',rifle)
        def stand():
            capsule((-.090,-.115,0),(-.090,-.115,1.47),.016,old);capsule((-.095,-.115,1.447),(.022,-.115,1.447),.0075,wood);capsule((0,-.275,0),(0,-.275,1.31),.019,old);box((.13,.115,.016),wood,loc=(0,-.232,1.256),bev=.004)
        grp('rig',stand)
        im=mat('#AEB7BA',.3,.85);om=mat(OR,.38)
        def tin(r,bail):
            e=empty();loft([(0,r,r),(.10,r,r)],om,par=e,cap=False).modifiers.new('s','SOLIDIFY').thickness=.0015;loft([(.001,r-.003,r-.003),(.10,r-.003,r-.003)],im,par=e,cap=False);cyl(r-.001,.004,im,par=e,loc=(0,0,.003))
            for z in(.0015,.100):torus(r,.0026,im,par=e,loc=(0,0,z))
            for z in(.034,.050,.066):torus(r,.0014,om,par=e,loc=(0,0,z))
            if bail:tube([(0,-r,.094),(0,-r*.8,.135),(0,0,.165),(0,r*.8,.135),(0,r,.094)],.0022,im,par=e);[ball((.004,.004,.004),im,8,par=e,loc=(0,k*r,.092)) for k in(-1,1)]
            return e
        s.up=grp('tins',lambda:tin(.048,0));s.lo=grp('tins',lambda:tin(.054,1))
        wt=mat('#8FD3EA',.06,emit=.12);s.wu=grp('wu',lambda:cyl(.0445,.002,wt,par=s.up,loc=(0,0,.05),bev=0));s.wl=grp('wl',lambda:cyl(.0505,.002,wt,par=s.lo,loc=(0,0,.02),bev=0))
        s.drop=grp('drop',lambda:[ball((.0062,.0062,.0085),mat('#CDEFFA',.05,emit=.5),16,shape=lambda p:(p.x*(1-.45*max(0,p.z)),p.y*(1-.45*max(0,p.z)),p.z)) for _ in range(2)]);s.rip=grp('drop',lambda:torus(.012,.0012,mat('#E6F8FF',.1,emit=.5)))
        s.str=grp('str',lambda:tube([(0,0,0)]*5,.0024,rope,nurbs=False));s.knot=grp('str',lambda:torus(.0065,.003,rope))
        s.stm=grp('stm',lambda:tube([(0,0,0)]*5,.006,mat('#BDE8F6',.05,emit=.3)))
        s.can=grp('can',lambda:(lambda e:(ball((.085,.045,.10),mat('#4E6670',.8,bump=('noise',40,.3)),28,par=e),cyl(.018,.04,im,par=e,loc=(0,0,.11)),torus(.019,.004,im,par=e,loc=(0,0,.13)),torus(.088,.006,mat('#7A5A3A',.8),par=e,rot=(pi/2,0,0),scale=(1,1.16,1)),e)[-1])(empty()))
        s.nail=grp('nail',lambda:(lambda e:(cyl(.0042,.11,im,.0008,par=e,loc=(0,0,-.055)),cyl(.009,.004,im,par=e,loc=(0,0,-.110)),e)[-1])(empty()))   # остриё в начале координат, смотрит в +Z
        def arm(sk_):h=Hand(sk_,-1);c=mat(kh,.9,bump=('noise',14,.35));return h,tube([(0,0,0)]*3,.052,c),torus(.044,.011,c)
        s.H=grp('H',lambda:arm('#E9A987'))
        def flash():
            e=empty();f=mat('#FFF3C0',.5,emit=14);bm=bmesh.new()
            for i in range(7):
                a=i*2*pi/7;u=V((math.cos(a),0,math.sin(a)));v=V((-math.sin(a),0,math.cos(a)));l=.16+.07*(i%2);bm.faces.new([bm.verts.new(p) for p in(u*.01-v*.022,u*.01+v*.022,u*l+V((0,.10,0)))])
            frombm(bm,f,smooth=False,par=e);loft([(0,.012,.012),(.07,.035,.035),(.20,.022,.022),(.30,.002,.002)],f,par=e,rot=(-pi/2,0,0));light('POINT',(0,.1,0),(0,0,0),60,'#FFE9B0',.1).parent=e;return e
        s.fl=grp('fl',flash);s.smk=grp('smk',lambda:[ball(1,mat('#C9CCC8',1,alpha=.16),14) for _ in range(7)])
        s.fls=grp('fls',lambda:[(lambda e:(ball((.10,.10,.10),mat('#FFF3C0',.5,emit=16),12,par=e),light('POINT',(0,0,.1),(0,0,0),60,'#FFE9B0',.15).__setattr__('parent',e),e)[-1])(empty()) for _ in range(3)])
        # небо
        def stars():
            bm=bmesh.new()
            for _ in range(260):a=R.uniform(0,2*pi);z=R.uniform(.03,1);r=math.sqrt(1-z*z);bmesh.ops.create_icosphere(bm,subdivisions=1,radius=R.uniform(.05,.14),matrix=M.Translation((90*r*math.cos(a),90*r*math.sin(a),90*z)))
            return frombm(bm,mat('#FFFFFF',.5,emit=1.6))
        grp('stars',stars);s.moon=grp('moon',lambda:ball((3.2,3.2,3.2),mat('#F4F1DC',.9,emit=1.7),40))
        # берег: море y<0, склон y>6
        def cz(x,y):return -.5+.75*ease((y+1.6)/4.5)+9.5*ease((y-5)/17)*(.80+.20*math.sin(x*.23+1))*(1-.35*math.exp(-(x/2.6)**2)*(1-ease((y-14)/8)))+.10*math.sin(x*.8+y*.6)*ease((y-3)/4)
        s.cz=cz
        def coast():
            bm=bmesh.new();n=150;V_=[[bm.verts.new((x:=-42+84*i/n,y:=-4+46*j/110,cz(x,y)+R.uniform(-.02,.02)*(y>4))) for i in range(n+1)] for j in range(111)]
            for a,b in zip(V_,V_[1:]):
                for i in range(n):bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
            frombm(bm,mat('#A58C64',.97,bump=('noise',5,.7),var=.22))
            gm=mat('#6F7A4C',.95,bump=('noise',18,.8),var=.2);b0=ball((.34,.34,.24),gm,12,loc=(0,-300,0))
            for _ in range(190):
                x,y=R.uniform(-32,32),R.uniform(6.5,30)
                if abs(x)<2.2+.05*y and y<20:continue
                q=R.uniform(.7,2.1);dup(b0,None,(x,y,cz(x,y)+.05),(0,0,R.random()*6),(q,q*R.uniform(.7,1.2),q))
            # причал, ящики
            [box((1.5,.16,.05),old,loc=(-3.2,1.2-.2*i,.42),bev=.008) for i in range(38)];[capsule((-3.2+k,1-1.4*i,-.6),(-3.2+k,1-1.4*i,.62),.06,old) for i in range(6) for k in(-.75,.75)]
            for x,y,z,a in((3.6,3.4,0,.2),(4.5,3.7,0,-.1),(4.0,3.5,.55,.5),(-6.2,3.6,0,.3),(-5.4,4.1,0,0)):box((.8,.55,.52),wood,loc=(x,y,cz(x,y)+.26+z),rot=(0,0,a),bev=.02)
        grp('coast',coast)
        s.sea=grp('coast',lambda:box((240,140,.1),mat('#2C5A68',.16,bump=('noise',1.3,.55)),loc=(0,-67.5,-.05),bev=0))
        def ship(x,y,k=1,f=2):
            e=empty(None,(x,y,-.2),(0,0,.06));m=mat('#3E4A52',.7);m2=mat('#56636A',.7);win=mat('#FFE2A0',.4,emit=3);bm=bmesh.new();N_=14;rg=[]
            for i in range(N_+1):q=-1+2*i/N_;w=1.5*(1-abs(q)**3.2)+.03;rg.append([bm.verts.new((11*q+(.5*q if z>1 else 0),a*w*(.75 if z<.5 else 1),z+.5*abs(q)**3*(z>1))) for a,z in((-1,0),(-1,2.2),(1,2.2),(1,0))])
            for a,b in zip(rg,rg[1:]):
                for i in range(4):bm.faces.new((a[i],b[i],b[(i+1)%4],a[(i+1)%4]))
            frombm(bm,m,smooth=False,par=e);box((8,2.1,1.1),m2,par=e,loc=(0,0,2.7),bev=.06);box((4,1.8,.9),m2,par=e,loc=(-1,0,3.6),bev=.06)
            for i in range(f):cyl(.42,2.6,m,par=e,loc=(-2+2.4*i,0,5.0))
            for x_ in(-8,7.5):capsule((x_,0,2),(x_,0,7.2),.07,m,par=e)
            for i in range(9):box((.20,.05,.20),win,par=e,loc=(-3.4+.8*i,1.07,2.8),bev=0) if i%3 else None
            e.scale=(k,)*3;return e
        grp('coast',lambda:[ship(-15,-44,1.1),ship(9,-52,1.3,3),ship(30,-60,1.2)])
        def boat():
            e=empty();m=mat('#6E5844',.7,bump=('noise',10,.3));bm=bmesh.new();rg=[];N_=12
            for i in range(N_+1):q=-1+2*i/N_;w=.85*(1-max(0,-q)**2.6*.95-max(0,q)**4*.35);rg.append([bm.verts.new((w*a,2.6*q,z+.18*abs(q)**2.5)) for a,z in((-1,.62),(-.92,.25),(-.55,0),(0,-.08),(.55,0),(.92,.25),(1,.62))])
            for a,b in zip(rg,rg[1:]):
                for i in range(6):bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
            bm.faces.new(rg[-1]);o=frombm(bm,m,par=e);o.modifiers.new('s','SOLIDIFY').thickness=.05;[box((1.5,.22,.04),old,par=e,loc=(0,y,.38),bev=.01) for y in(-1.3,-.3,.7,1.7)];box((1.15,4.0,.03),old,par=e,loc=(0,-.1,.12),bev=.01);ow=[]
            for y in(-.8,.9):
                for k in(-1,1):q=empty(e,(k*.86,y,.66));capsule((-k*.5,0,.14),(k*1.5,0,-.42),.025,wood,par=q);box((.42,.13,.02),wood,par=q,loc=(k*1.62,0,-.46),rot=(0,k*.27,0),bev=.005);ow.append((q,k))
            return e,ow
        s.bt=grp('boats',lambda:[boat() for _ in range(3)])
    def mood(s,w,ws,sun,se,sc='#FFFFFF',key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.hide_render=se<=0;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def hand(s,pos,d,palm,frm,k=1.,**p):
        """отдельная рука: pos — запястье, d — куда пальцы, frm — откуда рукав"""
        h,a,c=s.H;h.pose(**p);h.place(pos,d,palm);pos=V(pos);f=V(frm);settube(a,[pos-V(d).normalized()*.02,pos.lerp(f,.5),f],[.86,1.05,1.2]);c.matrix_basis=M.Translation(pos-V(d).normalized()*.012)@V(d).to_track_quat('Z','Y').to_matrix().to_4x4();return h.e.matrix_basis
    def night(s,tgt,key,ke,rim=None,re=0,w='#2A4358',ws=.95,sun=(-.5,-.45,.75),se=1.5,kc='#FFEBD0'):s.mood(w,ws,sun,se,'#A9CBEF',key,ke,kc,rim,re,'#8FC4F0',tgt);s.moon.location=V((-26,70,34))
    def rig(s,sink=0,lvl_u=.8,lvl_l=0,pull=0,rec=0,end=None,sway=0):
        """механизм: sink — опускание нижней банки, end — куда идёт верёвка вместо крючка"""
        s.rf.location=(0,-rec,0);s.trg.rotation_euler=(-.45*pull,0,0);s.up.matrix_basis=M.Translation((0,-.177,1.265));lo=V((sway,-.115,1.02-sink));s.lo.matrix_basis=M.Translation(lo)@M.Rotation(-sway*1.5,4,'Y')
        s.wu.location=(0,0,.008+.085*lvl_u);s.wl.location=(0,0,.006+.085*lvl_l);tr=V((0,-.004-.014*pull-rec,1.466)) if end is None else V(end);settube(s.str,[tr,V((0,-.108,1.456)),V((0,-.1225,1.449)),V((0,-.1155,1.438)),lo+V((0,0,.152))]);s.knot.matrix_basis=M.Translation(tr)@M.Rotation(pi/2,4,'X')
    def shot(s,t,t0):
        """вспышка/отдача/дым выстрела в момент t0"""
        q=t-t0;on=0<=q<.085;s.fl.matrix_basis=M.Translation((0,.83,1.56))@M.Rotation(2.1*(q>.04),4,'Y')@M.Scale(1.3 if q<.045 else .8,4);r=random.Random(3)
        for i,o in enumerate(s.smk):
            k=clamp(q/1.1);a=(r.uniform(-1,1),r.uniform(0,1),r.uniform(.2,1));o.location=(a[0]*.22*k,.95+a[1]*.5*k+.15*i/7,1.56+a[2]*.45*k);o.scale=((.03+.17*k)*(q>0)*max(0,1-k)**.5+.0005,)*3
        return on,(.035*max(0,1-q/.22) if q>=0 else 0)
    def sims(s,L,pos,t,walk=1,yaw=0,sp=5.4):
        for i,(e,lg) in enumerate(L):
            if i>=len(pos):e.location=(0,0,-60);continue
            p=pos[i];e.location=(p[0],p[1],p[2]+.025*abs(math.sin(t*sp+i*1.7))*walk);e.rotation_euler=(.06*walk,0,(p[3] if len(p)>3 else yaw)+.04*math.sin(t*2+i));e.scale=(.96+.04*(i%3),)*3
            for k,o in zip((1,-1),lg):o.rotation_euler=(.42*math.sin(t*sp+i*1.7)*k*walk,0,0)
    def boats(s,P,t):
        for (e,ow),p in zip(s.bt,P):
            e.location=(p[0],p[1],p[2]+.05*math.sin(t*1.9+p[0]));e.rotation_euler=(.025*math.sin(t*1.6+p[0]),.03*math.sin(t*1.3+p[1]),p[3])
            for q,k in ow:q.rotation_euler=(0,-k*.13*math.sin(t*4),.42*k*math.cos(t*4))
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);K,M1,M2,T1,T2=s.K,s.M1,s.M2,s.T1,s.T2;br=math.sin(t*2);SKY=('stars','moon');TR=('field','lamp',*SKY);RG=('rifle','rig','tins','wu','str');fl=dict(curl=.35);hold=dict(curl=1.05,index=1.0,thumb=.85)
        walkarms=lambda ph:dict(L=((.24,-.10+.16*math.sin(ph),.98),(.1,-.5,-.9),(-1,0,0),fl),R=((-.24,-.10-.16*math.sin(ph),.98),(-.1,-.5,-.9),(1,0,0),fl))
        if sh=='c01':
            vis(*TR,*RG);s.rig(sway=.004*math.sin(t*2));s.night((0,0,1),(.9,-.9,2.6),26,(-4,.2,2.8),45);aim(cam,mix((4.6,-.55,1.95),(2.5,-.45,1.72),ease(u)),mix((-.5,-.15,1.15),(0,-.05,1.35),ease(u)),lens=27)
        elif sh in('c02','c20'):
            t0=.82 if sh=='c02' else .14;on,rc=s.shot(t,t0);vis(*TR,*RG,*(['fl'] if on else []),*(['smk'] if t>t0 else []),*(['wl'] if sh=='c20' else []));p=ease((t-t0+.12)/.12);s.rig(sink=.012+.014*p,lvl_u=.5,lvl_l=.7,pull=p,rec=rc,sway=.003*math.sin(t*5));s.night((0,0,1.4),(1.1,-.9,2.2),17,(-1.6,.5,2.5),22);k=.012*max(0,1-(t-t0)/.25)*math.sin(t*90)*(t>t0)
            if sh=='c02':aim(cam,mix((1.62,-.72,2.22),(1.42,-.58,2.12),ease(u)),(0,.33,1.36+k),lens=27)
            else:aim(cam,mix((-1.42,-.62,1.80),(-1.32,-.58,1.77),u),(0,.30,1.47+k),lens=27)
        elif sh in('c03','c05'):
            vis('coast','far','boats',*SKY);s.night((0,6,2),None,0,None,0,ws=.95,sun=(-.45,-.55,.6),se=2.3)
            if sh=='c03':
                s.sims(s.far,[(x:=-1.2+.55*(i%2)+.5*math.sin(i*.5),y:=3.2+.85*(i//2)-.5*t+.3*(i%2),s.cz(x,y)) for i in range(16)],t);s.boats([(-5.6,-4,0,.3),(1.5,-5.5+.2*t,0,0),(6,-9,0,-.3)],t);s.moon.location=(-10,82,34);aim(cam,mix((7,-27,9.5),(3.5,-20,7.2),ease(u)),mix((-1,6,4.2),(-1,8,5.2),ease(u)),lens=30)
            else:
                s.sims(s.far,[(-3.2+.45*(i%2)-.2,2.2-.75*(i//2)-.55*t,.46) for i in range(10)]+[(-2.6+.8*(i%3),4.6+.9*(i//3)-.5*t,s.cz(-2.6,4.6+.9*(i//3)-.5*t)) for i in range(6)],t);s.boats([(-5.3,-4.4,0,0),(-.9,-6-.7*t,0,0),(3.5,-12-.7*t,0,.15)],t);s.sun.rotation_euler=(-V((.3,-1,.55))).to_track_quat('-Z','Y').to_euler();s.moon.location=(16,-82,30);aim(cam,mix((1.0,12.5,8.6),(.2,10.5,7.4),ease(u)),mix((-1.5,-10,.5),(-1.5,-14,.8),ease(u)),lens=30)
        elif sh=='c04':
            vis(*TR,'K','M1','M2','far');s.night((.5,-.3,1.3),(3.6,-.9,2.5),60,(-2.5,.3,2.6),60);ph=t*5.2
            for i,(P,x0,y) in enumerate(((K,.35,-.12),(M1,-.75,-.58),(M2,-1.75,-.10))):
                x=x0+.42*t;r=(x,y,.06);f=ph+i*2.1;PP(P,r,YH+.03*math.sin(f),lean=.10,head=(.10+.03*math.sin(f*2),(.5*math.sin(t*1.5+i*1.9)),0),feet=walkfeet(r,YH,f,.20,.06),breath=br,**walkarms(f));P.face(frown=.3,brow=.3,smile=-.1,up=.2,blink=bl(.7+.5*i,2.4+.2*i),gaze=(x+2.5,y+.8*math.sin(t*1.5+i*1.9),1.55))
            s.sims(s.far,[(-3.0-.85*i+.42*t,-.55+.42*(i%2),.05,YH) for i in range(10)],t);aim(cam,mix((3.5,-.50,1.78),(3.75,-.40,1.66),u),(0,-.30,1.28),lens=33)
        elif sh=='c06':
            vis(*TR,'far');s.sims(s.far,[(-4+1.1*i+.3*math.sin(i*3),.05-.3*(i%2),.05,pi+.2*math.sin(i)) for i in range(8)]+[(-4+1.1*i+.3*math.sin(i*5),9.5+.2*(i%2),.05,.2*math.sin(i*2)) for i in range(8)],t,walk=0);s.night((0,4.5,1),(3,-2,7),260,(-3,12,7),260,ws=1.1,se=2.4);aim(cam,mix((1.2,-4.6,6.2),(.6,-4.2,10.0),ease(u)),mix((0,.6,.9),(0,5.4,.6),ease(u)),lens=29)
        elif sh in('c07','c23'):
            e=sh=='c23';vis(*TR,'T1','T2',*(['fls'] if e else []));s.night((0,9.4,1.6),(1.6,7.4,2.9),42,(-1.6,10.6,3.),60,ws=.8,sun=(-.4,-.7,.6),se=1.3);z=.36
            if not e:
                q=ease((t-.45)/.35);w=ease((t-1.95)/.3);PP(T1,(-.10,9.42,z),0,lean=.10*q,side=.05*q,head=(.02,mix(0,-.45,q)*(1-w),.10*q*(1-w)),R=(mix((-.26,-.26,1.10),(-.185,-.03,1.50),q),mix((.2,-1,.2),(.12,.05,1),q),mix((0,0,-1),(.5,-1,0),q),dict(curl=.25,spread=.1,thumb=.3)),L=((.22,-.30,1.14),(-.2,-1,0),(0,0,-1),fl),breath=br);T1.face(frown=.6*(1-w),brow=.2+.7*w,up=.3+.5*w,open=.12*w,smile=-.1,blink=bl(.4,1.9),gaze=(-.9+.9*w,2,1.7))
                PP(T2,(.60,9.55,z-.02),-.12,head=(.03,-.55*ease((t-1.2)/.3),0),breath=-br,L=((.24,-.26,1.10),(0,-1,0),(0,0,-1),fl),R=((-.20,-.28,1.10),(.2,-1,0),(0,0,-1),fl));T2.face(frown=.3,brow=.3,blink=bl(.9,2.3),gaze=T1.Mh.translation if t>1.2 else (0,0,1.5));aim(cam,mix((.55,6.5,1.95),(.25,7.25,1.92),ease(u)),(.22,9.4,1.80),lens=36)
            else:
                X=(.35,1.25,2.25);a=sum(max(0,1-abs(t-x-.18)/.28) for x in X)
                for i,(o,x) in enumerate(zip(s.fls,X)):on=0<=t-x<.09;o.location=((-1.6,.9,-.5)[i],.75,1.62 if on else -50);o.scale=(1,)*3
                PP(T1,(-.25,9.42,z-.13*a),pi*.80 if 0 else .32,lean=.06+.12*a,head=(.05,-.2,0),breath=br,R=((-.2,-.30,1.14+.10*a),(.2,-1,.1),(0,0,-1),fl),L=((.22,-.30,1.14+.10*a),(-.2,-1,.1),(0,0,-1),fl));T1.face(frown=.5,brow=.3,up=.5*a,smile=-.3,blink=max(bl(1.8),.8*a*(a>.8)),gaze=(.4,1,1.6));q=ease((t-1.5)/.3)
                PP(T2,(.62,9.50,z-.02-.13*a),-.30+.15*q,lean=.05+.10*a,head=(.03,mix(.15,-.55,q),0),breath=-br,R=((-.25,-.30,1.14),(.2,-1,.1),(0,0,-1),fl),L=(mix((.22,-.30,1.14),(.16,-.42,1.42),q),mix((-.2,-1,.1),(-.25,-1,.25),q),(0,0,-1),dict(curl=mix(.35,.9,q),index=.05)));T2.face(frown=.4,brow=.4,open=.25*max(0,math.sin(t*10))*(1.6<t<2.9),blink=bl(.9,2.6),gaze=(0,1,1.6) if q<.5 else T1.Mh.translation)
                if u<.42:k=u/.42;aim(cam,mix((.9,8.0,2.05),(.7,7.6,2.0),k),(-.3,.8,1.62),lens=44)
                else:k=(u-.42)/.58;aim(cam,mix((.45,6.9,1.98),(.25,7.2,1.92),ease(k)),(.18,9.4,1.76),lens=35)
        elif sh=='c08':
            vis(*TR);s.night((0,0,1),(.5,-.9,2.8),30,(-4,.2,2.8),40,ws=.8);aim(cam,mix((3.0,-1.5,3.3),(1.8,-1.3,2.9),ease(u)),mix((-.8,-.2,.5),(-1.4,-.2,.5),u),lens=28)
        elif sh=='c09':
            vis(*TR,'T1','T2','far');s.night((0,8,1.8),(1.6,4.4,3.2),75,(-2,11,3.4),90,ws=.85,se=1.6)
            for i,(P,x,y0,dl) in enumerate(((T1,-.35,9.0,0),(T2,.75,9.5,.12))):
                q=clamp((t-dl)/.55);z=mix(.45,GZ0:=1.42,ease(q));y=y0-.35*ease(q)-1.9*max(0,t-.35-dl);f=t*8+i*1.6;r=(x,y,max(z,s.prof(x,y)+.03) if y<8.9 else z);PP(P,r,0,lean=.24,head=(-.15,0,0),feet=walkfeet(r,0,f,.26,.07),**walkarms(f));P.face(frown=.9,open=.3,smile=-.2,gaze=(x*.5,0,1.7))
            s.sims(s.far,[((-3.6,-2.4,-1.5,1.9,2.8,3.8)[i],9.3-.35*ease(t/.5)-1.7*max(0,t-.3-.1*(i%3)),mix(.5,1.42,ease((t-.08*(i%3))/.5)),0) for i in range(6)],t,sp=8);aim(cam,mix((.5,3.3,1.95),(.3,3.7,2.05),u),(.1,8.6,2.2),lens=33)
        elif sh in('c10','c11'):
            vis(*TR,'K','rifle','rig','wu' if 0 else 'field',*(['tins'] if sh=='c11' else []));s.rf.location=(0,0,0);s.trg.rotation_euler=(0,0,0);s.night((.9,-.3,1.4),(2.9,-1.0,2.3),34,(-.6,.2,2.5),34);root=(.95,-.42,.05)
            if sh=='c10':
                q=ease((t-.25)/.35)*(1-ease((t-1.25)/.3));PP(K,root,YH-.05,head=(.06,1.0*q,0),R=((-.05,-.235,1.235),(.18,.16,1),(.1,1,0),dict(curl=1.0,index=.45,thumb=.5)),L=((.02,-.235,1.13),(-1,-.1,.05),(0,.3,-1),fl),breath=br);K.face(frown=.6,brow=.1,smile=-.25,up=.15,blink=bl(.3,1.3),gaze=(0,.2,1.5) if q>.5 else (2.6,-.55,1.25));aim(cam,mix((2.95,-.50,1.62),(2.55,-.48,1.60),ease(u)),(.5,-.22,1.42),lens=38)
            else:
                q=ease((t-.35)/.55);w=ease((t-1.5)/.3);H=mix((0,-.24,.98),(0,-.36,1.28),q);PP(K,root,YH-.05,head=(mix(.30,.10,q),.04*math.sin(t*2),.05*w),R=(H+V((-.062,.10,-.045)),(.10,-1,.45),(1,.1,0),dict(curl=.75,thumb=.6)),L=(H+V((.062,.10,-.045)),(-.10,-1,.45),(-1,.1,0),dict(curl=.75,thumb=.6)),breath=br);m=M.Translation(root)@Rz(YH-.05);c=m@V(H);K.face(brow=.3+.6*w,up=.2+.5*w,smile=.1+.8*w,frown=.4*(1-w),open=.15*w*(t<2.2),blink=bl(1.4,2.5),gaze=c);s.up.matrix_basis=M.Translation(c-V((0,0,.05)))@M.Rotation(.10*math.sin(t*2.2),4,'Y');s.lo.matrix_basis=M.Translation((0,0,-50));aim(cam,mix((2.75,-.48,1.58),(2.25,-.46,1.52),ease(u)),(.72,-.36,1.41),lens=40)
        elif sh=='c12':
            vis(*TR,'tins','H');s.night((0,.7,1.6),(1.2,-.3,2.5),16,(-1,1.4,2.3),16);q=ease(t/.75);bk=ease((t-1.0)/.5);a=V((.085,.62,1.512));c0=a+V((0,.08,.16))*(1-q);s.up.matrix_basis=M.Translation((-.085,.61,1.512));s.lo.matrix_basis=M.Translation(c0);w=c0+V((.10,-.17,.052))+V((.18,-.16,.05))*bk;s.hand(w,(-.75,.65,0),(.65,.75,0),w+V((.42,-.32,-.12)),curl=mix(.55,.2,bk),thumb=mix(.5,.1,bk));aim(cam,mix((.16,-.30,1.90),(.02,.08,1.80),ease(u)),(0,.62,1.56),lens=40)
        elif sh in('c13','c14','c15','c17','c18','c19'):
            on={'c13':('tins','wu','can','H',*(['stm'] if t>.42 else [])),'c14':('rifle','rig','tins','wu','str','H'),'c15':(*RG,'H','nail',*(['drop'] if t>2.5 else [])),'c17':(*RG,'wl','drop'),'c18':(*RG,'wl','drop'),'c19':(*RG,'wl')}[sh];vis('field','lamp',*SKY,*on);s.night((0,-.12,1.25),(.95,-.75,1.95),8.5,(-.7,.3,1.8),7,ws=.8)
            hole=V((0,-.1455,1.262))
            if sh=='c13':
                s.night((-.05,.6,1.6),(.9,-.3,2.5),15,(-1,1.4,2.3),15);s.up.matrix_basis=M.Translation((-.02,.60,1.512));s.lo.matrix_basis=M.Translation((.17,.64,1.512));lv=.05+.78*ease((t-.5)/1.3);s.wu.location=(0,0,.008+.085*lv);q=ease(t/.45);tl=mix(.3,1.95,q);mouth=V((-.125,.59,1.715));dr=V((math.sin(tl),0,math.cos(tl)));c=mouth-dr*.13;s.can.matrix_basis=M.Translation(c)@M.Rotation(tl,4,'Y')
                w=c+V((-.095,-.088,-.055));s.hand(w,(.86,.12,.48),(0,1,0),w+V((-.30,-.34,-.36)),curl=.45,thumb=.3);b=V((-.02,.595,1.52+.085*lv));settube(s.stm,[mouth,mouth+V((.034,0,-.004)),mix(mouth,b,.5)+V((.026,0,.022)),mix(mouth,b,.8)+V((.010,0,0)),b],[.9,1,.9,.8,.9]);aim(cam,mix((.12,-.16,2.02),(.02,.0,1.96),ease(u)),(-.05,.60,1.61),lens=37)
            elif sh=='c14':
                q=ease((t-.3)/1.3);bk=ease((t-2.2)/.5);tug=.010*math.sin(t*9)*(1.6<t<2.2);p=mix((.02,-.30,1.20),(.006,-.008+tug,1.466),q) if t<1.62 else V((.004,-.008+tug,1.466));s.rig(end=p if t<2.2 else None,sway=.006*math.sin(t*6)*(1-bk));w=p+V((.085,.120,-.055))+V((.10,.16,-.12))*bk;s.hand(w,(-.55,-.78,.36),(-.5,.3,-.8),w+V((.30,.26,-.40)),curl=.75,index=.62,thumb=.95);aim(cam,mix((.80,-.32,1.42),(.58,-.20,1.44),ease(u)),mix((0,-.13,1.26),(0,-.07,1.38),ease(u)),lens=38)
            elif sh=='c15':
                q=ease((t-.25)/.7);pk=.006*max(0,math.sin((t-1.0)*9))*(1.0<t<2.1);bk=ease((t-2.2)/.4);dr=V((-.42,.10,.90)).normalized();tip=hole-dr*(.10*(1-q)-.004+(.006-pk if 1.0<t<2.1 else 0))-dr*.22*bk+V((.10,-.05,0))*bk;s.rig(lvl_u=.83,sway=.003*math.sin(t*3));s.nail.matrix_basis=M.Translation(tip)@dr.to_track_quat('Z','Y').to_matrix().to_4x4();w=tip-dr*.200+V((.034,.002,.012));s.hand(w,dr*.95+V((-.06,.04,0)),(-.9,-.1,-.4),w+V((.30,-.40,-.34)),curl=1.0,index=.72,thumb=.95);g=clamp((t-2.75)/.26);s.drop[0].location=hole-V((0,0,.008+.14*g*g)) if t>2.5 else V((0,0,-50));s.drop[0].scale=(ease((t-2.5)/.25)*(g<1)+.001,)*3;s.drop[1].location=(0,0,-50);s.rip.location=(0,0,-50);aim(cam,mix((.62,-.02,1.17),(.44,-.05,1.18),ease(u)),(0,-.15,1.262),lens=40)
            elif sh in('c17','c18'):
                E=(.14,.88,1.55) if sh=='c17' else (.05,.45,.85,1.25);hs=.10;lv=(.16+.02*sum(t>x+.2 for x in E)) if sh=='c17' else mix(.3,.80,u);sk=.002 if sh=='c17' else .018*ease((t-.2)/1.4);s.rig(sink=sk,lvl_u=.7-.3*(sh=='c18'),lvl_l=lv,sway=.002*math.sin(t*4));wz=1.02-sk+.006+.085*lv;nx=[x for x in E if t<x+.36]
                ho=hole-V((0,0,.007))
                for o in s.drop:o.location=(0,0,-50);o.scale=(1,)*3
                for x in E:
                    k=t-x
                    if -.30<k<0:s.drop[0].location=ho;s.drop[0].scale=(.25+.75*ease((k+.30)/.28),)*3
                    elif 0<=k<.21:z=ho.z-(k/.21)**1.7*(ho.z-wz);s.drop[1].location=(0,-.1455,z)
                    if .21<=k<.55:q=(k-.21)/.34;s.rip.location=(0,-.1455+.0,wz+.002);s.rip.scale=(.4+1.05*q,.4+1.05*q,1-q*.8);break
                    else:s.rip.location=(0,0,-50)
                if sh=='c17':aim(cam,mix((.47,-.17,1.27),(.40,-.16,1.24),ease(u)),(0,-.135,1.175),lens=40)
                else:aim(cam,mix((.34,-.30,1.36),(.30,-.27,1.32),ease(u)),(0,-.118,mix(1.12,1.10,u)),lens=40)
            else:
                p=ease((t-.25)/.75);s.rig(sink=.018+.010*p,lvl_u=.3,lvl_l=.85,pull=p*.85);aim(cam,mix((.34,-.20,1.47),(.24,.08,1.465),ease(u)),(0,-.035,1.463),lens=42)
        elif sh=='c16':
            vis(*TR,*RG,'K');s.rig(lvl_u=.8,sway=.004*math.sin(t*3));s.night((-.8,-.3,1.3),(.9,-.95,2.3),26,(-3.6,.2,2.6),60);x=-.75-1.05*t;r=(x,-.45,.06);f=t*7;PP(K,r,-YH,lean=.10,head=(.08,0,0),feet=walkfeet(r,-YH,f,.22,.07),**walkarms(f));aim(cam,mix((1.55,-.70,1.58),(1.35,-.72,1.55),u),(-.5,-.20,1.28),lens=30)
        elif sh in('c21','c22'):
            if sh=='c21':
                vis('coast','K','M1','M2','far',*SKY);s.night((0,9,3),(1.5,3.5,5),220,(-4,14,8),300,ws=.95,sun=(-.5,-.6,.6),se=2.2);s.moon.location=(14,82,42)
                for i,(P,x,y0) in enumerate(((K,.05,9.2),(M1,-.95,10.2),(M2,.95,10.9))):
                    y=y0-.95*t;f=t*5.6+i*2.1;r=(x,y,s.cz(x,y)+.02);PP(P,r,.03*math.sin(f),lean=-.02,head=(.12,.35*math.sin(t*1.6+i*2),0),feet=[V((p.x,p.y,s.cz(p.x,p.y)+.03+max(0,p.z-r[2]-.05))) for p in walkfeet(r,0,f,.22,.05)],breath=br,**walkarms(f));P.face(brow=.2,frown=.2,smile=.05,blink=bl(.5+.4*i,1.7),gaze=(x,y-3,s.cz(x,y-3)+1))
                q=[(-.8+1.3*(i%2)+.2*math.sin(i*2.),12.3+1.15*(i//2)-.95*t) for i in range(16)];s.sims(s.far,[(x,y,s.cz(x,y)) for x,y in q],t);aim(cam,mix((.9,3.4,2.5),(.6,3.0,2.3),u),mix((0,8.8,3.3),(0,7.8,2.7),u),lens=36)
            else:
                vis('coast','K','M1',*SKY);s.night((0,4.2,.5),(1.2,2.2,1.9),30,(-1.4,5.6,1.6),40,ws=.9,se=1.6)
                for i,(P,x,y0) in enumerate(((K,.10,4.3),(M1,-.62,5.1))):
                    y=y0-.62*t;f=t*5.2+i*1.5;r=(x,y,s.cz(x,y)+.02);PP(P,r,0,lean=.03,feet=[V((p.x,p.y,s.cz(p.x,p.y)+.045+1.1*max(0,p.z-r[2]-.05))) for p in walkfeet(r,0,f,.20,.05)],**walkarms(f));P.face()
                aim(cam,(1.05,3.15-.62*t,s.cz(1,3)+.42),(-.08,4.25-.62*t,s.cz(0,4)+.24),lens=36)
        elif sh in('c24','c25'):
            vis('coast','boats','sit','K','M1','M2','moon' if 0 else 'coast');s.mood('#C7C3CF',.95,(-.75,-.35,.35),3.2,'#FFD9C0',(2,-8,4),0.01 if sh=='c24' else 90,'#FFE6D2',None,0,tgt=(0,-5,1));v=.75*t
            if sh=='c24':
                P=[(-.3,-7.2-v,.08,0),(-5.2,-4.6-v,.08,.10),(4.3,-3.6-v,.08,-.10)];s.boats(P,t);se=[]
                for bx,by,bz,a in P[1:]:se+=[(bx+.36*k,by+y,-.12+.05*math.sin(t*1.9+bx),a) for y in(-1.3,-.3,.7) for k in(-1,1)]
                s.sims(s.sit,se+[(-.3+.36*k,-7.2-v+1.2,-.12+.05*math.sin(t*1.9-.3),0) for k in(-1,1)],t,walk=0);bz=.05*math.sin(t*1.9-.3)
                for i,(Q,x,y) in enumerate(((K,-.3,-8.6),(M1,-.72,-7.6),(M2,.12,-7.6))):
                    r=(x,y-v,-.18+bz);o=math.sin(t*4+i);PP(Q,r,0,lean=.05+.06*o,head=(0,.3*math.sin(t+i*2),0),L=((.22,-.30+.08*o,1.02),(0,-1,0),(0,0,-1),dict(curl=1.1)),R=((-.22,-.30+.08*o,1.02),(0,-1,0),(0,0,-1),dict(curl=1.1)));Q.face(smile=.3,brow=.3,blink=bl(.6+.5*i),gaze=(x,-16,1.2))
                aim(cam,mix((2.6,-14.6,1.75),(3.0,-16.4,2.2),ease(u)),mix((-.1,-8.2-v,1.25),(-.1,-6.5-v,1.9),ease(u)),lens=32)
            else:
                P=[(0,-16-v,.08,0),(-5.5,-20-v,.08,.1),(5.0,-22-v,.08,-.1)];s.boats(P,t);se=[]
                for bx,by,bz,a in P[1:]:se+=[(bx+.36*k,by+y,-.12,a) for y in(-1.3,-.3,.7) for k in(-1,1)]
                s.sims(s.sit,se,t,walk=0);z=-.16+.05*math.sin(t*1.9);q=ease((t-.35)/.3);w=pi;PP(K,(.05,-15.1-v,z),w,lean=.02,head=(.04-.05*q,.12,0),breath=math.sin(t*3),L=((.22,-.26,1.02),(-.2,-1,0),(0,0,-1),fl),R=((-.22,-.26,1.02),(.2,-1,0),(0,0,-1),fl));K.face(smile=.15+.75*q,brow=.5,up=.25,blink=bl(.35),gaze=(.4,-8,2.2));PP(M1,(-.52,-15.9-v,z),pi-.2,head=(.1,-.2,0),breath=br);M1.face(smile=.6,blink=bl(.8),gaze=K.Mh.translation);PP(M2,(.56,-16.0-v,z),pi+.15,head=(.1,.3,0),breath=-br);M2.face(smile=.6,brow=.4,blink=bl(.2),gaze=K.Mh.translation);s.key.location=(1.2,-12.2,3.);s.key.rotation_euler=(V((0,-15.2,1))-s.key.location).to_track_quat('-Z','Y').to_euler();aim(cam,mix((.35,-12.6-v,1.65),(.20,-12.95-v,1.55),ease(u)),(.02,-15.3-v,1.30),lens=40)
        elif sh=='c26':
            vis('field',*RG,'wl');s.rig(sink=.026,lvl_u=.03,lvl_l=.88,pull=1,sway=.010*math.sin(t*2.6));s.mood('#C7C3CF',.9,(.75,-.55,.55),3.4,'#FFD9C0',(1.0,-.8,2.1),9,'#FFF0E0',None,0,tgt=(0,-.1,1.2));aim(cam,mix((.66,-.36,1.34),(1.25,-.55,1.48),ease(u)),mix((0,-.12,1.18),(0,-.05,1.30),ease(u)),lens=35)
        elif sh=='c27':
            vis('coast','K','tins');s.mood('#C7C3CF',.95,(-.5,.8,.6),3.0,'#FFE2CC',(1.6,5.6,3.0),70,'#FFF0E0',(-1.5,.6,2.6),60,'#CFE0FF',tgt=(0,3,1.3));z=s.cz(0,3);wv=.20*math.sin(t*9);PP(K,(0,3,z+.02),pi,head=(-.03,.02,.06),R=((-.26,-.20,1.46),(-.05+wv,-.15,1),(.1,-1,.1),dict(curl=.08,spread=.2,thumb=.1)),L=((.13,-.24,1.16),(-.35,-1,.25),(-.9,.3,.5),dict(curl=.8,thumb=.5)),breath=br);K.face(smile=1,brow=.6,up=.4,blink=bl(.7),gaze=(.1,6,1.7));h=K.hand[1].e.matrix_basis;c=h@V((-.055,.02,-.10));s.up.matrix_basis=M.Translation(c-V((0,0,.05)));s.lo.matrix_basis=M.Translation((0,0,-50));aim(cam,mix((.12,5.55,z+1.58),(.08,5.25,z+1.55),ease(u)),(.0,3,z+1.34),lens=39)
if __name__=='__main__':
    mode,out=sys.argv[1:3];want=sys.argv[3:] or [x[0] for x in S];os.makedirs(out,exist_ok=True);W=int(os.environ.get('W','324' if mode=='still' else '648'))
    sc=reset(W,W*16//9,int(os.environ.get('SPP','8' if mode=='still' else '6')),world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;cam=camera();cs=World();cam.data.clip_end=400
    for n,b,e in S:
        if n not in want:continue
        F=range(math.ceil(b*FPS),math.ceil(e*FPS));t0=time.time()
        if mode=='still':F=[F[int(len(F)*q)] for q in map(float,os.environ.get('Q','.6').split(','))]
        for f in F:
            p=f'{out}/{n}_{f:05d}.jpg' if mode=='still' else f'{out}/{f:05d}.jpg'
            if mode!='still' and (f%int(os.environ.get('STEP','1')) or os.path.exists(p)):continue
            [cs.frame(n,f/FPS-b,e-b,cam) for _ in (0,1)];sc.render.filepath=p+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p+'.tmp.jpg',p)
        print('SHOT',n,len(F),round(time.time()-t0,1),flush=True)
