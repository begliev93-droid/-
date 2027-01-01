"""Ролик 07 «Почему армия проиграла птицам» (война с эму, 1932).  python film.py still|render OUT [план…]"""
import sys,os,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
FPS=24;TOTAL=56.0
B=[('e01',0),('e02',2.72),('e03',3.95),('e04',6.9),('e05',9.62),('e06',11.35),('e07',12.92),('e08',14.02),('e09',15.78),('e10',17.22),('e11',18.84),('e12',21.38),('e13',23.3),('e14',25.72),('e15',26.56),('e16',28.26),('e17',29.62),('e18',31.7),('e19',33.1),('e20',36.02),('e21',37.65),('e22',39.84),('e23',43.32),('e24',45.74),('e25',46.9),('e26',48.43),('e27',50.14),('e28',51.42),('e29',54.5)]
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
class Emu:
    """эму: нос к −Y, рост ≈1,8 м"""
    def __init__(s,watch=False):
        R=random.Random(4);br=mat('#6E5138',.95,bump=('noise',30,.6),var=.2);dk=mat('#3B2C20',.95);sk=mat(OR if watch else '#6F93A3',.6,emit=.25 if watch else 0);lg=mat('#5B5148',.7);bk=mat('#3A3A3A',.45)
        s.root=empty();s.b=empty(s.root,(0,0,1.02));s.h=empty(s.root)
        ball((.25,.43,.28),br,28,shape=lambda p:(p.x*(1-.25*max(0,p.y)),p.y,p.z*(1-.2*max(0,p.y))),par=s.b)
        for i in range(170):
            a=R.uniform(0,2*pi);q=R.uniform(-.95,.98);r=math.sqrt(1-q*q);z=r*math.sin(a);x=r*math.cos(a)
            if z<-.75:continue
            p=V((x*.25,q*.43,z*.27));d=V((x*.10,.16+.10*max(0,q),-.10-.10*abs(x))) if q>-.25 else V((x*.06,-.02,-.21));capsule(p,p+d,.030,(br,br,dk)[i%3],.006,par=s.b)
        for x in(-.05,0,.05):capsule((x,.38,-.02),(x*2,.60,-.22),.05,br,.012,par=s.b)
        s.nk=tube([(0,0,0)]*6,.05,sk);s.nk.parent=s.root;s.nf=tube([(0,0,0)]*4,.07,br);s.nf.parent=s.root
        ball((.062,.088,.060),dk,24,par=s.h);ball((.056,.075,.045),sk,20,par=s.h,loc=(0,-.018,-.016))
        loft([(0,.040,.030),(.06,.034,.020),(.12,.020,.011),(.145,.005,.005)],bk,par=s.h,loc=(0,-.055,-.010),rot=(pi/2+.06,0,0));loft([(0,.034,.014),(.06,.027,.010),(.115,.008,.005)],bk,par=s.h,loc=(0,-.052,-.030),rot=(pi/2+.16,0,0))
        for i in range(9):a=-1.1+.27*i;capsule((.02*math.sin(a),-.01+.02*(i%3),.050),(.05*math.sin(a),.05+.02*(i%3),.105+.015*math.cos(a*3)),.006,dk,.002,par=s.h)
        s.ld=[]
        for sd in(-1,1):
            e=empty(s.h,(sd*.050,-.040,.016),(0,0,sd*.62));ball((.024,.024,.024),mat('#F2C14A' if not watch else '#FFB23A',.15,emit=.25),20,par=e);ball((.0135,.006,.0135),mat('#101010',.1),16,par=e,loc=(0,-.0205,0));ball((.0035,.003,.0035),mat('#FFFFFF',.1,emit=2),8,par=e,loc=(.005,-.0265,.006))
            bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=20,v_segments=14,radius=.0262);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<-.0005],context='VERTS');o=frombm(bm,dk,par=e);s.ld.append(o)
        s.lg=[]
        for sd in(-1,1):
            t=tube([(0,0,0)]*4,.085,br);t.parent=s.root;k=tube([(0,0,0)]*3,.030,lg);k.parent=s.root;f=empty(s.root);[capsule((0,0,0),(x,-y,-.005),.020,lg,.011,par=f) for x,y in((0,.17),(-.07,.13),(.07,.13))];ball((.03,.03,.03),lg,10,par=f);s.lg.append((t,k,f))
    def pose(s,root=(0,0,0),yaw=0,gait=0,ph=0,head=(0,-.50,1.74),hy=0,hp=0,hr=0,lid=.25,pitch=0,sc=1,amp=None):
        """gait 0 стоит, 1 идёт, 2 бежит; ph — фаза в циклах; head — куда голова"""
        s.root.matrix_basis=M.Translation(root)@Rz(yaw)@M.Scale(sc,4);A=(0,.24,.50)[gait] if amp is None else amp;up=(0,.14,.34)[gait];w=2*pi*ph
        bob=(0,.015,.05)[gait]*math.sin(2*w);s.b.matrix_basis=M.Translation((0,0,1.02+bob))@Euler((pitch+(0,.02,.10)[gait],0,.04*math.sin(w)*(gait>0))).to_matrix().to_4x4()
        H=V(head)+V((0,(0,.04,.06)[gait]*math.sin(2*w+.6),bob*.6));P0=s.b.matrix_basis@V((0,-.30,.10));dn=H.z<.9
        c1=P0+V((0,-.16,.10 if not dn else -.02));c2=H+V((0,.10 if not dn else .16,-.26 if not dn else .26));bz=lambda t:P0*(1-t)**3+c1*3*t*(1-t)**2+c2*3*t*t*(1-t)+(H+V((0,.02,-.02)))*t**3
        settube(s.nk,[bz(i/5) for i in range(6)],[1.9,1.5,1.15,.95,.85,.85]);settube(s.nf,[bz(i*.12)+V((0,.02,0)) for i in range(4)],[1.75,1.45,1.05,.55])
        s.h.matrix_basis=M.Translation(H)@Euler((hp,hr,hy)).to_matrix().to_4x4()
        for o in s.ld:o.rotation_euler=(mix(-.75,.55,lid),0,0)
        for i,(t,k,f) in enumerate(s.lg):
            sd=(-1,1)[i];q=w+pi*i;fy=-A*math.cos(q);fz=.03+up*max(0,math.sin(q))**1.0;F=V((sd*.11,fy+.0,fz));Hp=V((sd*.12,.06,.88+bob));D_=F-Hp;ln=min(D_.length,.985*.93);F=Hp+D_.normalized()*ln;u,v=.42,.51;a=(u*u-v*v+ln*ln)/(2*ln);hh=math.sqrt(max(0,u*u-a*a));n=D_.normalized();pl=V((0,1,.1));pq=(pl-n*pl.dot(n)).normalized();K=Hp+n*a+pq*hh
            settube(t,[Hp,Hp.lerp(K,.35),Hp.lerp(K,.75),K],[1.45,1.25,.62,.40]);settube(k,[K,K.lerp(F,.5),F],[1.15,.9,1]);f.matrix_basis=M.Translation(F)@M.Rotation(-.9*max(0,math.sin(q))*(A>0)*(gait/2),4,'X')
def bake(E,poses):
    """позы эму → общие сетки для стаи"""
    out=[];obs=[o for o in bpy.data.objects if o.type in('MESH','CURVE') and (lambda p:[1 for _ in iter(int,1)] if 0 else p)(o)]
    def under(o):
        while o:
            if o==E.root:return True
            o=o.parent
        return False
    obs=[o for o in bpy.data.objects if o.type in('MESH','CURVE') and under(o)]
    for k in poses:
        E.pose(**k);bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();bm=bmesh.new();ms=[]
        for o in obs:
            me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),depsgraph=dg);me.transform(o.matrix_world);m=o.data.materials[0]
            if m not in ms:ms.append(m)
            n=len(bm.faces);bm.from_mesh(me);bm.faces.ensure_lookup_table();i=ms.index(m)
            for f in bm.faces[n:]:f.material_index=i;f.smooth=True
            bpy.data.meshes.remove(me)
        me=bpy.data.meshes.new('emu');bm.to_mesh(me);bm.free();[me.materials.append(m) for m in ms];out.append(me)
    return out
