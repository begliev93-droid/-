"""Ролик 06 «Как пилоты посадили самолёт, почти ничего не видя» (рейс 9, 1982).  python film.py still|render OUT [план…]"""
import sys,os,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
FPS=24;TOTAL=61.0
B=[('d01',0),('d02',2.9),('d03',5.86),('d04',8.32),('d05',10.94),('d06',12.56),('d07',15.5),('d08',16.52),('d09',19.2),('d10',22.0),('d11',25.96),('d12',27.92),('d13',30.38),('d14',31.86),('d15',33.84),('d16',36.42),('d17',38.42),('d17b',39.8),('d18',41.74),('d19',45.0),
('d20',49.0),('d21',50.46),('d22',51.3),('d23',52.1),('d24',53.3),('d25',55.1),('d26',57.66),('d27',59.4)]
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
        R=random.Random(9);wh=mat('#E9ECEA',.35);navy=mat('#234B66',.35);al=mat('#B9C2C6',.35,.7);dk=mat('#20282C',.5);tl=mat('#2F7C86',.75);shirt='#F1F2EE';gold=mat('#E2C25E',.35,.6);win=mat('#FFE7B0',.4,emit=3.2);glow=mat('#CDEBFF',.5,emit=9);elm=mat('#7FC4FF',.5,emit=8)
        flipy=lambda p:V((p.x,p.z,p.y))
        # экипаж
        def pilot(**k):
            P=Person(cloth=shirt,pants='#26323C',knit=False,short_sleeve=True,**k);box((.05,.012,.27),mat('#1F3040',.6),par=P.tor,loc=(0,-.127,.30),rot=(-.05,0,0),bev=.004);box((.06,.018,.035),mat('#1F3040',.6),par=P.tor,loc=(0,-.118,.455),bev=.008)
            for sd in(-1,1):
                box((.062,.10,.014),mat('#1F3040',.6),par=P.tor,loc=(sd*.150,.0,.448),rot=(0,sd*.38,0),bev=.005);[box((.050,.011,.017),gold,par=P.tor,loc=(sd*.152,-.03+.02*i,.449),rot=(0,sd*.38,0),bev=.002) for i in range(4)];box((.07,.010,.07),mat(shirt,.8),par=P.tor,loc=(sd*.085,-.128,.33),bev=.005)
            torus(.158,.010,dk,par=P.head,loc=(0,.012,.03),rot=(0,pi/2,pi/2),scale=(1.18,1,1));[ball((.022,.038,.045),dk,16,par=P.head,loc=(sd*.158,.008,-.002)) for sd in(-1,1)];tube([(.160,-.02,-.02),(.150,-.10,-.07),(.07,-.172,-.092)],.0055,dk,par=P.head);ball((.014,.014,.014),dk,12,par=P.head,loc=(.062,-.175,-.093));return P
        s.K=grp('K',lambda:pilot(hair='#B59A72',style='side',eye='#4A86A8',nose=1.05,jaw=.28,face=(1.02,1,1.02),width=1.06,brow=1.1))
        s.F=grp('F',lambda:pilot(hair='#2A1C14',style='short',eye='#5A4630',skin='warm',nose=1.15,jaw=.15,face=(1.05,1,.97),width=1.02,brow=1.25))
        def pas(**k):return Person(**k)
        def woman():
            P=Person(skin='light',hair='#7A3E22',style='short',eye='#4A7A5C',cloth='#C9A2B4',pants='#4A4452',nose=.8,jaw=.45,face=(.95,1,.98),width=.90,h=.97,brow=.8);h=mat('#7A3E22',.75,bump=('wave',38,.8,'X'));ball((.085,.075,.075),h,24,par=P.head,loc=(0,.12,.15));[capsule((sd*.140,.03,.08),(sd*.150,.035,-.13),.030,h,.018,par=P.head) for sd in(-1,1)];return P
        s.P1=grp('P1',woman);s.P2=grp('P2',lambda:Person(skin='pale',hair='#BDB9AE',style='side',eye='#5A7A8A',cloth='#4F6E5C',pants='#3A3F42',glasses=True,nose=1.25,jaw=.08,face=(1.06,1,.97),width=1.14));s.P3=grp('P3',lambda:Person(skin='#8A5A3C',hair='#1E1512',style='short',eye='#3A2A1C',cloth='#3F6FA0',pants='#33373B',nose=1.1,jaw=.3,width=1.0))
        PEO.update(K=s.K,F=s.F,P1=s.P1,P2=s.P2,P3=s.P3)
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face);P.on=True;P.pose()
        # самолёт: нос к −Y, длина 14
        def plane():
            e=empty();F_=[(-7.0,.03,.03,0,-.12),(-6.85,.20,.18,0,-.11),(-6.45,.42,.42,0,-.06),(-5.8,.58,.60),(-4.8,.65,.65),(3.0,.65,.65),(4.8,.50,.50,0,.10),(6.4,.22,.25,0,.32),(7.1,.05,.06,0,.42)]
            loft(F_,wh,fn=flipy,par=e);loft([(g[0],g[1]*1.008,g[2]*1.008,*(g[3:] if len(g)>3 else(0,0))) for g in F_],navy,fn=lambda p:V((p.x,p.z,min(p.y,-.16))),par=e);loft([(-6.25,.05,.05,0,.38),(-5.95,.24,.28,0,.45),(-5.4,.36,.44,0,.50),(-4.4,.40,.52,0,.50),(-3.3,.36,.46,0,.45),(-2.1,.10,.14,0,.45)],wh,fn=flipy,par=e)
            for sd in(-1,1):
                def wing(A,m=wh):
                    bm=bmesh.new();v=[bm.verts.new((sd*x,y,z)) for x,y,z in A];[bm.faces.new([v[i] for i in f]) for f in((0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0))];bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=frombm(bm,m,smooth=False,par=e);b=o.modifiers.new('b','BEVEL');b.width=.03;b.segments=3
                wing([(.45,-1.7,-.22),(.45,1.5,-.20),(6.3,3.5,.42),(6.3,2.65,.42),(.45,-1.7,-.42),(.45,1.5,-.32),(6.3,3.5,.38),(6.3,2.65,.37)]);wing([(.2,5.2,.42),(.2,6.5,.44),(2.3,7.1,.62),(2.3,6.5,.62),(.2,5.2,.34),(.2,6.5,.40),(2.3,7.1,.59),(2.3,6.5,.58)])
                [box((.012,.085,.11),win,par=e,loc=(sd*.655,-5.0+.25*i,.13),bev=.01) for i in range(34)];[box((.012,.08,.09),win,par=e,loc=(sd*.395,-5.2+.25*i,.70),rot=(0,sd*.25,0),bev=.01) for i in range(8)]
                box((.20,.02,.12),mat('#8FC4E0',.1,emit=.9),par=e,loc=(sd*.13,-6.03,.58),rot=(-.55,0,sd*.45),bev=.01);ball((.06,.06,.06),mat('#FF6A7A' if sd>0 else '#7CF5B0',.4,emit=9),12,par=e,loc=(sd*6.32,3.0,.40))
            bm=bmesh.new();v=[bm.verts.new((x,y,z)) for x in(-.06,.06) for y,z in((4.5,.55),(6.7,.62),(7.6,2.75),(6.8,2.75))];[bm.faces.new([v[i] for i in f]) for f in((0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0))];bmesh.ops.recalc_face_normals(bm,faces=bm.faces);o=frombm(bm,navy,smooth=False,par=e);b=o.modifiers.new('b','BEVEL');b.width=.04;b.segments=3
            s.en=[];s.fan=[]
            for x in(4.2,2.3,-2.3,-4.2):
                ax=abs(x);y=-1.7+(ax-.45)*.744-.35;z=-.42+(ax-.45)*.135-.20;q=empty(e,(x,y,z));fl=lambda p:V((p.x,p.z,p.y))
                loft([(-.62,.27,.27),(-.55,.315,.315),(.0,.31,.31),(.55,.20,.20)],wh,par=q,fn=fl,cap=False).modifiers.new('s','SOLIDIFY').thickness=.03;cyl(.24,.03,dk,par=q,loc=(0,-.30,0),rot=(pi/2,0,0));cyl(.13,.55,al,.07,par=q,loc=(0,.62,0),rot=(-pi/2,0,0));box((.05,.9,.28),wh,par=q,loc=(0,.25,.28),bev=.02)
                f=empty(q,(0,-.34,0));[box((.030,.012,.20),al,par=f,loc=(.125*math.sin(a),0,.125*math.cos(a)),rot=(0,a,.0),bev=0) for a in[i*2*pi/12 for i in range(12)]];ball((.055,.09,.055),dk,16,par=f);s.fan.append(f)
                g=empty(q);torus(.262,.022,glow,par=g,loc=(0,-.56,0),rot=(pi/2,0,0));ball((.11,.60,.11),glow,18,par=g,loc=(0,1.10,0));ball((.19,.30,.19),mat('#9CD2FF',.5,emit=3,alpha=.4),18,par=g,loc=(0,.95,0));s.en.append(g)
            return e
        s.pl=grp('plane',plane)
        def gear():
            e=empty(s.pl);ty=mat('#23282B',.8)
            for x,y in((0,-5.3),(.75,.5),(-.75,.5),(.38,1.1),(-.38,1.1)):
                capsule((x,y,-.4),(x,y,-1.12),.05,al,par=e)
                for k in(-.11,.11):
                    for yy in((0,) if y<-5 else(-.17,.17)):cyl(.16,.10,ty,par=e,loc=(x+k,y+yy,-1.16),rot=(0,pi/2,0))
        grp('gear',gear)
        def elmo():
            e=empty(s.pl)
            for sd in(-1,1):tube([(sd*(.5+.58*i),-1.74+.431*i,-.32+.079*i) for i in range(11)],.040,elm,par=e,nurbs=False)
            ball((.20,.14,.19),elm,16,par=e,loc=(0,-6.93,-.11))
        grp('elmo',elmo);s.es=grp('elmo',lambda:[tube([(0,0,0)]*4,.022,mat('#DFF2FF',.5,emit=12),nurbs=False,par=s.pl) for _ in range(12)])
        # облака: 4 общих сетки
        def cm(k,m):
            bm=bmesh.new();r=random.Random(k)
            for _ in range(20):bmesh.ops.create_icosphere(bm,subdivisions=3,radius=r.uniform(.45,1.0),matrix=M.Translation((r.gauss(0,1.25),r.gauss(0,.8),r.gauss(0,.35))))
            o=frombm(bm,m);q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=.13;q.use_smooth_shade=True;q=o.modifiers.new('s','SMOOTH');q.factor=.5;q.iterations=7
            tx=bpy.data.textures.get('puff') or bpy.data.textures.new('puff','CLOUDS');tx.noise_scale=.55;q=o.modifiers.new('d','DISPLACE');q.texture=tx;q.strength=.42;q.mid_level=.45;q=o.modifiers.new('s2','SMOOTH');q.factor=.5;q.iterations=2
            bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));o.modifiers.clear();o.data=me;o.location=(0,0,-500);return o
        cl_=mat('#B4C6D4',1,emit=.05);ash=mat('#62666A',1,var=.08)
        s.cl=grp('cl',lambda:[dup(o,None,(0,0,-500)) for o in[cm(k,cl_) for k in range(4)] for _ in range(11)]);s.ac=grp('ash',lambda:[dup(o,None,(0,0,-500)) for o in[cm(k+9,ash) for k in range(4)] for _ in range(8)]);s.cr=[(R.random(),R.random(),R.random(),R.uniform(.7,1.3),R.random()*6) for _ in range(60)]
        def stars():
            bm=bmesh.new()
            for _ in range(300):a=R.uniform(0,2*pi);z=R.uniform(-.1,1);r=math.sqrt(1-z*z);bmesh.ops.create_icosphere(bm,subdivisions=1,radius=R.uniform(.10,.28),matrix=M.Translation((190*r*math.cos(a),190*r*math.sin(a),190*z)))
            return frombm(bm,mat('#FFFFFF',.5,emit=1.7))
        grp('stars',stars);s.moon=grp('moon',lambda:ball((7,7,7),mat('#F4F1DC',.9,emit=1.8),40))
        s.sea=grp('sea',lambda:box((600,600,.1),mat('#1F4A60',.22,bump=('noise',.9,.9)),bev=0))
        # крупный двигатель: вход к −Y, радиус 1
        def big():
            e=empty();fl=lambda p:V((p.x,p.z,p.y));loft([(-1.0,.98,.98),(-.96,1.08,1.08),(-.80,1.16,1.16),(0,1.22,1.22),(1.3,1.12,1.12),(2.3,.86,.86)],wh,par=e,fn=fl,cap=False);loft([(-1.0,.98,.98),(-.93,.94,.94),(-.5,.96,.96),(1.0,.96,.96)],al,par=e,fn=fl,cap=False);torus(1.02,.055,al,par=e,loc=(0,-.97,0),rot=(pi/2,0,0))
            cyl(.52,1.4,al,.28,par=e,loc=(0,2.7,0),rot=(-pi/2,0,0));box((.22,3.4,1.2),wh,par=e,loc=(0,1.2,1.5),bev=.08);box((9,4.6,.34),wh,par=e,loc=(0,3.0,2.1),rot=(.03,0,0),bev=.12)
            f=empty(e,(0,-.28,0));bl=mat('#8C989E',.28,.9)
            for i in range(22):
                a=i*2*pi/22;bm=bmesh.new();v=[bm.verts.new(p) for p in((-.05,.05,.24),(.05,-.05,.24),(.13,-.12,.60),(.15,-.07,.94),(-.11,.09,.94),(-.10,.10,.60))];bm.faces.new((v[0],v[1],v[2],v[5]));bm.faces.new((v[5],v[2],v[3],v[4]));o=frombm(bm,bl,par=f,rot=(0,a,0));o.modifiers.new('s','SOLIDIFY').thickness=.018
            loft([(-.42,.005,.005),(-.32,.13,.13),(-.10,.235,.235),(.05,.26,.26)],dk,par=f,fn=fl);tube([((.02+.04*i)*math.cos(i*.9),-.41+.045*i,(.02+.04*i)*math.sin(i*.9)) for i in range(6)],.014,mat('#F1EEE4',.5),par=f);s.bf=f;return e
        grp('big',big);s.bg=mat('#9CD2FF',.6,emit=1).copy();s.bgn=s.bg.node_tree.nodes['Principled BSDF'];s.bgd=grp('big',lambda:cyl(.94,.02,s.bg,loc=(0,.10,0),rot=(pi/2,0,0),bev=0));s.bl=grp('big',lambda:light('POINT',(0,-.75,0),(0,0,0),0,'#A9D8FF',.3));s.bx=grp('big',lambda:(ball((.42,1.5,.42),s.bg,24,loc=(0,4.3,0)),ball((.25,.9,.25),glow,20,loc=(0,3.9,0))))
        # кабина пилотов: лица к −Y, стекло y=−1.15
        pn=mat('#4E5C62',.6,var=.05);gs=mat('#2A3338',.85,bump=('noise',30,.3));led=mat('#7FE0C0',.4,emit=2.5);lw=mat('#FFE7B0',.4,emit=2.2)
        def cock():
            box((2.6,.06,2.2),mat('#55666C',.8),loc=(0,1.15,1.1),bev=0);[box((.06,2.5,2.2),mat('#5F7076',.8),loc=(x,0,1.1),bev=0) for x in(-1.24,1.24)];box((2.5,2.4,.06),pn,loc=(0,.0,2.0),bev=0)
            for x,z,w,h in((-.85,1.45,.5,.8),(.85,1.45,.5,.8),(0,1.72,.9,.34)):
                box((w,.10,h),pn,loc=(x,1.06,z),bev=.02)
                for i in range(4):
                    for j in range(3):cyl(.020,.02,(led,lw,dk,dk)[(i*3+j)%4],loc=(x-w*.33+w*.22*i,1.0,z-h*.3+h*.3*j),rot=(pi/2,0,0))
            box((.62,1.1,.07),pn,loc=(0,-.25,1.93),rot=(-.10,0,0),bev=.02);[cyl(.014,.03,(dk,lw,dk,led,dk)[(i+j)%5],loc=(-.22+.11*i,-.68+.17*j,1.875+.017*j),rot=(pi,0,0)) for i in range(5) for j in range(5)]
            box((2.36,.42,.07),gs,loc=(0,-.90,1.055),bev=.03);box((2.3,.05,.46),pn,loc=(0,-.72,.80),bev=.01)
            for x in(-.66,-.42,-.18,.18,.42,.66):
                for z in(.90,.70):cyl(.085,.02,dk,loc=(x,-.690,z),rot=(-pi/2,0,0));torus(.086,.008,al,loc=(x,-.680,z),rot=(pi/2,0,0));box((.008,.004,.07),lw,loc=(x+.015,-.677,z+.02),rot=(0,.5*x*7+z*5,0),bev=0)
            box((.34,.9,.5),pn,loc=(0,-.28,.55),bev=.03);[(capsule((x,-.30,.80),(x,-.36,.98),.010,al),box((.030,.05,.035),dk,loc=(x,-.365,.99),bev=.01)) for x in(-.09,-.03,.03,.09)]
            for sd in(-1,1):box((.46,.14,.95),tl,loc=(sd*.46,.24,.85),bev=.05);box((.28,.10,.22),tl,loc=(sd*.46,.24,1.45),bev=.04)
        grp('cock',cock);s.yk=grp('cock',lambda:[(lambda e:(tube([(-.15,0,.10),(-.17,0,.0),(-.11,0,-.07),(.11,0,-.07),(.17,0,0),(.15,0,.10)],.016,dk,par=e),box((.10,.05,.07),dk,par=e,loc=(0,0,-.06),bev=.015),capsule((0,0,-.08),(0,-.12,-.40),.022,al,par=e),e)[-1])(empty(None,(sd*.46,-.42,1.045))) for sd in(1,-1)])
        def frame_():
            f=mat('#D9DEDC',.45)
            for x0,x1 in((-1.12,1.12),):box((2.5,.10,.10),f,loc=(0,-1.17,1.80),bev=.03);box((2.5,.10,.09),f,loc=(0,-1.17,1.065),bev=.03);box((2.5,.08,.26),pn,loc=(0,-1.17,1.95),bev=.01)
            for x in(-1.13,0,1.13):box((.085,.10,.80),f,loc=(x,-1.17,1.43),bev=.03)
        grp('frame',frame_);grp('nose',lambda:(box((3.2,.10,1.3),wh,loc=(0,-1.24,.37),bev=.04),box((3.2,.10,1.1),wh,loc=(0,-1.24,2.40),bev=.04),[box((.6,.10,.9),wh,loc=(x,-1.24,1.43),bev=.03) for x in(-1.47,1.47)]))
        s.zap=grp('zap',lambda:[tube([(0,0,0)]*6,.0045,mat('#BFE4FF',.5,emit=14),nurbs=False) for _ in range(14)]);grp('zapl',lambda:[light('AREA',(x,-1.35,1.45),(x,0,1.4),16,'#7FC4FF',.5) for x in(-.5,.5)])
        # мутное стекло: чистая полоска у внешнего края со стороны капитана (x .93…1.02)
        mk=mat('#8FA0A8',.9,emit=.10,bump=('noise',60,.9),var=.10);mk2=mat('#B9C6CC',.9,emit=.16);X0,X1=.925,1.015
        def milk():
            box((1.04,.008,.68),mk,loc=(-.56,-1.14,1.43),bev=0);box((X0-.04,.008,.68),mk,loc=((X0+.04)/2,-1.14,1.43),bev=0);box((.075,.008,.68),mk,loc=(X1+.0375,-1.14,1.43),bev=0)
            for i in range(150):
                x=R.uniform(-1.05,X0-.02);z=R.uniform(1.12,1.74);l=R.uniform(.03,.14);a=R.gauss(1.3,.25)
                if x+l*.3<X0:capsule((x,-1.133,z),(min(X0-.004,x+l*math.cos(a)),-1.133,min(1.765,z+l*math.sin(a))),.0011,mk2)
            for x,z,r in((.30,1.36,.05),(.42,1.35,.035),(.58,1.37,.045),(-.40,1.36,.05),(-.60,1.35,.04),(.70,1.34,.03)):[cyl(r*k,.001,mat('#FFE7B0',.5,emit=.9,alpha=.10),loc=(x,-1.131+.0006*j,z),rot=(pi/2,0,0),bev=0) for j,k in enumerate((1.5,1.,.6))]
        s.mk=mk;grp('milk',milk);ol=mat(OR,.5,emit=1.25);s.strip=grp('strip',lambda:[box((.0075,.010,.68),ol,loc=(x,-1.132,1.43),bev=.002) for x in(X0,X1)]);s.sl=grp('strip',lambda:light('AREA',(.97,-1.20,1.43),(.75,0,1.42),2.2,'#FF7A40',.30))
        # салон
        def cabin():
            w=mat('#C9D2D0',.8);box((.06,8,2.4),w,loc=(-1.5,2.2,1.2),bev=0);box((.06,8,2.4),w,loc=(1.5,2.2,1.2),bev=0);box((3,8,.05),w,loc=(0,2.2,2.25),bev=0);box((3,8,.05),mat('#3B5560',.95),loc=(0,2.2,-.02),bev=0);box((3,.05,2.4),w,loc=(0,6,1.2),bev=0)
            for sd in(-1,1):
                box((.55,7.6,.34),mat('#DDE3E0',.6),loc=(sd*1.22,2.2,1.92),bev=.10);box((.10,7.6,.02),lw,loc=(sd*.90,2.2,1.80),bev=0)
                for i in range(9):ball((.02,.11,.16),mat('#0E1C28',.2),20,loc=(sd*1.46,-.6+.8*i,1.28));torus(.135,.022,mat('#E9ECEA',.5),loc=(sd*1.462,-.6+.8*i,1.28),rot=(0,pi/2,0),scale=(1.25,.9,1))
            b0=None
            for r_ in range(5):
                for x in(-1.08,-.54,.54,1.08):
                    o=[(.48,.50,.13,0,-.08,.42),(.47,.13,.78,0,.20,.82),(.30,.10,.18,0,.19,1.27)]
                    if b0 is None:b0=[box((a,b,c),tl if i<2 else mat('#EFEADB',.8),loc=(0,-300,0),bev=.04) for i,(a,b,c,*_) in enumerate(o)];ar=box((.05,.40,.05),al,loc=(0,-300,0),bev=.015)
                    [dup(q,None,(x+p[3],.95*r_+p[4],p[5])) for q,p in zip(b0,o)];[dup(ar,None,(x+k*.255,.95*r_-.10,.66)) for k in(-1,1)]
        grp('cabin',cabin)
        def rows():
            out=[];sk=[mat(c,.55) for c in('#E9A987','#C98A64','#8A5A3C')];hr=[mat(c,.8) for c in('#2B1B14','#8A6A42','#BDB9AE','#5A3A22')];cs=[mat(c,.9) for c in('#7A8C6A','#9A6A78','#4F6E8C','#C9B48A','#6A5A7A')]
            for r_ in range(0,5):
                for i,x in enumerate((-1.08,-.54,.54,1.08)):
                    if r_==0 and x!=-1.08:continue
                    e=empty(None,(x,.95*r_,0));n=r_*4+i;loft([(.50,.15,.11),(.75,.16,.115),(.92,.18,.115),(1.0,.09,.07)],cs[n%5],par=e);h=empty(e,(0,-.02,1.17));ball((.115,.125,.145),sk[n%3],20,par=h);ball((.124,.130,.125),hr[n%4],20,shape=lambda p:(p.x,p.y+.18*(p.z>-.2),max(p.z,-.35+.9*max(0,-p.y))),par=h,loc=(0,.014,.045));[ball((.013,.01,.018),dk,8,par=h,loc=(k*.042,-.118,.012)) for k in(-1,1)];[capsule((k*.17,0,.88),(k*.19,-.18,.66),.045,cs[n%5],par=e) for k in(-1,1)];out.append((e,h))
            return out
        s.rows=grp('cabin',rows)
        # панель запуска двигателей, лицом к −Y
        rx=(pi/2,0,0);lb=mat('#DDE5E2',.6);crim=mat('#C8344A',.4,emit=5)
        def sw():
            box((1.3,.05,1.7),pn,loc=(0,.025,0),bev=.01);ft=D+'/../engine/fonts/RubikBlack.ttf';s.lv=[];s.rl=[]
            for i in range(4):
                x=-.165+.11*i;text(str(i+1),.036,lb,font=ft,loc=(x,-.002,.135),rot=rx);cyl(.022,.008,al,loc=(x,-.004,0),rot=rx);e=empty(None,(x,-.004,0));capsule((0,0,0),(0,-.050,0),.0075,al,par=e);ball((.012,.012,.012),mat('#E9ECEA',.3),16,par=e,loc=(0,-.054,0));s.lv.append(e);cyl(.017,.006,dk,loc=(x,-.003,.082),rot=rx)
            for r_,z in enumerate((-.14,-.25,-.36,.24,.34,.44)):
                box((.9,.003,.003),lb,loc=(0,-.001,z+.05),bev=0);[(cyl(.016,.026,dk,.014,loc=(-.385+.11*i,-.013,z),rot=rx),box((.04,.002,.007),lb,loc=(-.385+.11*i,-.001,z+.032),bev=0)) for i in range(8)]
        grp('sw',sw);s.rl=[grp('rl%d'%i,lambda:(ball((.014,.008,.014),crim,16,loc=(-.165+.11*i,-.007,.082)),light('POINT',(-.165+.11*i,-.06,.082),(0,0,0),.12,'#FF5A70',.02))) for i in range(4)]
        def arm(sk_):h=Hand(sk_,-1);return h,tube([(0,0,0)]*3,.041,mat(sk_,.5,sss=.18)),torus(.001,.0005,al)
        s.H=grp('H',lambda:arm('#E9A987'))
        # полоса: начало в нуле, дальше к −Y; всё на одном узле
        s.rw=grp('rw',lambda:empty())
        def rway():
            e=s.rw;box((260,260,.1),mat('#2A3B38',.97,bump=('noise',.6,.6)),par=e,loc=(0,-60,-.09),bev=0);box((7,120,.06),mat('#3C4448',.9),par=e,loc=(0,-60,-.05),bev=0);l1=mat('#FFE9B8',.5,emit=16);lg=mat('#8CF5B8',.5,emit=12);w=mat('#DDE3E0',.8)
            b=ball((.17,.17,.17),l1,10,loc=(0,-400,0));[dup(b,e,(sd*3.7,-3*i,.12)) for i in range(40) for sd in(-1,1)];[dup(b,e,(x,3+2.6*i,.12)) for i in range(9) for x in((0,) if i%3 else(-1.4,-.7,0,.7,1.4))];[ball((.17,.17,.17),lg,10,par=e,loc=(-3+.75*i,.6,.12)) for i in range(9)];[box((.28,2.2,.02),w,par=e,loc=(0,-6-5*i,-.008),bev=0) for i in range(20)]
            for x,y,a,c in((16,-30,9,3),(27,-34,10,2.2),(18,-44,3,6.5),(-22,-50,14,2.6)):box((a,4,c),mat('#5A6A70',.8),par=e,loc=(x,y,c/2),bev=.1);[box((.5,.05,.5),win,par=e,loc=(x-a/2+.9+1.1*i,y+2.03,.9+1.2*j),bev=0) for i in range(int(a/1.1)-1) for j in range(max(1,int(c/1.4))) if (i*7+j*3)%4]
        grp('rw',rway);s.smk=grp('smk',lambda:[ball(1,mat('#C9CFD0',1,alpha=.22),14) for _ in range(24)])
        # вулкан
        def volc():
            bm=bmesh.new();n=72;rr=[(0,5.0),(.7,4.9),(1.25,5.9),(1.7,6.0),(3,4.4),(5.5,2.2),(9,.8),(16,0),(40,-.2)];L=[]
            for r,z in rr:L.append([bm.verts.new((max(.01,r)*math.cos(a)*(1+.05*math.sin(a*5+r)),max(.01,r)*math.sin(a)*(1+.05*math.sin(a*4+r)),z+.22*min(1,r/2)*math.sin(a*9+r*2)*(r<12))) for a in[2*pi*i/n for i in range(n)]])
            for a,b in zip(L,L[1:]):
                for i in range(n):bm.faces.new((a[i],b[i],b[(i+1)%n],a[(i+1)%n]))
            frombm(bm,mat('#4A4D4B',.97,bump=('noise',1.6,.9),var=.15));ball((1.15,1.15,.3),mat('#C01830',.5,emit=3.2),24,loc=(0,0,5.35));light('POINT',(0,0,6.6),(0,0,0),900,'#FF6A78',.6)
            for a in(-1.9,-1.35,-.9):tube([((1.3+.9*i)*math.cos(a+.05*math.sin(i*2)),(1.3+.9*i)*math.sin(a+.05*math.sin(i*2)),(6.02,5.45,4.55,3.72,3.0,2.5)[i]+.03) for i in range(6)],.11,mat('#C01830',.5,emit=2.6),rad=[1.2,1.1,1,.8,.6,.2])
        grp('volc',volc);s.bolt=grp('bolt',lambda:tube([(0,0,0)]*7,.05,mat('#E6F2FF',.5,emit=16),nurbs=False))
        s.mic=grp('mic',lambda:(lambda e:(box((.045,.035,.085),dk,par=e,bev=.012),box((.030,.004,.030),al,par=e,loc=(0,-.018,.018),bev=.002),tube([(0,0,-.04),(-.01,.0,-.12),(.0,.03,-.20),(.02,.10,-.34)],.006,dk,par=e),e)[-1])(empty()))
        s.grit=grp('grit',lambda:[ball((.0016,.0016,.004),mat('#E6ECEE',.9,emit=.5),8) for _ in range(150)])
    def mood(s,w,ws,sun,se,sc='#FFFFFF',key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.hide_render=se<=0;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def hand(s,pos,d,palm,frm,k=1.,**p):
        """отдельная рука: pos — запястье, d — куда пальцы, frm — откуда рукав"""
        h,a,c=s.H;h.pose(**p);h.place(pos,d,palm);pos=V(pos);f=V(frm);settube(a,[pos-V(d).normalized()*.02,pos.lerp(f,.5),f],[.86,1.05,1.2]);c.matrix_basis=M.Translation(pos-V(d).normalized()*.012)@V(d).to_track_quat('Z','Y').to_matrix().to_4x4();return h.e.matrix_basis
    def night(s,tgt,key=None,ke=0,rim=None,re=0,w='#1E3850',ws=.85,sun=(-.5,-.5,.7),se=2.2,kc='#FFEBD0'):s.mood(w,ws,sun,se,'#B9D6F5',key,ke,kc,rim,re,'#8FC4F0',tgt);s.moon.location=V((-58,150,62))
    def clouds(s,L,t,v=4.,z=(-9,-5),x=26,y=34,sc=3.2,flat=.55,o0=(0,0,0)):
        for i,o in enumerate(L):
            a,b,c,k,r=s.cr[i];yy=((b*2*y+v*t+y)%(2*y))-y;e=min(1,(y-abs(yy))/5);o.location=(o0[0]+(a*2-1)*x,o0[1]+yy,o0[2]+mix(z[0],z[1],c));o.scale=(sc*k*e,sc*k*e,sc*k*flat*e);o.rotation_euler=(0,0,r)
    def eng(s,k,t,sp=None):
        for i,(g,f) in enumerate(zip(s.en,s.fan)):q=k[i];g.scale=(max(.001,q),)*3;f.rotation_euler=(0,t*(26 if sp is None else sp[i])+i,0)
    def elmo(s,t):
        r=random.Random(int(t*12))
        for o in s.es:
            sd=r.choice((-1,1));q=r.random();p=V((sd*(.6+5.5*q),-1.75+4.1*q,-.3+.75*q));d=V((r.uniform(-.3,.3),-r.uniform(.3,.9),r.uniform(-.4,.5)));settube(o,[p+d*j/3+V((r.uniform(-1,1),r.uniform(-1,1),r.uniform(-1,1)))*.07*(j>0) for j in range(4)],[1,.9,.7,.2])
    def zaps(s,t,n=14):
        r=random.Random(int(t*12)+5)
        for i,o in enumerate(s.zap):
            x,z=r.choice((-1,1))*r.uniform(.06,1.08),r.choice((1.11,1.75)) if i%3 else r.uniform(1.15,1.7);a=r.uniform(0,6.3) if i%3==0 else (1 if z<1.4 else -1)*r.uniform(.5,2.6);l=r.uniform(.05,.10);p=V((x,-1.16,z));P_=[p]
            for j in range(5):a+=r.uniform(-.7,.7);p=p+V((math.cos(a),0,math.sin(a)))*l;P_.append(V((clamp(p.x,-1.09,1.09),-1.16,clamp(p.z,1.10,1.76))))
            settube(o,P_ if i<n else [(0,0,-60)]*6,[1.1,1,.9,.7,.5,.2])
    def pilots(s,t,K=None,F=None):
        """оба у штурвалов; K/F — что изменить"""
        wh_=lambda sd,x:((x+.46-.46+sd*.155,-.41,1.10),(0,-.75,.5),(-sd,.1,0),dict(curl=1.35,thumb=.8));br=math.sin(t*2)
        for P,x,k in((s.K,.46,K or{}),(s.F,-.46,F or{})):
            d=dict(lean=.03,head=(.03,0,0),L=((.155,-.335,1.125),(0,-.75,.5),(-1,.1,0),dict(curl=1.35,thumb=.8)),R=((-.155,-.335,1.125),(0,-.75,.5),(1,.1,0),dict(curl=1.35,thumb=.8)),breath=br,legs=False);d.update(k);rt=d.pop('dx',0);PP(P,(x+rt,0,-.10),0,**d)
    def sitp(s,P,x,t,hp=0,**k):
        PP(P,(x,-.05,hp),0,hip=.52,**k)
        if P.on:
            for i,sd in enumerate((-1,1)):
                tt,sh=P.leg[i];Hp=P.Mt@V((sd*.08,0,-.02));Kn=V((x+sd*.10,-.48,.52+hp));Ft=V((x+sd*.10,-.52,.08));settube(tt,[Hp,Hp.lerp(Kn,.5),Kn+V((0,0,.02)),Kn.lerp(Ft,.5),Ft],[1.1,1.05,.95,.8,.75]);sh.matrix_basis=M.Translation(Ft+V((0,-.05,-.02)))
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);K,F,P1,P2,P3=s.K,s.F,s.P1,s.P2,s.P3;br=math.sin(t*2);SKY=('stars','moon');fl=dict(curl=.35);E0=(.001,)*4;E1=(1,)*4
        sway=M.Translation((.05*math.sin(t*1.3),0,.06*math.sin(t*1.7)))@Euler((.01*math.sin(t*1.1),.02*math.sin(t*.9),0)).to_matrix().to_4x4();s.pl.matrix_basis=sway;flick=lambda a:.75+.25*math.sin(t*50+a)
        if sh in('d01','d03','d07','d08','d13','d25'):
            on={'d01':('plane','cl','sea'),'d03':('plane','cl','elmo','sea'),'d07':('plane','sea'),'d08':('plane','cl','sea'),'d13':('plane','sea'),'d25':('plane','ash','elmo')}[sh];vis(*SKY,*on);s.night((0,0,0));s.sea.location=(0,0,-60);s.clouds(s.cl,t,5,z=(-15,-9));s.eng(E1 if sh in('d01','d03','d25') else E0,t,None if sh in('d01','d03','d25') else(1.5,)*4)
            if sh=='d01':aim(cam,mix((19,-17,6.5),(12.5,-17,3.4),ease(u)),mix((0,0,2.0),(0,-.3,1.0),ease(u)),lens=34)
            elif sh=='d03':s.elmo(t);aim(cam,mix((-10,-15.5,-1.6),(-12.5,-14.5,2.2),ease(u)),mix((0,-1.5,.9),(0,-.6,1.0),ease(u)),lens=34)
            elif sh=='d07':s.sun.data.energy=1.5;aim(cam,mix((6.5,-19,1.6),(5.6,-18,1.3),u),(.3,0,1.0),lens=36)
            elif sh=='d08':
                s.pl.matrix_basis=M.Translation((mix(3.2,-2.2,u),mix(5,-4,u),mix(5.4,-3.8,u**1.15)))@Rz(-.5)@M.Rotation(.20,4,'X')@M.Rotation(.10*math.sin(t*1.3),4,'Y');s.moon.location=(26,118,38);s.clouds(s.cl,t,3,z=(-14,-9),o0=(0,10,0));aim(cam,(0,-25,-.5),mix((.8,0,2.6),(0,0,.2),u),lens=34)
            elif sh=='d13':s.sea.location=(0,0,mix(-16,-5.2,ease(u)));s.pl.matrix_basis=sway@M.Rotation(.06,4,'X');s.moon.location=(-24,-150,52);s.sun.rotation_euler=(-V((-.2,-1,.5))).to_track_quat('-Z','Y').to_euler();aim(cam,mix((5.5,15,6.0),(4.2,13.5,4.0),ease(u)),mix((0,-4,-1.2),(0,-5,-.9),u),lens=33)
            else:
                s.elmo(t)
                for i,o in enumerate(s.ac):a,b,c,k,r=s.cr[i];o.location=((a*2-1)*13,-15+b*17+6.5*t,(c*2-1)*8-1);z=2.3*k*clamp((math.hypot(o.location.x,o.location.z)-2.2)/2);o.scale=(z,z,z*.75);o.rotation_euler=(0,0,r)
                aim(cam,mix((13,-16,7.5),(10.5,-15.5,5.5),ease(u)),(0,-.5,.4),lens=31);s.sun.rotation_euler=(-V((.5,.5,.8))).to_track_quat('-Z','Y').to_euler()
        elif sh=='d06':
            vis(*SKY,'plane','cl','elmo','sea');s.night((0,0,0));s.sea.location=(0,0,-60);s.clouds(s.cl,t,5,z=(-16,-11));T_=(-.3,.42,1.26,2.07);k=[(1-ease((t-x)/.35))*(1 if t<x-.25 else .45+.55*(math.sin(t*70+i)>0)) for i,x in enumerate(T_)];s.eng(k,t,[26*(1-.9*ease((t-x)/1.2)) for x in T_]);s.elmo(t);aim(cam,mix((0,-17.5,-1.6),(0,-16.2,-2.0),u),(0,-1,.2),lens=29)
        elif sh in('d02','d16'):
            if sh=='d02':
                vis('K','F','cock','frame','nose','zap','zapl','stars');s.mood('#2A4256',.7,(0,-1,.6),.5,'#9CC8F0',(0,-.95,1.05),5,'#FFE7C0',(0,.9,1.9),14,'#A7E4F0',tgt=(0,.1,1.4));s.zaps(t,int(mix(3,14,ease(t/1.2))));q=ease((t-.5)/.3);w=ease((t-1.7)/.3)
                s.pilots(t,dict(head=(.0,-.55*q*(1-w)+.05,0),lean=.03+.06*q),dict(head=(-.02,mix(.0,.45,q)-.35*w,0),lean=.03+.05*q,**(dict(R=((-.12,-.55,1.38),(.25,-1,.45),(0,0,-1),dict(curl=.9,index=.05))) if t>1.5 else {})));g=V((.35*math.sin(t*3),-1.2,1.5));K.face(up=.7*q,brow=.8*q,open=.12*q,blink=bl(.3,2.1),gaze=g);F.face(up=.9*q,brow=.9*q,open=.2*q,sad=.3,blink=bl(1.2),gaze=g);aim(cam,mix((.3,-3.5,1.56),(.30,-2.35,1.50),ease(u)),mix((0,0,1.45),(.36,0,1.45),ease(u)),lens=36)
            else:
                vis('K','F','cock');s.mood('#2A4256',.7,(0,-1,.6),.5,'#9CC8F0',(.5,-1.25,1.9),24,'#FFE7C0',(0,.9,1.9),14,'#A7E4F0',tgt=(.4,.1,1.4));q=ease((t-.95)/.3);s.pilots(t,dict(head=(mix(-.10,.06,q),mix(-.25,.0,q),0),lean=mix(-.02,.14,q)),dict(head=(0,.4*(1-q),0)));K.face(smile=mix(.9,-.35,q),brow=mix(.4,.1,q),frown=.9*q,up=mix(.1,-.1,q),blink=max(bl(.35),.30*q),open=.12*(1-q),gaze=mix((-.4,-1.2,1.45),(.5,-3,1.38),q));F.face(smile=.8*(1-q),frown=.5*q,gaze=(.3,-1.2,1.5));aim(cam,mix((.20,-1.42,1.56),(.36,-1.10,1.52),ease(u)),(.40,0,1.42),lens=27)
        elif sh in('d09','d27'):
            e=sh=='d27';vis('K','F','cock',*(['mic'] if not e else []));s.mood('#2A4256' if not e else '#9FC0CC',.65 if not e else .8,(0,-1,.6),.5,'#9CC8F0',(.8,-1.3,1.9),34 if not e else 30,'#FFE7C0',(-.2,.9,1.9),12,'#A7E4F0',tgt=(.4,.1,1.4))
            if not e:
                q=ease((t-.2)/.5);tk=(1.9<t)*.0;s.pilots(t,dict(head=(.04+.02*math.sin(t*3),.06*math.sin(t*1.6),0),R=(mix((-.15,-.34,1.05),(-.045,-.335,1.235),q),mix((.1,-.7,.6),(.30,.10,1),q),(.1,1,0),dict(curl=1.05,thumb=.9))),dict(head=(.02,.55,0)));h=K.hand[0].e.matrix_basis;hp=h@V((.01,.040,-.085));s.mic.matrix_basis=M.Translation(hp+V((.0,-.01,.03)))@M.Rotation(-.15,4,'X');K.face(smile=.12,brow=.15,up=.05,open=(.16+.12*math.sin(t*17))*(t>.75),blink=bl(.45,1.7,2.6),gaze=(.35,-2.5,1.45));F.face(sad=.5,brow=.6,gaze=K.Mh.translation);aim(cam,mix((.12,-1.55,1.54),(.36,-1.22,1.50),ease(u)),(.36,0,1.40),lens=27)
            else:
                wv=.2*math.sin(t*10);s.pilots(t,dict(head=(-.02,-.08,.05),L=((.26,-.22,1.46),(.05+wv,-.15,1),(-.1,-1,.1),dict(curl=.08,spread=.2,thumb=.1))),dict(head=(.0,.25,0)));K.face(smile=1,brow=.6,up=.4,blink=bl(.6),gaze=(.1,-2.5,1.5));F.face(smile=.9,brow=.4,gaze=(.1,-2.5,1.5));aim(cam,mix((.10,-1.72,1.56),(.12,-1.55,1.54),ease(u)),(.26,0,1.40),lens=25)
        elif sh in('d04','d10','d23'):
            vis('cabin','P1','P2','P3');dm=.55 if sh=='d10' else 1;s.mood('#B9C8CC',.50*dm,(0,-.4,1),0,'#FFFFFF',(.4,-2.2,2.0),48*dm,'#FFE9C8',(-.5,1.6,2.15),55*dm,'#CFEBF5',tgt=(0,.3,1.1))
            for i,(e,h) in enumerate(s.rows):
                jb=.05*abs(math.sin(t*7+i*1.9))*(sh=='d23');e.location.z=jb;h.rotation_euler=(.10*math.sin(t*1.3+i),0,(.55 if sh!='d10' else .15)*math.sin(t*(.9+.1*(i%3))+i*2.1))
            lap=lambda sd:((sd*.17,-.34,.80),(-sd*.3,-.9,-.1),(0,0,-1),fl)
            if sh=='d04':
                q=ease((t-.4)/.4);s.sitp(P1,.54,t,head=(.05,.55*q,0),L=lap(1),R=lap(-1),breath=br);s.sitp(P2,1.08,t,head=(.22*(1-q),.75*q,0),L=lap(1),R=lap(-1),breath=-br);s.sitp(P3,-.54,t,head=(.0,-.5*ease((t-.9)/.4),0),L=lap(1),R=lap(-1),breath=br);P1.face(brow=.5*q,smile=.15,up=.3*q,blink=bl(.3,1.6),gaze=(1.5,-.2,1.3));P2.face(brow=.5*q,smile=.1,blink=bl(.9),gaze=(1.5,-.1,1.28));P3.face(smile=.2,brow=.3,blink=bl(1.2,2.2),gaze=(-1.5,.2,1.3));aim(cam,mix((-.2,-2.7,1.75),(.15,-2.9,1.95),ease(u)),mix((.1,.3,1.0),(0,1.0,1.05),u),lens=27)
            elif sh=='d10':
                q=ease((t-1.75)/.3);up_=(-.15*(1-q));s.sitp(P1,.54,t,head=(up_,mix(-.05,.45,q),0),lean=.05*q,L=((.10,-.26,1.02+.02*q),(-.45,-.3,.9),(-.5,.8,0),dict(curl=.7)),R=((-.06,-.27,1.0+.02*q),(.45,-.3,.9),(.5,.8,0),dict(curl=.7)),breath=br);s.sitp(P2,1.08,t,head=(up_+.05,mix(.1,-.5,q),0),L=lap(1),R=lap(-1),breath=-br);s.sitp(P3,-.54,t,head=(up_,.25*q,0),L=lap(1),R=lap(-1),breath=br)
                P1.face(brow=.5+.5*q,up=.4+.6*q,sad=.8*q,open=.28*q,smile=-.2*q,blink=bl(.7,2.9),gaze=(.4,-1.5,2.2) if q<.5 else P2.Mh.translation);P2.face(brow=.4+.6*q,up=.3+.5*q,open=.12*q,sad=.6*q,blink=bl(1.2,3.1),gaze=(.8,-1.5,2.2) if q<.5 else P1.Mh.translation);P3.face(brow=.4+.6*q,up=.3+.7*q,sad=.7*q,open=.15*q,blink=bl(.5,2.4),gaze=(-.3,-1.5,2.2));aim(cam,mix((.3,-2.5,1.45),(.66,-1.65,1.28),ease(u)),mix((.2,0,1.15),(.72,0,1.14),ease(u)),lens=31)
            else:
                a=abs(math.sin(t*7));A_=lambda sd:((sd*.24,-.12,1.44+.06*a),(sd*.1,-.1,1),(0,-1,0),dict(curl=1.2,thumb=.9));hg=ease(t/.3);s.sitp(P1,.60,t,hp=.02*a,head=(0,.35,.05*hg),side=.05*hg,L=((.34,-.20,.98),(.8,-.2,.1),(0,0,-1),fl),R=A_(-1),breath=br);s.sitp(P2,1.02,t,head=(0,-.35,-.05*hg),side=-.05*hg,R=((-.30,-.24,.95),(-.8,-.2,.1),(0,0,-1),fl),L=lap(1),breath=-br);s.sitp(P3,-.54,t,hp=.04*a,head=(-.10,.1,0),L=A_(1),R=A_(-1),breath=br)
                for P in(P1,P2,P3):P.face(smile=1,brow=.35,up=0,open=.13 if P is not P2 else .05,blink=bl(.5),gaze=(.3,-3,1.5) if P is P3 else (P2 if P is P1 else P1).Mh.translation)
                aim(cam,mix((.05,-2.6,1.55),(.2,-2.9,1.7),ease(u)),(.15,.3,1.08),lens=30)
        elif sh in('d05','d12','d14'):
            vis(*SKY,'big','smk');s.night((0,0,0),(-3,-5,3.5),420,(4,2,3.5),300,kc='#BFD8F5');
            if sh=='d05':k=(1-ease((t-.45)/.6))*(1 if t<.25 else .5+.5*(math.sin(t*60)>-.1));an=22*min(t,.4)+(t>.4)*22*(.9*(1-math.exp(-(t-.4)/.9)))
            elif sh=='d12':k=max([0]+[max(0,1-(t-x)/.22)*(.6+.4*math.sin(t*90)) for x in(.14,.50,.95) if t>x]);an=1.6*t+.25*math.sin(t*5)
            else:k=.15*ease(t/.5)*(.5+.5*math.sin(t*40))+ease((t-.75)/.5);an=2*t+16*max(0,t-.3)**2
            s.bf.rotation_euler=(0,an,0);s.bgn.inputs['Emission Strength'].default_value=.02+2.6*k;s.bl.data.energy=160*k;[setattr(o,'scale',(max(.001,k),)*3) for o in s.bx]
            for i,o in enumerate(s.smk):
                r=random.Random(i);q=(t*.9+r.random())%1;o.location=(r.uniform(-.3,.3)*(1+q*2),3.4+6*q,r.uniform(-.3,.3)*(1+q*2));o.scale=((.12+.55*q)*math.sin(q*pi)*(1 if sh!='d14' else max(0,1-t))+.001,)*3
            aim(cam,*{'d05':(mix((-2.6,-4.6,.5),(-2.0,-3.9,.3),ease(u)),(0,.1,.15)),'d12':(mix((3.6,-4.3,-.4),(3.2,-3.7,-.2),u),(0,.5,.1)),'d14':(mix((-1.4,-4.2,-.2),(-2.9,-5.0,.3),ease(u)),(0,.4,.25))}[sh],lens=30);j=.012*k*math.sin(t*80);cam.location.z+=j
        elif sh=='d15':
            vis(*SKY,'plane','cl','sea');s.night((0,0,0));s.sea.location=(0,0,-60);s.clouds(s.cl,t,7,z=(-13,-9));T_=(-.6,.22,.92,1.55);k=[ease((t-x)/.25) for x in T_];s.eng(k,t);s.pl.matrix_basis=sway@M.Translation((0,0,mix(-.8,.9,ease(u))))@M.Rotation(-.10*ease(u),4,'X');aim(cam,mix((0,-16.5,-1.2),(1.5,-17.5,-1.8),u),(0,-1,.3),lens=29)
        elif sh=='d11':
            vis('sw','H',*['rl%d'%i for i in range(4) if (t*3+i*.13)%1<.72]);s.mood('#9FB4B8',.28,(0,0,1),0,'#FFFFFF',(.5,-.9,.75),8,'#FFF0DA',(-.8,-.5,.1),5,'#8FDCEC',(0,0,0));T_=(.35,.75,1.15,1.55)
            for i,e in enumerate(s.lv):e.rotation_euler=(mix(.55,-.55,ease((t-T_[i])/.10))+(.0),0,0)
            i=sum(t>x+.2 for x in T_);i=min(i,3);p0=-.165+.11*max(0,i-1);x=mix(p0 if i else -.20,-.165+.11*i,ease((t-(T_[i]-.2))/.14));q=ease((t-T_[i])/.10)-.0;z=mix(-.030,.030,q)*(1-ease((t-T_[i]-.12)/.08) if i<3 else 1)-.030*ease((t-T_[i]-.12)/.08)*(i<3);tip=V((x,-.058,z+.006));dr=V((-.12,1,.34)).normalized();s.hand(tip-dr*.160+V((.036,-.01,-.002)),dr,(.0,.3,-1),tip+V((.20,-.60,-.34)),curl=1.3,index=.12,thumb=.8);aim(cam,mix((-.30,-.62,.22),(-.06,-.58,.18),ease(u)),mix((.0,-.02,.03),(.09,-.02,.03),ease(u)),lens=36)
        elif sh in('d17','d22'):
            on=('plane','gear','rw',*SKY);vis(*on,*(['smk'] if sh=='d22' else []));s.night((0,0,0),ws=1.0,se=2.4);s.eng((1,.001,1,1),t,(26,2,26,26))
            if sh=='d17':s.rw.location=(0,-30+3.5*t,-9.5);s.pl.matrix_basis=sway@M.Rotation(.04,4,'X');s.moon.location=(-60,-170,66);aim(cam,mix((4.0,18.5,5.6),(2.6,17.5,5.0),ease(u)),(.9,-10,-2.4),lens=33)
            else:
                q=ease(t/.22);s.rw.location=(0,26+15*t,-1.32);s.pl.matrix_basis=M.Translation((0,0,.35*(1-q)))@M.Rotation(-.06*(1-ease((t-.2)/.4)),4,'X')
                for i,o in enumerate(s.smk):
                    r=random.Random(i);k=t-.14-.018*i;x=(.75,-.75,.38,-.38)[i%4];g=clamp(k/.7);o.location=(x+r.uniform(-.25,.25)*g,.8+7*g*r.uniform(.7,1.1),-1.15+.75*g*r.uniform(.3,1));o.scale=((.10+.50*g)*(k>0)*(1-g)**.5+.001,)*3
                aim(cam,mix((11.5,-11.5,1.9),(10.5,-13,1.6),u),(0,-.6,.5),lens=33)
        elif sh in('d17b','d19','d21','d26'):
            vis('cock','frame','milk','strip','rw','stars',*(['K','F'] if sh=='d17b' else ['H'] if sh=='d26' else []));dy=sh=='d26';s.mood('#223C50',.55,(0,-1,.6),.4,'#9CC8F0',(.2,.6,1.9),9,'#FFE7C0',(-.9,.2,1.8),5,'#A7E4F0',tgt=(.2,-1.1,1.3))
            if sh=='d17b':
                [setattr(o,'hide_render',True) for o in G['strip']];s.rw.matrix_basis=M.Translation((-1,-26+3*t,-3.5))@M.Scale(.55,4);s.pilots(t,dict(head=(.05,.28*math.sin(t*3.2),0),lean=.10),dict(head=(.05,-.28*math.sin(t*2.7+1),0),lean=.12));K.face();F.face();aim(cam,mix((.0,1.02,1.66),(.02,.86,1.60),ease(u)),(0,-1.15,1.33),lens=25)
            elif sh=='d19':
                c=mix((.30,-.28,1.50),(.84,-.46,1.45),ease(u*1.35));tg=mix((.36,-1.14,1.42),(.965,-1.14,1.43),ease(u*1.35));s.rw.matrix_basis=M.Translation((6.1,-26+1.0*t,-3.0))@Rz(.0)@M.Scale(.55,4);s.sl.data.energy=2.2*ease((t-.8)/.8);aim(cam,c,tg,lens=40)
            elif sh=='d21':s.rw.matrix_basis=M.Translation((.965+2.05,-22+9*t,-2.6))@M.Scale(.55,4);aim(cam,mix((.885,-.72,1.455),(.915,-.84,1.452),u),(.972,-1.14,1.432),lens=38)
            else:
                s.rw.matrix_basis=M.Translation((6.1,-22,-3.0))@M.Scale(.55,4);q=ease((t-.15)/.5);tip=V((.970,-1.115+.12*(1-q),1.31+.05*ease((t-.65)/.8)-.05*(1-q)));dr=V((.34,-.75,.56)).normalized();s.hand(tip-dr*.160+V((-.036,0,0)),dr,(.2,-.45,-1),tip+V((-.30,.30,-.50)),curl=1.3,index=.06,thumb=.8);aim(cam,mix((.72,-.42,1.50),(.80,-.52,1.47),ease(u)),(.955,-1.14,1.42),lens=40)
        elif sh=='d18':
            vis('frame','milk','grit','stars','rw');s.rw.matrix_basis=M.Translation((.5,-24+1.2*t,-3.1))@M.Scale(.55,4);N_=len(G['milk']);w=ease((t-.15)/2.1);s.mk.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=mix(.10,1,w)
            for i,o in enumerate(G['milk'][3:]):
                if i<150:o.hide_render=i/150>t/2.4
                else:o.hide_render=w<.35
            s.mood('#223C50',.5,(0,-1,.6),.4,'#9CC8F0',(-.1,-.55,1.9),4.2,'#FFF0DC',(1.1,-.7,1.2),2.2,'#A7E4F0',tgt=(.3,-1.14,1.4))
            for i,o in enumerate(s.grit):r=random.Random(i);q=(t*r.uniform(.9,1.5)+r.random())%1;o.location=(mix(r.uniform(-.1,.1),r.uniform(-.25,.85),1),-1.125+.0,mix(1.74,1.12,q) if 0 else 1.12+.62*q);o.scale=(1,1,r.uniform(1,3.5))
            aim(cam,mix((.50,.02,1.47),(.50,-.42,1.45),ease(u)),(.53,-1.14,1.43),lens=40)
        elif sh=='d20':
            vis('K','F','cock','strip');[setattr(o,'hide_render',True) for o in s.strip];s.mood('#223C50',.6,(0,-1,.6),.4,'#9CC8F0',(.2,-1.2,2.0),14,'#FFE7C0',(0,.9,1.9),12,'#A7E4F0',tgt=(.5,.1,1.4));s.sl.data.energy=mix(0,16,ease((t-.35)/.5));q=ease((t-.1)/.55);s.pilots(t,dict(side=.30*q,lean=.08+.06*q,head=(.0,.10*q,-.10*q)),dict(head=(.04,.45,0)));K.face(frown=.7,brow=.1,smile=-.1,blink=.18+.8*bl(.2),up=0,gaze=mix((.5,-2,1.4),(1.02,-1.2,1.42),q));F.face(brow=.5,sad=.4,gaze=K.Mh.translation);aim(cam,mix((.28,-1.40,1.54),(.55,-1.12,1.49),ease(u)),mix((.42,0,1.40),(.56,-.05,1.40),ease(u)),lens=28)
        elif sh=='d24':
            vis(*SKY,'volc','ash',*(['bolt'] if t%.62<.10 and t>.25 else []));s.night((0,0,6),ws=.7,se=1.6);s.moon.location=(60,150,70);n=len(s.ac)
            for i,o in enumerate(s.ac):
                a,b,c,k,r=s.cr[i];q=(i/n+t*.14)%1;w=.5+3.4*q**1.2;o.location=((a*2-1)*w*.9+2.5*q*q,(b*2-1)*w*.6,6.2+13*q);z=(.55+1.9*q)*k*min(1,q*12)*min(1,(1-q)*8);o.scale=(z,z,z*.95);o.rotation_euler=(r,r*2+t*.3,r)
            r=random.Random(int(t/.62));p=V((r.uniform(-1,2),-2.5,16));P_=[p]
            for j in range(6):p=p+V((r.uniform(-.8,.8),0,-1.15));P_.append(p)
            settube(s.bolt,P_,[1,1,.9,.8,.7,.5,.2]);aim(cam,mix((2,-25,3.2),(1,-22.5,3.0),ease(u)),mix((.3,0,8),(.6,0,9.2),u),lens=30)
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