class World:
    def __init__(s):
        s.W=bpy.context.scene.world.node_tree.nodes['Background'];s.sun=light('SUN',(0,0,5),(0,0,0),3,'#FFFFFF',.02);s.key=light('AREA',(0,-3,3),(0,0,1),100,'#FFFFFF',1.2);s.rim=light('AREA',(0,3,3),(0,0,1),100,'#A7DCEA',1.2);s.key.visible_glossy=s.rim.visible_glossy=False
        R=random.Random(5);wood=mat('#8A6242',.6,bump=('noise',18,.35),var=.12);old=mat('#7A6650',.85,bump=('noise',12,.5),var=.15);steel=mat('#59636A',.35,.85);dk=mat('#20282C',.5);cloth=mat('#CDBE9C',.95,bump=('noise',30,.5));rope=mat('#F0E6CC',.9)
        kh='#8E8258'
        def gear(P,col):
            b=mat(col,.8,bump=('noise',16,.3));torus(.155,.018,b,par=P.tor,loc=(0,0,.02),scale=(1.02,.80,1.4))
            for x in(-.085,.085):box((.055,.035,.065),b,par=P.tor,loc=(x,-.125,.055),bev=.01);tube([(x,-.118,.06),(x*1.05,-.128,.24),(x*1.05,.08,.40),(x*.95,.0,.475)],.011,b,par=P.tor)
            for i in range(4):ball((.009,.005,.009),mat('#C9B27A',.35,.7),10,par=P.tor,loc=(0,-.118-.006*(i in(1,2)),.10+.09*i))
        def slouch(P,c='#9A8B60'):
            m=mat(c,.9,bump=('noise',24,.3));bm=bmesh.new();n=48;rg=[]
            for r,z in((.135,.100),(.165,.088),(.205,.082),(.250,.088)):rg.append([bm.verts.new((r*math.sin(a),r*1.05*math.cos(a),z+.05*((r-.135)/.115)**2*max(0,math.sin(a))**2)) for a in [2*pi*i/n for i in range(n)]])
            for a,b in zip(rg,rg[1:]):
                for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
            o=frombm(bm,m,par=P.head,loc=(0,.012,0));o.modifiers.new('s','SOLIDIFY').thickness=.008
            loft([(.088,.150,.160),(.13,.150,.160),(.19,.138,.150),(.222,.115,.128),(.226,.06,.09),(.212,.01,.03)],m,par=P.head,loc=(0,.012,0));torus(.151,.011,mat('#5E5238',.9),par=P.head,loc=(0,.012,.108),scale=(1,1.06,1.2))
        def aus(**k):P=Person(cloth=kh,pants='#857A54',knit=False,**k);gear(P,'#7A5A3A');slouch(P);return P
        s.M1=grp('M1',lambda:aus(hair='#2B1B14',style='under',skin='warm',nose=1.25,jaw=.1,face=(1.06,1,.96),width=1.16,h=.98))
        s.M2=grp('M2',lambda:aus(hair='#C58A4A',style='under',skin='pale',eye='#5A8A6A',nose=1.05,jaw=.45,face=(.94,1,1.05),width=.92,h=1.03))
        def major():
            P=Person(cloth='#7E7448',pants='#857A54',knit=False,hair='#8A8378',style='under',eye='#4A86A8',nose=1.3,jaw=.15,face=(1.04,1,1),width=1.14,brow=1.4,h=1.02);gear(P,'#5A3A22');slouch(P,'#8A7C54');mh=mat('#8A8378',.9,bump=('noise',90,.6));[capsule((sd*.004,P.fy(0,-.05)-.010,-.052),(sd*.062,P.fy(.05,-.06)-.006,-.060),.013,mh,.004,par=P.head) for sd in(-1,1)]
            for x in(.05,.08,.11):box((.022,.006,.014),mat(('#C8485A','#5A8AC0','#E2C25E')[int(x*40)%3],.5),par=P.tor,loc=(x,-.130,.36),bev=.002)
            return P
        s.J=grp('J',major)
        def farmer(shirt,pants,hat,**k):
            P=Person(cloth=shirt,pants=pants,knit=False,**k);slouch(P,hat);b=mat('#4A3626',.8)
            for x in(-.08,.08):tube([(x,-.118,.0),(x*1.05,-.128,.24),(x*1.05,.08,.40),(x*.95,.0,.475)],.012,b,par=P.tor)
            return P
        s.F1=grp('F1',lambda:farmer('#A8524E','#4A5A6A','#6A5A48',hair='#7A4A2A',style='under',skin='warm',nose=1.35,jaw=.05,face=(1.08,1,.97),width=1.22,brow=1.3,beard='#7A4A2A'))
        s.F2=grp('F2',lambda:farmer('#6F8FA8','#6A5A46','#A08A5A',hair='#BDB4A4',style='under',skin='pale',nose=1.1,jaw=.5,face=(.92,1,1.06),width=.88,h=1.02,eye='#5A7A8A'))
        PEO.update(J=s.J,M1=s.M1,M2=s.M2,F1=s.F1,F2=s.F2)
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face);P.on=True;P.pose()
        # эму
        s.S=grp('S',lambda:Emu(True));s.E1=grp('E1',Emu);s.E2=grp('E2',Emu);E=s.E1;N=10
        s.run=bake(E,[dict(gait=2,ph=i/N,head=(0,-.72,1.60),lid=.15) for i in range(N)]);s.wlk=bake(E,[dict(gait=1,ph=i/N,head=(0,-.52,1.72)) for i in range(N)]);s.eat=bake(E,[dict(head=(0,-.72,z),hp=1.05,pitch=.28) for z in(.16,.24,.20,.34)]);s.std=bake(E,[dict(hy=a,head=(0,-.48,1.72)) for a in(-.9,0,.8)])
        s.hd=grp('herd',lambda:[link(bpy.data.objects.new('h',s.std[1])) for _ in range(420)])
        # степь
        sand=mat('#C7A069',.97,bump=('noise',5,.5),var=.14)
        def field():
            bm=bmesh.new();xs=[-140+4*i for i in range(71)];V_=[[bm.verts.new((x,y,(.10*math.sin(x*.21)*math.cos(y*.17))*ease((math.hypot(x,y)-14)/10)+5*ease((math.hypot(x,y)-75)/50)*(.6+.4*math.sin(x*.06+y*.05)))) for x in xs] for y in xs]
            for a,b in zip(V_,V_[1:]):
                for i in range(len(xs)-1):bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
            frombm(bm,sand)
            gr=[mat(c,.95) for c in('#A89C5A','#8E8A50','#C2AE68')]
            def tuft(k):
                r=random.Random(k);bm=bmesh.new()
                for _ in range(16):
                    a=r.uniform(0,2*pi);l=r.uniform(.10,.26);p=V((math.cos(a)*.03,math.sin(a)*.03,0));q=V((math.cos(a)*l*.7,math.sin(a)*l*.7,l));n=V((-math.sin(a),math.cos(a),0))*.008;bm.faces.new([bm.verts.new(v) for v in(p-n,p+n,q)])
                return frombm(bm,gr[k%3],loc=(0,0,-90))
            T=[tuft(k) for k in range(3)]
            for i in range(900):x,y=R.gauss(0,22),R.gauss(0,22);dup(T[i%3],None,(x,y,0),(0,0,R.random()*6),(R.uniform(.7,1.5),)*3)
            st=ball((.1,.08,.06),mat('#A08A6E',.95,bump=('noise',8,.6)),12,loc=(0,0,-90));[dup(st,None,(R.gauss(0,18),R.gauss(0,18),.0),(0,0,R.random()*6),(R.uniform(.4,1.8),)*3) for _ in range(140)]
            # эвкалипты
            bk=mat('#CDBBA0',.9,bump=('noise',10,.4),var=.15);lf=[mat(c,.95,bump=('noise',5,.8),var=.15) for c in('#6F8A5A','#7E9562')]
            def tree(k,x,y,sc):
                r=random.Random(k);e=empty(None,(x,y,0),(0,0,r.random()*6),);e.scale=(sc,)*3;top=V((.3,.2,3.4));tube([(0,0,0),(.1,.05,1.2),(.0,.1,2.4),top],.16,bk,rad=[1.3,1,.8,.5],par=e)
                for i in range(6):a=i*1.05+r.random();q=V((1.25*math.cos(a),1.25*math.sin(a),4.0+r.uniform(-.4,.9)));tube([(0,.1,2.3+.12*i),q*.5+V((0,0,1.35)),q],.06,bk,rad=[1.1,.8,.4],par=e);ball((.95,.85,.50),lf[i%2],18,par=e,loc=q+V((0,0,.25)))
                ball((1,1,.6),lf[0],18,par=e,loc=(.2,.1,4.9))
            for k,(x,y,sc) in enumerate(((-9,-26,1.3),(11,-30,1.5),(17,-22,1.1),(-20,-34,1.6),(-12,16,1.2),(13,19,1.4),(-24,6,1.3),(25,-4,1.5),(3,-46,1.7),(-34,-50,2),(30,-54,2),(-16,38,1.6),(20,42,1.8),(2,30,1.3))):tree(k,x,y,sc)
        grp('field',field)
        # пшеница: участок x −7…7, y −16…−3 (группа включается отдельно)
        def wheat():
            wm=mat('#E0BC5E',.9);wh=mat('#EBCB74',.9)
            def pat(k):
                r=random.Random(k);bm=bmesh.new()
                for _ in range(46):
                    x,y=r.uniform(-.55,.55),r.uniform(-.55,.55);h=r.uniform(.55,.78);b=V((r.uniform(-.08,.08),r.uniform(-.08,.08),0));p=V((x,y,0));q=p+b+V((0,0,h));n=V((.007,0,0));m_=V((0,.007,0))
                    for w in(n,m_):bm.faces.new([bm.verts.new(v) for v in(p-w,p+w,q+w*.6,q-w*.6)])
                    bmesh.ops.create_icosphere(bm,subdivisions=1,radius=1,matrix=M.Translation(q+V((0,0,.05)))@M.Diagonal((.017,.017,.075,1)))
                return frombm(bm,wh if k%2 else wm,loc=(0,0,-90))
            T=[pat(k) for k in range(4)];out=[]
            for i in range(-8,9):
                for j in range(-16,1):out.append(dup(T[(i*3+j)%4],None,(i*.9+R.uniform(-.15,.15),-3+j*.9+R.uniform(-.15,.15),0),(0,0,R.choice((0,1.57,3.14,4.7))),(1,1,R.uniform(.9,1.12))))
            return out
        s.wh=grp('wheat',wheat)
        # ферма
        def farm():
            w=mat('#D8CDB4',.85,bump=('wave',6,.5,'Z'));rf=mat('#8E5A50',.6,.2,bump=('wave',7,.8,'X'));tr=mat('#F0E8D4',.8);e=empty(None,(9,-24,0),(0,0,-.35))
            box((7,5,2.8),w,par=e,loc=(0,0,1.5),bev=.02);bm=bmesh.new();v=[bm.verts.new(p) for p in((-4,-3.6,2.8),(4,-3.6,2.8),(4,3.6,2.8),(-4,3.6,2.8),(-3,0,4.6),(3,0,4.6))];[bm.faces.new([v[i] for i in f]) for f in((0,1,5,4),(2,3,4,5),(1,2,5),(3,0,4),(3,2,1,0))];frombm(bm,rf,smooth=False,par=e)
            box((8.4,2.4,.12),rf,par=e,loc=(0,3.9,2.6),rot=(-.12,0,0));[box((.14,.14,2.5),tr,par=e,loc=(x,4.9,1.25)) for x in(-4,-1.4,1.4,4)];box((1,.1,2.0),mat('#5A7A78',.6),par=e,loc=(0,2.52,1.2));[box((1,.1,1),mat('#9FC4D0',.2),par=e,loc=(x,2.52,1.7)) for x in(-2.3,2.3)]
            cyl(1.1,2.4,mat('#9AA6A8',.45,.6,bump=('wave',5,.7,'Z')),par=e,loc=(5.6,1,1.9));box((2.2,2.2,.7),wood,par=e,loc=(5.6,1,.35))
            m=empty(None,(-6.5,-22,0));[capsule((x*.9,y*.9,0),(x*.12,y*.12,7),.05,steel,par=m) for x in(-1,1) for y in(-1,1)];[box((1.5-.2*i,.05,.05),steel,par=m,loc=(0,0,1+1.1*i)) for i in range(6)];f=empty(m,(0,.5,7.2));[box((.34,.02,1.05),mat('#C4CDD0',.4,.6),par=f,loc=(.85*math.sin(a),0,.85*math.cos(a)),rot=(0,a,0),bev=0) for a in[2*pi*i/14 for i in range(14)]];torus(1.36,.03,steel,par=f,rot=(pi/2,0,0));box((.05,1.5,.7),mat('#C4CDD0',.4,.6),par=m,loc=(0,-1.1,7.2));return f
        s.mill=grp('farm',farm)
        def fence():
            out=[]
            for i in range(-7,8):
                e=empty(None,(i*1.9,0,0));box((.12,.12,1.35),old,par=e,loc=(0,0,.62),bev=.01);rl=[box((1.9,.05,.12),old,par=e,loc=(.95,-.07,z),bev=.01) for z in(.45,.95)] if i<7 else [];out.append((e,rl))
            return out
        s.fn=grp('fence',fence)
        # пулемёт Льюиса: ствол к −Y, ось в начале координат
        def lewis():
            e=empty();cyl(.048,.62,steel,par=e,loc=(0,-.42,0),rot=(pi/2,0,0));cyl(.040,.05,dk,par=e,loc=(0,-.755,0),rot=(pi/2,0,0));box((.055,.34,.085),steel,par=e,loc=(0,.05,-.005),bev=.01);cyl(.014,.08,dk,par=e,loc=(0,-.80,0),rot=(pi/2,0,0))
            loft([(-.045,.020,.055),(-.02,.022,.060),(.10,.020,.040),(.20,.018,.030)],wood,par=e,loc=(0,.36,-.015),rot=(pi/2,0,0),scale=(1,1,1.3));capsule((0,.16,-.04),(0,.20,-.14),.017,wood,par=e);torus(.028,.004,steel,par=e,loc=(0,.12,-.065),rot=(0,pi/2,0))
            s.pan=empty(e,(0,-.03,.068));cyl(.135,.042,mat('#4A5358',.35,.8),par=s.pan);cyl(.045,.056,steel,par=s.pan);[capsule((.055*math.cos(a),.055*math.sin(a),.022),(.125*math.cos(a),.125*math.sin(a),.022),.005,dk,par=s.pan) for a in[2*pi*i/16 for i in range(16)]]
            for sd in(-1,1):capsule((0,-.62,-.03),(sd*.14,-.66,-.27),.009,steel,par=e)
            return e
        s.lw=grp('lew',lewis)
        fm=mat('#FFF3C4',.5,emit=20)
        s.fl=grp('flash',lambda:(lambda e:([capsule((0,0,0),(.13*math.cos(a),-.30,.13*math.sin(a)),.028,fm,.003,par=e) for a in[2*pi*i/7 for i in range(7)]],ball((.07,.11,.07),fm,12,par=e),light('POINT',(0,-.1,.05),(0,0,0),30,'#FFD890',.1,par=e) if 0 else None,e)[-1])(empty()))
        dm=mat('#DCC39A',1,alpha=.99);n_=dm.node_tree.nodes;l_=dm.node_tree.links;w_=n_.new('ShaderNodeLayerWeight');w_.inputs['Blend'].default_value=.5;m1=n_.new('ShaderNodeMath');m1.operation='SUBTRACT';m1.inputs[0].default_value=1;l_.new(w_.outputs['Facing'],m1.inputs[1]);m2=n_.new('ShaderNodeMath');m2.operation='POWER';m2.inputs[1].default_value=2.2;l_.new(m1.outputs[0],m2.inputs[0]);m3=n_.new('ShaderNodeMath');m3.operation='MULTIPLY';m3.inputs[1].default_value=.30;l_.new(m2.outputs[0],m3.inputs[0]);l_.new(m3.outputs[0],n_['Principled BSDF'].inputs['Alpha'])
        s.dst=grp('dust',lambda:[ball(1,dm,20) for _ in range(46)])
        for o in s.dst:o.visible_shadow=False
        def berm():
            m=mat('#A9814F',.97,bump=('noise',7,.8),var=.15);ball((2.3,.55,.72),m,40,shape=lambda p:(p.x+.03*math.sin(p.y*9),p.y+.05*math.sin(p.x*7),p.z*(1+.05*math.sin(p.x*11))),loc=(0,-.95,-.02));bag=mat('#B5A57C',.95,bump=('noise',34,.45));[ball((.24,.14,.085),bag,20,shape=lambda p:tuple(math.copysign(abs(c)**.62,c) for c in p),loc=(x,-.86,.72+.02*(i%2)),rot=(0,0,.1*math.sin(i*3))) for i,x in enumerate((-1.3,-.85,-.42,.42,.85,1.3))]
        grp('berm',berm)
        def crates():
            g=mat('#6E7448',.8,bump=('noise',14,.3),var=.1);br=mat('#D2A94E',.3,.9)
            for x,y,z,a in((.78,-.1,.16,.1),(.80,-.08,.48,-.06),(1.30,.1,.16,-.1)):e=empty(None,(x,y,z),(0,0,a));box((.46,.34,.30),g,par=e,bev=.015);[box((.48,.03,.05),old,par=e,loc=(0,-.17,k)) for k in(-.10,.10)]
            e=empty(None,(.2,-.45,.10));box((.44,.30,.16),g,par=e,bev=.01);[(cyl(.011,.13,br,par=e,loc=(-.18+.030*i,-.10+.05*j,.11)),cyl(.009,.035,br,.002,par=e,loc=(-.18+.030*i,-.10+.05*j,.19))) for i in range(13) for j in range(5)]
        grp('crates',crates);s.lb=grp('crates',lambda:None)
        # грузовик: нос к −Y
        def truck():
            e=empty();g=mat('#66744E',.55,.1,var=.06);ty=mat('#2A2E30',.9);gl=mat('#BFE0E8',.1,alpha=.3)
            box((.95,1.25,.62),g,par=e,loc=(0,-1.75,1.02),bev=.08);box((.80,.06,.58),steel,par=e,loc=(0,-2.40,1.0),bev=.02);[box((.03,.03,.5),dk,par=e,loc=(x,-2.435,1.0)) for x in(-.3,-.2,-.1,0,.1,.2,.3)];box((1.45,.95,.60),g,par=e,loc=(0,-.72,1.0),bev=.06);box((1.45,1.05,.06),g,par=e,loc=(0,-.70,2.05),bev=.02)
            for x in(-.69,.69):box((.05,.05,.80),g,par=e,loc=(x,-1.17,1.65));box((.05,.05,.80),g,par=e,loc=(x,-.25,1.65))
            box((1.36,.02,.70),gl,par=e,loc=(0,-1.17,1.66),bev=0);box((1.3,.45,.14),mat('#5A4632',.8),par=e,loc=(0,-.48,1.30),bev=.04);torus(.19,.016,dk,par=e,loc=(.34,-.98,1.45),rot=(1.1,0,0))
            box((1.75,2.5,.08),old,par=e,loc=(0,1.15,1.0));[[box((.05,2.5,.13),wood,par=e,loc=(x,1.15,z),bev=.01) for z in(1.15,1.33)] for x in(-.86,.86)];[box((1.7,.05,.13),wood,par=e,loc=(0,2.38,z),bev=.01) for z in(1.15,1.33)];[box((.07,.07,.45),old,par=e,loc=(x,y,1.2)) for x in(-.86,.86) for y in(0,1.15,2.36)];box((.9,4.6,.14),dk,par=e,loc=(0,-.1,.80))
            for x in(-.48,.48):ball((.12,.09,.12),mat('#F4EBC8',.2,emit=.6),20,par=e,loc=(x,-2.42,1.22));torus(.12,.014,steel,par=e,loc=(x,-2.46,1.22),rot=(pi/2,0,0))
            wl=[]
            for x in(-.80,.80):
                for y in(-1.75,1.45):
                    w=empty(e,(x,y,.42));torus(.33,.09,ty,par=w,rot=(0,pi/2,0));cyl(.27,.06,mat('#8A9468',.5),par=w,rot=(0,pi/2,0));[box((.08,.05,.50),g,par=w,rot=(a,0,0)) for a in(0,1.05,2.1)];cyl(.06,.13,steel,par=w,rot=(0,pi/2,0));wl.append(w)
                loft([(-.5,.14,.03),(0,.14,.03),(.5,.14,.03)],g,par=e,loc=(x,-1.75,.90),rot=(pi/2,0,0));box((.28,1.1,.05),g,par=e,loc=(x,-1.75,.88),bev=.02)
            s.wl=wl;return e
        s.tr=grp('truck',truck)
        s.bino=grp('bino',lambda:(lambda e:([(cyl(.026,.10,dk,.032,par=e,loc=(x,-.05,0),rot=(pi/2,0,0)),cyl(.020,.03,dk,par=e,loc=(x,.02,0),rot=(pi/2,0,0))) for x in(-.036,.036)],box((.05,.05,.02),dk,par=e,loc=(0,-.03,0)),e)[-1])(empty()))
        def cl():
            m=mat('#FFFFFF',1,emit=.35)
            for k in range(13):
                a=R.uniform(0,2*pi);e=empty(None,(150*math.cos(a),150*math.sin(a),R.uniform(40,75)),(0,0,a+YH));[ball((R.uniform(6,11),4,R.uniform(2.5,4)),m,16,par=e,loc=(R.gauss(0,9),0,R.uniform(0,2.5))) for _ in range(6)]
        grp('sky',cl)
        def l2():
            r=s.lw;e=empty(None,(.55,-.95,.98));mp={r:e}
            def cp(o,p):
                for c in list(o.children):q=dup(c,p,c.location,c.rotation_euler,c.scale) if c.type!='EMPTY' else empty(p,c.location);cp(c,q)
            cp(r,e)
            return e
        s.l2=grp('l2',l2)
    def mood(s,w,ws,sun,se,sc='#FFFFFF',key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.hide_render=se<=0;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def day(s,tgt,sun=(.5,-.55,.75),se=3.6,key=None,ke=0,w='#86C4DE',ws=.85):s.mood(w,ws,sun,se,'#FFF0D2',key,ke,'#FFF2DC',None,0,tgt=tgt)
    def herd(s,f,t,n):
        """f(i) → (x,y,yaw,вид,фаза[,масштаб]); вид: run|wlk|eat|std"""
        for i,o in enumerate(s.hd):
            q=f(i) if i<n else None
            if q is None:o.location=(0,0,-500);continue
            x,y,a,k,p=q[:5];L=getattr(s,k);o.data=L[int(p*len(L))%len(L)];z=q[5] if len(q)>5 else 1;o.location=(x,y,0);o.rotation_euler=(0,0,a);o.scale=(z,)*3
    def dust(s,t,src,n=46,rate=1.1,r0=.18,r1=.75,up=.6,vel=(0,0,0)):
        """клубы пыли: src(i,tb) — где родилась частица"""
        for i,o in enumerate(s.dst):
            q=(t*rate+i*.618)%1;tb=t-q/rate
            if i>=n:o.location=(0,0,-500);continue
            r=random.Random(i*7+int(t*rate+i*.618));p=V(src(i,tb))+V((r.gauss(0,.15),r.gauss(0,.15),.1+up*q*r.uniform(.5,1.2)))+V(vel)*q;k=(r0+(r1-r0)*q)*r.uniform(.7,1.2)*min(1,(1-q)*3);o.location=p;o.scale=(max(.001,k),max(.001,k),max(.001,k*.75))
    def gun(s,root=(0,-.62,.98),yaw=0,pitch=0,rec=0):s.lw.matrix_basis=M.Translation(root)@Rz(yaw)@M.Rotation(pitch,4,'X')@M.Translation((0,rec,0))
    def kneel(s,P,root,yaw=0,**k):
        PP(P,root,yaw,**{**k,'legs':True})
        if P.on:
            m=M.Translation((root[0],root[1],0))@Rz(yaw)
            for i,sd in enumerate((-1,1)):
                tt,sh=P.leg[i];Hp=P.Mt@V((sd*.08,0,-.02));Kn=m@V((sd*.12,-.10,.09));Ft=m@V((sd*.10,.36,.09));settube(tt,[Hp,Hp.lerp(Kn,.5),Kn,Kn.lerp(Ft,.5),Ft],[1.08,1.02,.92,.78,.7]);sh.matrix_basis=M.Translation(Ft+V((0,.05,-.01)))@M.Rotation(1.3,4,'X')
    def crew(s,t,lean=0,K=None,A=None):
        """M1 за пулемётом, M2 рядом подаёт диски"""
        br=math.sin(t*2.2);g=s.lw.matrix_basis;h=lambda p:tuple(g@V(p));d=dict(head=(.0,0,0),lean=.10,breath=br,legs=False,L=(h((.06,.02,-.02)),(-.3,-1,.1),(-1,0,0),dict(curl=.9)),R=(h((-.035,.30,-.07)),(.15,-1,.1),(1,0,0),dict(curl=1.1)),elbow=((.8,.5,-1),(-.9,.5,-.8)));d.update(K or{});s.kneel(s.M1,(0,.10,-.20),0,**d)
        d=dict(head=(.0,.15,0),lean=.10,breath=-br,legs=False,L=((.24,-.36,.60),(0,-1,.1),(0,0,-1),dict(curl=.4)),R=((-.22,-.40,.62),(0,-1,.1),(0,0,-1),dict(curl=.4)));d.update(A or{});s.kneel(s.M2,(.62,.12,-.22),0,**d)
    def truckp(s,p,yaw=0,t=0,v=0,shk=0):
        j=V((.03*math.sin(t*23),0,abs(.10*math.sin(t*17)+.05*math.sin(t*31))))*shk;s.tr.matrix_basis=M.Translation(V(p)+j)@Rz(yaw)@Euler((.05*shk*math.sin(t*19),.06*shk*math.sin(t*14),0)).to_matrix().to_4x4()
        for w in s.wl:w.rotation_euler=(v*t/.42,0,0)
        return s.tr.matrix_basis
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);J,M1,M2,F1,F2=s.J,s.M1,s.M2,s.F1,s.F2;br=math.sin(t*2);R_=lambda i,k=0:random.Random(i*31+k).random();fl=dict(curl=.35);ST=('field','sky');s.mill.rotation_euler=(0,t*1.6,0);hang=lambda sd:None
        [setattr(o,'scale',(o.scale[0],o.scale[1],1)) for o in s.wh] if sh in('e03','e04','e06') else None
        if sh in('e01','e14'):
            vis(*ST,'berm','lew','M1','M2',*(['E1'] if sh=='e01' else ['herd',*(['flash'] if int(t*24)%3!=2 and t>.06 else [])]));rec=.018*(sh=='e14')*(int(t*24)%3!=2);s.gun(rec=rec)
            if sh=='e01':
                s.day((0,-.8,1.2),sun=(.8,-.45,.7));q=ease((t-.15)/.9);z=ease((t-1.5)/.35);s.E1.pose(root=(0,-2.55+.45*q,0),yaw=pi,gait=1 if t<1.0 else 0,ph=t*1.3,head=mix((0,-.42,1.74),(0,-1.02,1.42),q),hy=.10*math.sin(t*3),hr=.30*z*math.sin((t-1.5)*3),hp=.05,lid=.30+.7*bl(1.35,2.3));e=s.E1.h.matrix_world.translation
                g=(0,-1.05,1.38);s.crew(t,K=dict(head=(-.10-.12*q,0,0),lean=.10-.22*q),A=dict(head=(-.05,-.35*q,0),lean=.05-.10*q));M1.face(up=.9*q,brow=.9*q,sad=.7*q,open=.18*q,blink=bl(.1,1.9),gaze=g);M2.face(up=.8*q,brow=.8*q,sad=.5*q,open=.25*q,gaze=g,blink=bl(1.1));aim(cam,mix((5.9,-1.3,1.6),(5.0,-1.0,1.45),ease(u)),mix((0,-.95,1.22),(0,-.72,1.24),ease(u)),lens=36)
            else:
                s.day((0,-.6,1.2));s.herd(lambda i:(-9+R_(i)*18,-14-R_(i,1)*16+3*t,pi+.3*(R_(i,2)-.5),'run',t*2+R_(i,3)),t,60);s.fl.matrix_basis=s.lw.matrix_basis@M.Translation((0,-.86,0))@M.Rotation(t*40,4,'Y');s.pan.rotation_euler=(0,0,t*7);s.crew(t,K=dict(head=(.05,0,0),lean=.14+.02*math.sin(t*70)),A=dict(head=(.03,.1,0)));M1.face(frown=1,blink=.35,open=.2,width=1.2);M2.face(frown=.7,blink=.6,sad=.3);aim(cam,mix((-1.35,-3.0,1.45),(-1.15,-2.65,1.40),u),(.16,-.5,1.12),lens=34)
        elif sh in('e02','e29'):
            e=sh=='e29';E=s.S if e else s.E1;vis(*ST,'herd','S' if e else 'E1','farm');s.day((0,-.5,1.6),sun=(-.5,-.7,.6));nd=.22*max(0,math.sin((t-.2)*9))*(t<1.0) if e else 0;q=ease((t-.25)/.25);E.pose(head=(0,-.50,1.74-.06*nd),hy=.0 if e else .45*(1-q),hr=.0 if e else .32*q,hp=nd+.08,lid=.25+.75*bl(*((1.1,) if e else (.15,.75))));s.herd(lambda i:(-8+R_(i)*16,4+R_(i,1)*14,R_(i,2)*6,('eat','std')[R_(i,3)>.6],int(t*3+i)*.25),t,26);aim(cam,mix((.25,-2.15,1.72),(.12,-1.65,1.72),ease(u)),(0,-.45,1.60),lens=40)
        elif sh in('e03','e04','e27'):
            vis(*ST,'farm','wheat',*(['herd'] if sh!='e03' else []),*(['S'] if sh=='e27' else []));s.day((0,-9,1),sun=(.5,.6,.65))
            if sh=='e03':aim(cam,mix((-2.5,4.5,1.6),(.5,.5,3.6),ease(u)),mix((1,-16,2.9),(1.5,-18,2.2),ease(u)),lens=32)
            elif sh=='e04':
                s.day((0,-3,1),sun=(.5,.55,.65));f=lambda i:(-7+R_(i)*14,3.5+R_(i,1)*9-(1.5+.5*R_(i,2))*t*1.3-(i%9)*.9,.25*(R_(i,4)-.5),'wlk',t*1.35+R_(i,3),.9+.2*R_(i,5));s.herd(f,t,44);aim(cam,mix((.6,-10.5,1.5),(-.3,-9.3,1.9),ease(u)),(0,0,1.35),lens=33)
            else:
                s.herd(lambda i:(-7+R_(i)*14,-3-R_(i,1)*13,R_(i,2)*6.28,('eat','eat','std','wlk')[int(R_(i,3)*4)] if i%4 else 'eat',int(t*4+i*3)*.25 if R_(i,3)<.5 else .5),t,38);s.S.pose(root=(-.3,1.0,0),yaw=pi-.5,hy=.5*math.sin(t*3),lid=.2+.8*bl(.6));aim(cam,mix((1.6,6.2,2.5),(.9,5.4,2.2),ease(u)),(0,-3,1.2),lens=30)
        elif sh in('e05','e21'):
            vis(*ST,'herd',*(['wheat'] if 0 else []));s.day((0,0,0),sun=(.6,.3,.7))
            if sh=='e05':s.herd(lambda i:((i%20-9.5)*1.05+R_(i)*.9,(i//20-10)*1.35+R_(i,1)*1.1-3.5*t,.12*math.sin(i),'run',t*1.9+R_(i,3)),t,420);aim(cam,mix((0,-9,9),(0,-13,17),ease(u)),mix((0,-3,0),(0,1.5,0),ease(u)),lens=30)
            else:
                q=ease((t-.35)/1.3);C=[(-5.2,-7.5),(.6,-9),(5.4,-5.5),(-5.6,.2),(-.2,-.6),(5.2,2.4),(-4.4,7.6),(1.0,7.8)]
                def f(i):
                    g=i%8;a=i*2.4;r=.55*math.sqrt(i//8+.6)*1.05;x0,y0=(R_(i)-.5)*7,(R_(i,1)-.5)*9;x1,y1=C[g][0]*.68+r*math.cos(a),C[g][1]+r*math.sin(a);mv=.02<q<.97;return(mix(x0,x1,q),mix(y0,y1,q),math.atan2(x1-x0,-(y1-y0)) if mv else 6.28*R_(i,2),'run' if mv else 'std',t*2+R_(i,3) if mv else R_(i,4))
                s.herd(f,t,88);aim(cam,mix((0,-10,15),(0,-9,18),u),(0,0,0),lens=31)
        elif sh=='e06':
            vis(*ST,'wheat','herd','dust','E1','E2');s.day((0,-6,.5),sun=(.6,-.3,.6));[E.pose(root=(x,y0+1.15*t*1.3,0),yaw=pi,gait=1,ph=t*1.3+p,head=(0,-.55,1.7)) for E,x,y0,p in((s.E1,.15,-9.9,.1),(s.E2,-.95,-10.9,.5))];s.herd(lambda i:(-5+R_(i)*10,-12-R_(i,1)*7+1.5*t,pi,'wlk',t*1.3+R_(i,3)),t,18)
            for o in s.wh:
                k=1
                for x,y0 in((.15,-9.9),(-.95,-10.9)):
                    if abs(o.location.x-x)<.55 and o.location.y<y0+1.5*t+.1:k=.13
                if math.hypot(o.location.x-2.1,o.location.y+6.2)<2.0:k=.02
                o.scale=(1.05 if k<1 else 1,)*2+(k,)
            s.dust(t,lambda i,tb:((.15,-.95)[i%2],(-9.9,-10.9)[i%2]+1.5*tb,0),16,1.2,.05,.30,.25);aim(cam,mix((2.3,-5.9,1.15),(2.0,-5.5,1.3),u),(-.1,-8.3,.72),lens=33)
        elif sh=='e07':
            vis(*ST,'fence','herd','E1','dust','wheat');s.day((0,0,1),sun=(.5,.6,.6));tb=.42;q=ease((t-tb)/.30)
            for i,(e,r) in enumerate(s.fn):
                e.location=(i*1.9-13.3-.95,0,0);b=i in(7,);e.rotation_euler=(1.35*q*(1 if b else .35 if i in(6,8) else 0),0,0)
                for k,o in enumerate(r):o.rotation_euler=(0,(.75 if k else -.5)*q*(i==6),0)
            y=-2.0+3.7*t;s.E1.pose(root=(.0,y,0),yaw=pi,gait=2,ph=t*2.2,head=(0,-.72,1.55),lid=.2);s.herd(lambda i:(-4+R_(i)*8 if i>5 else (-.9,.9,-.3,.6,-1.3,1.4)[i],-3.6-R_(i,1)*9+3.7*t-(i>5)*1.5 if i>5 or 1 else 0,pi,'run',t*2.1+R_(i,3)),t,26)
            for i in range(0):pass
            s.dust(t,lambda i,tb:(R_(i)*2-1,min(0,-2+3.7*tb)*.6,0),40,1.3,.08,.5,.5);aim(cam,mix((1.5,5.2,1.35),(1.2,4.7,1.5),u),(0,-.3,.98),lens=34)
        elif sh=='e08':
            vis(*ST,'farm','F1','F2','fence');[setattr(e,'location',(i*1.9-13.3,-3.2,0)) or setattr(e,'rotation_euler',(0,0,0)) for i,(e,r) in enumerate(s.fn)];s.day((0,0,1.4),sun=(.35,.8,.6));a=.10*math.sin(t*9)
            PP(F1,(-.36,0,0),pi+.12,head=(0,.25,0),lean=.05,L=((.34,-.42,1.30+a),(.3,-.8,.5),(0,0,1),dict(curl=.15,spread=.2)),R=((-.34,-.42,1.30-a),(-.3,-.8,.5),(0,0,1),dict(curl=.15,spread=.2)),breath=br);PP(F2,(.42,.05,0),pi-.15,head=(.05,-.35+.2*math.sin(t*6),0),L=((.13,-.06,1.66),(-.4,0,1),(0,1,0),dict(curl=.5)),R=((-.15,-.05,1.66),(.4,0,1),(0,1,0),dict(curl=.5)),breath=br)
            F1.face(sad=.9,brow=.8,up=.3,open=.20+.18*math.sin(t*16),blink=bl(.5),gaze=(.1,4,1.6));F2.face(sad=1,brow=.9,up=.6,open=.15,smile=-.3,blink=bl(1.1),gaze=(-.2,4,1.5));aim(cam,mix((.1,2.9,1.62),(.05,2.35,1.56),ease(u)),(.02,0,1.36),lens=34)
        elif sh in('e09','e26'):
            if sh=='e09':
                vis(*ST,'farm','truck','J','M1','dust');s.day((0,0,1),sun=(.5,.6,.65));y=mix(-9.0,-1.2,1-(1-u)**2);v=5*(1-u);m=s.truckp((-.2,y,0),pi,t,7,.35*(1-u));s.dust(t,lambda i,tb:((-1.0,.6)[i%2],min(y,-9+8*(1-(1-tb/d)**2)) -2.2,0),40,1.0,.15,.8,.7)
                PP(J,tuple(m@V((-.34,-.50,.42))),pi,hip=.95,head=(0,.1,0),legs=False,R=((-.16,-.28,1.38),(0,-.8,.5),(0,0,-1),fl),L=((.16,-.28,1.38),(0,-.8,.5),(0,0,-1),fl));J.face(frown=.6,brow=.1,blink=bl(.8));PP(M1,tuple(m@V((.35,1.0,1.04))),pi,lean=.05,R=((-.20,-.25,1.25),(0,-.8,.5),(0,0,-1),dict(curl=1)),L=((.20,-.25,1.25),(0,-.8,.5),(0,0,-1),dict(curl=1)),legs=False);M1.face(smile=.6);aim(cam,mix((1.9,5.0,1.2),(1.8,3.9,1.6),ease(u)),(-.05,y*.6+.2,1.30),lens=33)
            else:
                vis(*ST,'farm','truck','M1','M2','dust','lew');s.day((0,0,1),sun=(-.5,.6,.55));y=-2.0-3.6*t;m=s.truckp((.2,y,0),0,t,-8,.35);s.lw.matrix_basis=m@M.Translation((-.3,1.0,1.16))@Rz(.5)@M.Rotation(1.57,4,'Y');s.dust(t,lambda i,tb:((-.6,1.0)[i%2],-2.0-3.6*tb+2.2,0),46,.8,.15,.85,.6)
                for P,x,h in((M1,-.40,.35),(M2,.40,-.30)):PP(P,tuple(m@V((x,1.75,.36))),pi,hip=.92,head=(.30+.04*math.sin(t*9+x),h,0),lean=.18,legs=False,L=((.10,-.30,1.02),(-.4,-.8,.1),(0,0,-1),fl),R=((-.10,-.30,1.02),(.4,-.8,.1),(0,0,-1),fl));P.face(sad=.9,smile=-.6,blink=max(.35,bl(.9)),look=(0,-.3))
                aim(cam,mix((1.2,2.5,2.3),(1.5,2.9,2.5),u),(.2,y+1.5,1.45),lens=34)
        elif sh=='e10':
            vis(*ST,'J','M1','M2','truck');s.day((0,0,1.4),sun=(.45,.7,.6));s.truckp((.2,-3.6,0),YH);q=ease((t-.1)/.25)
            PP(J,(0,.25,0),pi,head=(-.04,0,0),L=((.19,-.02,.92),(-.5,.5,-.6),(0,1,0),fl),R=((-.19,-.02,.92),(.5,.5,-.6),(0,1,0),fl),breath=br)
            for P,x,t0 in((M1,-.66,.72),(M2,.66,.82)):k=ease((t-t0)/.18);hd=lambda sd:((sd*.25,-.02,.80),(0,-.1,-1),(-sd,0,0),fl);PP(P,(x,-.25,0),pi,head=(-.03,0,0),R=(mix((-.25,-.02,.80),(-.155,-.14,1.60),k),mix((0,-.1,-1),(.55,-.15,.8),k),mix((1,0,0),(.2,1,-.2),k),dict(curl=.05,thumb=.5,spread=0)),L=hd(1),breath=-br);P.face(brow=.3*k,smile=.1,blink=bl(1.2))
            J.face(frown=.5,brow=.2,smile=.25,blink=bl(.6));aim(cam,mix((-.3,4.1,1.35),(.1,3.6,1.45),ease(u)),(0,0,1.22),lens=33)
        elif sh=='e11':
            vis(*ST,'lew','crates','l2');s.day((.5,0,.5),sun=(.5,-.6,.7),key=(1.2,-2,2),ke=30);gm=lambda x,a:M.Translation((x,-.2,.29))@Rz(a)@M.Rotation(.19,4,'X');s.lw.matrix_basis=gm(-1.0,-.12);s.l2.matrix_basis=gm(-.45,.08);aim(cam,mix((-1.0,-3.0,1.25),(.75,-2.3,1.05),ease((u-.1)/.85)),mix((-.72,-.35,.35),(.55,-.28,.30),ease((u-.1)/.85)),lens=36)
        elif sh=='e12':
            vis(*ST,'berm','lew','M1','M2','herd','J');s.gun();s.day((0,-3,1),sun=(.6,.4,.7));s.herd(lambda i:(-13+R_(i)*26,-9-R_(i,1)*26,pi+.4*(R_(i,2)-.5)+(R_(i,4)>.6)*2,('wlk','std','eat')[int(R_(i,5)*3)],t*.9+R_(i,3) if R_(i,5)<.33 else R_(i,6)),t,230);s.crew(t);M1.face();M2.face();s.kneel(J,(-.62,.15,-.22),0,head=(.02,.2*math.sin(t*2),0),legs=False,lean=.08);J.face();aim(cam,mix((.35,2.5,1.75),(.15,1.7,2.15),ease(u)),mix((0,-3.5,1.1),(0,-6,.9),ease(u)),lens=30)
        elif sh=='e13':
            vis(*ST,'berm','lew','M1','M2','J');s.gun(pitch=.01*br);s.day((0,0,1),sun=(.35,-.7,.6));g=(.3*math.sin(t*1.5),-9,1.3);s.crew(t,K=dict(head=(.05,0,0),lean=.14),A=dict(head=(.02,.05,0)));k=ease((t-1.2)/.3);s.kneel(J,(-.66,.14,-.20),0,legs=False,lean=.06,head=(.0,-.10,0),L=((.10,-.40,.62),(0,-1,.1),(0,0,-1),fl),R=(mix((-.22,-.30,.70),(-.26,-.28,1.28),k),mix((0,-1,.1),(-.1,-.2,1),k),(0,-1,0),dict(curl=.05 if k>.5 else .4)))
            M1.face(frown=.8,blink=max(.25,bl(1.0)),gaze=g);M2.face(sad=.5,brow=.5,up=.3,smile=-.2,blink=bl(.4,1.9),gaze=g);J.face(frown=.9,brow=-.1,blink=max(.15,bl(1.5)),gaze=g);aim(cam,mix((.15,-3.9,1.35),(-.12,-2.75,1.28),ease(u)),mix((0,0,1.10),(-.15,0,1.14),ease(u)),lens=34)
        elif sh=='e15':
            vis(*ST,'berm','lew','M1','M2','dust');s.gun();s.day((0,-.6,1.1),sun=(.35,-.7,.6));h=abs(math.sin((t-.55)*9))*(t>.55);s.pan.rotation_euler=(0,0,.5+.05*h);s.crew(t,K=dict(head=(.16,.10,0),lean=.16,L=((.10,-.66,1.13+.16*h),(-.45,-.8,-.15),(0,0,-1),dict(curl=.15))),A=dict(head=(.15,.55,0)));g=(0,-.65,1.05);M1.face(frown=1,brow=.1,open=.15,blink=bl(.35),gaze=g);M2.face(brow=.8,up=.6,sad=.5,open=.2,gaze=g,blink=bl(1.0));s.dust(t,lambda i,tb:(0,-.66,1.05),9,.8,.02,.13,.35);aim(cam,mix((-.75,-3.0,1.75),(-.5,-2.5,1.62),ease(u)),(.20,-.3,1.10),lens=34)
        elif sh=='e16':
            vis(*ST,'herd','dust');s.day((0,0,1),sun=(.5,-.5,.7))
            def f(i):a=6.28*R_(i);r=.8+2.6*R_(i,1)+4.4*t*(.8+.4*R_(i,2));return(r*math.sin(a),-r*math.cos(a),a,'run',t*2.4+R_(i,3))
            s.herd(f,t,46);s.dust(t,lambda i,tb:(f(i)[0]*tb/max(t,.01),f(i)[1]*tb/max(t,.01),0),46,1.1,.1,.6,.5);aim(cam,mix((.5,-9.5,3.6),(0,-11.5,4.6),ease(u)),(0,-.8,.7),lens=30)
        elif sh in('e17','e19'):
            sk=0 if sh=='e17' else 1.25;vis(*ST,'truck','lew','M1','dust',*(['M2','herd'] if sk else ['M2']));s.day((0,0,2),sun=(.5,-.6,.65));y=-9*t*(sk>0);m=s.truckp((0,y,0),0,t,-9 if sk else 0,sk);q=1 if sk else ease(t/.7);bb=V((.05*math.sin(t*26),0,.07*abs(math.sin(t*21))))*(sk>0);s.lw.matrix_basis=m@M.Translation(V((0,-.30,2.35+.35*(1-q)))+bb)@Rz((.25*math.sin(t*13)+.1*math.sin(t*29))*(sk>0))@M.Rotation(.12*math.sin(t*17)*(sk>0),4,'X')
            g=s.lw.matrix_basis;rt=m@V((0,.42,1.04));rt=V(rt)+bb*1.3;iv=(M.Translation(rt)).inverted();h=lambda p:tuple(iv@(g@V(p)));PP(M1,tuple(rt),0,lean=.12+.08*math.sin(t*19)*(sk>0),side=.10*math.sin(t*13)*(sk>0),head=(.0+.15*math.sin(t*22)*(sk>0),0,.12*math.sin(t*16)*(sk>0)),L=(h((.06,.02,-.03)),(-.3,-1,.1),(-1,0,0),dict(curl=.9)),R=(h((-.035,.28,-.07)),(.1,-1,.1),(1,0,0),dict(curl=1.1)));M1.face(**(dict(up=.8,brow=.8,sad=.8,open=.35,blink=.5+.5*math.sin(t*30)) if sk else dict(smile=.7*q,frown=.4,brow=.3,blink=bl(1.0))))
            if sh=='e17':k=ease((t-.9)/.3);PP(M2,tuple(m@V((.55,.75,1.04))),0,head=(-.1,-.25,0),L=((.22,-.1,.80),(0,-.1,-1),(-1,0,0),fl),R=(mix((-.22,-.35,1.30),(-.22,-.35,1.50),k),(0,-.3,1),(1,0,0),dict(curl=1.3 if k>.5 else .5,index=1.3,thumb=-.6)));M2.face(smile=.9,brow=.4,blink=bl(.5,1.5));aim(cam,mix((1.9,-5.4,2.3),(1.3,-4.4,2.6),ease(u)),(.1,0,2.05),lens=32)
            else:
                PP(M2,tuple(V(m@V((.52,1.2,.72)))+bb),0,lean=.3,head=(.1,.1*math.sin(t*18),0),legs=False,L=((.30,-.15,.95),(0,-.5,-.8),(-1,0,0),dict(curl=1.1)),R=((-.06,-.15,1.58),(.3,.3,.8),(0,0,-1),dict(curl=.5)));M2.face(blink=1,sad=.9,smile=-.5,open=.2);s.dust(t,lambda i,tb:((-.8,.8)[i%2],-9*tb+1.8,0),40,1.0,.15,.8,.7);s.herd(lambda i:(-9+R_(i)*18,y+9+R_(i,1)*14,0,'run',t*2.3+R_(i,3)) if abs(-9+R_(i)*18)>2.6 else None,t,24);j=.05*math.sin(t*24);aim(cam,(mix(-1.9,-1.5,u),y-4.3,2.45+j),(0,y+.0,2.12+j*.5),lens=31)
        elif sh=='e18':
            vis(*ST,'truck','J','M1','lew','herd','E1','dust');s.day((0,0,1),sun=(.7,-.3,.6));y=-8*t;m=s.truckp((0,y+1.5,0),0,t,-19,.6);s.lw.matrix_basis=m@M.Translation((0,-.3,2.35));PP(M1,tuple(m@V((0,.42,1.04))),0,lean=.15,head=(0,0,0),legs=False,L=((.06,-.70,1.28),(-.3,-1,.1),(-1,0,0),dict(curl=.9)),R=((-.04,-.45,1.24),(.1,-1,.1),(1,0,0),dict(curl=1.1)));M1.face(frown=.8);PP(J,tuple(m@V((.34,-.50,.42))),0,hip=.95,legs=False,L=((.12,-.38,1.06),(0,-.8,.5),(0,0,-1),dict(curl=1)),R=((-.12,-.38,1.06),(0,-.8,.5),(0,0,-1),dict(curl=1)));J.face(frown=1,open=.3)
            s.E1.pose(root=(.6,y-3.0-3.2*t,0),yaw=.0,gait=2,ph=t*2.7,head=(0,-.74,1.60),hy=.5*math.sin(t*4),lid=.25);s.herd(lambda i:((-1.0,-2.2,-3.2,2.9,3.9,-4.5,-1.8)[i%7]+.4*R_(i),y-1.6-R_(i,1)*3.2-(i//7)*2-(3+R_(i,2))*t,.1*math.sin(i),'run',t*2.7+R_(i,3)),t,13);s.dust(t,lambda i,tb:((-.8,.8)[i%2],-8*tb+3.2,0),46,1.0,.12,.8,.7);aim(cam,(2.3,y-3.0-3.2*t-4.0,1.55),(.25,y-2.2-2.2*t,1.15),lens=30)
        elif sh=='e20':
            vis(*ST,'J','bino','truck');s.day((0,0,1.5),sun=(.4,-.7,.6));s.truckp((.5,3.6,0),YH+.2);q=ease((t-.5)/.3);b=mix((0,-.20,1.535),(0,-.30,1.20),q);rb=V(b);PP(J,(0,0,0),0,head=(.0,.18*math.sin(t*2.2)*(1-q),.10*q),L=(tuple(rb+V((.085,.045,-.075))),(-.3,-.6,.75),(-1,-.1,0),dict(curl=.9)),R=(mix(tuple(rb+V((-.085,.045,-.075))),(-.20,.02,1.66),q),mix((.3,-.6,.75),(.55,.1,.8),q),mix((1,-.1,0),(.3,1,0),q),dict(curl=.9 if q<.5 else .6)),breath=br)
            s.bino.matrix_basis=M.Translation(b)@M.Rotation(.18*math.sin(t*2.2)*(1-q),4,'Z');J.face(brow=.8*q,frown=.3*q,up=.3*q,sad=.3*q,smile=-.3*q,blink=bl(.95),gaze=(.4,-4,1.9) if q>.5 else None);aim(cam,mix((.35,-2.7,1.55),(.2,-2.1,1.50),ease(u)),(0,0,1.38),lens=34)
        elif sh in('e22','e24','e25'):
            vis(*ST,'S','herd',*(['E1','E2'] if sh!='e24' else []),*(['dust'] if sh=='e25' else []));s.day((0,0,1),sun=(-.5,-.55,.65));P_=[(-1.5,.4,.9),(1.35,.3,-.7),(-.9,1.9,2.4),(.95,2.0,3.9),(2.1,1.7,1.0),(-2.3,1.7,.2),(.2,3.1,5.0)]
            if sh=='e22':
                ek=lambda o:.20+.16*max(0,math.sin(t*5+o));s.E1.pose(root=(-1.15,-.25,0),yaw=.75,head=(0,-.72,ek(0)),hp=1.05,pitch=.28);s.E2.pose(root=(1.15,-.1,0),yaw=-.9,head=(0,-.72,ek(2)),hp=1.05,pitch=.28);s.herd(lambda i:(P_[i+2][0]*1.1,P_[i+2][1]*1.1,P_[i+2][2],'eat',int(t*5+i*2)*.25),t,5);q=ease((t-1.75)/.45);s.S.pose(root=(0,.6,0),head=mix((0,-.72,.25),(0,-.46,1.80),q),hp=mix(1.05,0,q),pitch=.28*(1-q),hy=q*.75*math.sin(max(0,t-2.3)*3.2),lid=.15+.8*bl(2.9));aim(cam,mix((.9,-5.2,1.15),(.15,-3.5,1.45),ease(u)),mix((0,0,.85),(0,.4,1.30),ease(u)),lens=33)
            elif sh=='e24':q=ease((t-.12)/.12);s.S.pose(hy=.75*(1-q),head=(0,-.50,1.74+.07*q),lid=.5*(1-q)-.25*q,hr=0);s.herd(lambda i:(P_[i][0]*1.5,P_[i][1]*1.3+1.6,P_[i][2],'eat' if t<.55 else 'std',int(t*5+i*2)*.25 if t<.55 else .5),t,7);aim(cam,mix((.20,-1.75,1.76),(.10,-1.35,1.78),ease(t/.3)),(0,-.45,1.70),lens=42)
            else:
                v=3.6*t+1.4*t*t;[E.pose(root=(x,y+v*k,0),yaw=pi+a,gait=2,ph=t*2.6+p,head=(0,-.74,1.58),lid=.15) for E,x,y,k,a,p in((s.S,0,-.6,1,0,.1),(s.E1,-1.1,-.9,.95,.1,.5),(s.E2,1.1,-.8,1.03,-.1,.8))];s.herd(lambda i:(P_[i%7][0]*1.2+(i//7)*.9,P_[i%7][1]+v*(.9+.2*R_(i))+(i//7)*2.2,pi+.2*(R_(i,1)-.5),'run',t*2.5+R_(i,3)),t,12);s.dust(t,lambda i,tb:(P_[i%7][0],P_[i%7][1]-.6+3.6*tb+1.4*tb*tb,0),46,1.0,.1,.65,.6);aim(cam,mix((.5,-4.6,1.0),(.3,-4.0,1.5),ease(u)),mix((0,0,1.0),(0,6,.9),ease(u)),lens=32)
        elif sh=='e23':
            vis(*ST,'S','herd');s.day((0,-.4,1.6),sun=(-.6,-.55,.6));s.S.pose(hy=.95*math.sin(t*2.1),head=(.03*math.sin(t*2.1),-.48,1.76),hp=.02,lid=.12+.85*bl(.75,1.9));s.herd(lambda i:(-3.4+R_(i)*6.8,1.6+R_(i,1)*5,R_(i,2)*6.28,'eat',int(t*5+i*3)*.25),t,13);aim(cam,mix((.75,-2.6,1.62),(.45,-2.0,1.62),ease(u)),mix((0,.2,1.15),(0,-.25,1.42),ease(u)),lens=34)
        elif sh=='e28':
            vis(*ST,'berm','lew','S','herd');s.gun(pitch=-.10);s.day((0,-.8,1.2),sun=(.8,-.45,.7));q=ease((t-.2)/.5);a=[.95,1.35,1.75];pk=max([0]+[max(0,1-abs(t-x)/.13) for x in a]);r=ease((t-2.1)/.25);hd=mix(mix((0,-.46,1.76),(0,-.88,1.30),q),(0,-1.02,1.10),pk);hd=mix(hd,(0,-.46,1.82),r);s.S.pose(root=(0,-2.30,0),yaw=pi,head=tuple(hd),hp=.45*q*(1-r)+.3*pk,hy=-.95*r,lid=.25+.7*bl(2.6));s.lw.matrix_basis=s.lw.matrix_basis@M.Rotation(.06*pk,4,'X');s.herd(lambda i:(-4-R_(i)*14,-9+R_(i,1)*14,R_(i,2)*6.28,('eat','std')[R_(i,3)>.7],int(t*4+i)*.25),t,40);aim(cam,mix((3.7,-1.7,1.35),(3.0,-1.75,1.45),ease(u)),mix((0,-1.45,1.08),(0,-1.75,1.25),ease(u)),lens=35)
if __name__=='__main__':
    mode,out=sys.argv[1:3];want=sys.argv[3:] or [x[0] for x in S];os.makedirs(out,exist_ok=True);W=int(os.environ.get('W','324' if mode=='still' else '648'))
    sc=reset(W,W*16//9,int(os.environ.get('SPP','8' if mode=='still' else '6')),world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.cycles.transparent_max_bounces=40;cam=camera();cs=World();cam.data.clip_end=400
    for n,b,e in S:
        if n not in want:continue
        F=range(math.ceil(b*FPS),math.ceil(e*FPS));t0=time.time()
        if mode=='still':F=[F[int(len(F)*q)] for q in map(float,os.environ.get('Q','.6').split(','))]
        for f in F:
            p=f'{out}/{n}_{f:05d}.jpg' if mode=='still' else f'{out}/{f:05d}.jpg'
            if mode!='still' and (f%int(os.environ.get('STEP','1')) or os.path.exists(p)):continue
            [cs.frame(n,f/FPS-b,e-b,cam) for _ in (0,1)];sc.render.filepath=p+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p+'.tmp.jpg',p)
        print('SHOT',n,len(F),round(time.time()-t0,1),flush=True)
