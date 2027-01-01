"""Ролик 04 «Как фломастер помог улететь с Луны».  python film.py still|render OUT [план…]"""
import sys,os,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
FPS=24;TOTAL=63.25
B=[('b01',0),('b02',1.94),('b03',4.84),('b04',7.28),('b05',10.94),('b06',12.22),('b07',13.72),('b08',16.42),('b09',18.22),('b10',20.16),('b11',22.50),('b12',25.14),('b13',27.42),('b14',29.06),('b15',30.60),('b16',33.14),('b17',34.06),
('b18',36.92),('b19',38.30),('b20',40.84),('b21',43.14),('b22',46.04),('b23',47.78),('b24',49.60),('b25',50.64),('b26',52.02),('b27',53.32),('b28',57.60),('b29',60.06),('b30',61.72)]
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
def earthmat():
    m=bpy.data.materials.new('earth');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n['Principled BSDF'];p.inputs['Roughness'].default_value=.5;t=n.new('ShaderNodeTexCoord')
    def noise(sc,dt,stops,off=0):
        x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=sc;x.inputs['Detail'].default_value=dt;mp=n.new('ShaderNodeMapping');mp.inputs['Location'].default_value=(off,off,0);l.new(t.outputs['Object'],mp.inputs['Vector']);l.new(mp.outputs['Vector'],x.inputs['Vector']);r=n.new('ShaderNodeValToRGB');l.new(x.outputs['Fac'],r.inputs['Fac']);e=r.color_ramp.elements
        e[0].position,e[0].color=stops[0][0],lin(stops[0][1]);e[1].position,e[1].color=stops[1][0],lin(stops[1][1]);return r.outputs['Color']
    a=noise(1.6,6,((.50,'#1F6FB0'),(.54,'#4E8C4A')));b=noise(2.4,8,((.52,'#000000'),(.60,'#FFFFFF')),4);x=n.new('ShaderNodeMix');x.data_type='RGBA';l.new(b,x.inputs[0]);l.new(a,x.inputs[6]);x.inputs[7].default_value=lin('#F4F8FA');l.new(x.outputs[2],p.inputs['Base Color']);l.new(x.outputs[2],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=.35;return m
class World:
    def __init__(s):
        s.W=bpy.context.scene.world.node_tree.nodes['Background'];s.sun=light('SUN',(0,0,5),(0,0,0),3,'#FFFFFF',.01);s.key=light('AREA',(0,-3,3),(0,0,1),100,'#FFFFFF',1.2);s.rim=light('AREA',(0,3,3),(0,0,1),100,'#A7DCEA',1.2);s.key.visible_glossy=s.rim.visible_glossy=False
        R=random.Random(11);wh=mat('#E8EAE6',.8,bump=('noise',16,.35));gr=mat('#9AA3A6',.45,.5);dk=mat('#20282C',.5);tl=mat('#2F7C86',.6)
        def suit(tag,skin='light',eva=False,**k):
            P=Person(skin='#C4CACB' if eva else skin,cloth='#E8EAE6',pants='#DDE0DC',knit=False,width=1.22,**k);P.nr=torus(.105,.022,mat('#B9C2C6',.3,.8),par=P.tor,loc=(0,0,.50))
            box((.20,.05,.13),mat('#C7CCC8',.6),par=P.tor,loc=(0,-.135,.24),bev=.015)
            for x,c in((-.05,'#3A6EA5'),(.05,'#2F7C86')):torus(.020,.007,mat(c,.4),par=P.tor,loc=(x,-.165,.24),rot=(pi/2,0,0))
            tube([(-.05,-.16,.24),(-.13,-.20,.16),(-.19,-.10,.10),(-.17,.05,.14)],.014,mat('#B9C2C6',.6),par=P.tor);tube([(.05,-.16,.24),(.13,-.20,.16),(.19,-.10,.10),(.17,.05,.14)],.014,mat('#3A6EA5',.6),par=P.tor)
            s_=mat(tag,.7);P.tag=box((.07,.012,.035),s_,par=P.tor,loc=(.10,-.135,.37),rot=(-.1,0,.12),bev=.004)
            return P
        s.A=grp('A',lambda:suit('#2F7C86',hair='#8A6A42',eye='#3E7BA8',cap='#4A372C',nose=1.05,jaw=.42,brow=1.1,face=(1,1,1.02)))
        s.N=grp('N',lambda:suit('#3A6EA5',hair='#C79A5A',eye='#3F7F9B',nose=.9,jaw=.22,brow=.9,face=(1.04,1,.96),style='side'))
        def pack(P):b=mat('#D9DCD8',.75,bump=('noise',12,.3));box((.40,.20,.56),b,par=P.tor,loc=(0,.24,.24),bev=.04);box((.34,.16,.14),b,par=P.tor,loc=(0,.24,.58),bev=.03)
        grp('pA',lambda:pack(s.A));grp('pN',lambda:pack(s.N))
        def eva(tag):
            P=suit(tag,eva=True,hair='#333333');pack(P);ball((.205,.215,.215),mat('#EDEFEC',.35),40,par=P.head,loc=(0,.01,.0));ball((.168,.14,.145),mat('#D9A441',.08,1),40,par=P.head,loc=(0,-.090,.005));return P
        s.E1=grp('E1',lambda:eva('#2F7C86'));s.E2=grp('E2',lambda:eva('#3A6EA5'))
        def eng(i):
            P=Person(skin=('light','warm','pale')[i],hair=('#2B1B14','#1E1512','#9A958C')[i],eye='#4A5A4C',cloth=('#E9E6DA','#D6E2E4','#E9E6DA')[i],style=('side','short','side')[i],glasses=i!=1,knit=False,pants='#2E3840',nose=(1,1.2,1.25)[i],jaw=(.4,.25,.05)[i],width=(.98,1.1,1.05)[i],h=(1.03,1,.97)[i])
            box((.045,.012,.26),mat(('#2F6F78','#22353A','#5A2F3A')[i],.6),par=P.tor,loc=(0,-.124,.30),rot=(-.06,0,0),bev=.004);tube([(-.125,-.06,.0),(0,-.0,.0)],.001,dk,par=P.head) if 0 else None
            torus(.155,.010,dk,par=P.head,loc=(0,.01,.03),rot=(0,pi/2,pi/2),scale=(1.15,1,1));capsule((.145,-.02,-.03),(.07,-.165,-.095),.006,dk,par=P.head);ball((.014,.014,.014),dk,12,par=P.head,loc=(.066,-.17,-.098));return P
        s.C=[grp('C%d'%i,lambda:eng(i)) for i in range(3)]
        PEO.update(A=s.A,N=s.N,E1=s.E1,E2=s.E2,C0=s.C[0],C1=s.C[1],C2=s.C[2])
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face);P.on=True;P.pose()
        # космос
        def stars():
            bm=bmesh.new()
            for _ in range(330):
                a=R.uniform(0,2*pi);z=R.uniform(-.25,1);r=math.sqrt(1-z*z);bmesh.ops.create_icosphere(bm,subdivisions=1,radius=R.uniform(.06,.17),matrix=M.Translation((90*r*math.cos(a),90*r*math.sin(a),90*z)))
            return frombm(bm,mat('#FFFFFF',.5,emit=2.2))
        grp('stars',stars);s.earth=grp('earth',lambda:ball(1,earthmat(),64));s.moonb=grp('moonb',lambda:ball(1,mat('#A9A9A4',.95,bump=('noise',4,1.),var=.2),64))
        # поверхность Луны
        cr=[(R.uniform(-16,16),R.uniform(-16,16),R.uniform(.5,1.9)) for _ in range(46)];cr=[c for c in cr if math.hypot(c[0],c[1]+1.5)>c[2]+3.4]+[(R.uniform(-4,4),R.uniform(-6,3),R.uniform(.12,.34)) for _ in range(34)]
        def gz(x,y):
            z=.05*math.sin(x*.9+y*.5)+.04*math.sin(y*1.3-x*.4)+1.1*ease((math.hypot(x,y)-16)/22)*(.5+.5*math.sin(x*.13+1)*math.cos(y*.17))
            for a,b,r in cr:
                d=math.hypot(x-a,y-b)/r
                if d<1.5:z+=r*(.10*math.exp(-((d-1)/.18)**2)-.20*max(0,1-d*d))
            return z
        s.gz=gz
        def ground():
            bm=bmesh.new();n=230;f=lambda i:(lambda q:math.copysign(7*abs(q)+34*abs(q)**4,q))(2*i/n-1);V_=[[bm.verts.new((f(i),f(j),gz(f(i),f(j))+R.uniform(-.005,.005))) for i in range(n+1)] for j in range(n+1)]
            for a,b in zip(V_,V_[1:]):
                for i in range(n):bm.faces.new((a[i],a[i+1],b[i+1],b[i]))
            frombm(bm,mat('#9C9B96',.97,bump=('noise',14,.45),var=.10))
            for _ in range(70):a=R.uniform(0,6.3);d=R.uniform(3.2,13);x,y=d*math.cos(a),d*math.sin(a);q=R.uniform(.04,.20);ball((q,q*R.uniform(.7,1.2),q*.7),mat('#85847F',.95,bump=('noise',8,.8)),12,loc=(x,y,gz(x,y)),rot=(0,0,R.random()*6))
        grp('ground',ground)
        # лунный модуль; трап — к −Y
        gold=mat('#D9A53A',.32,.9,bump=('noise',5,1.));sil=mat('#C3C8C8',.5,.35,bump=('noise',4,.3));win=mat('#F6D998',.4,emit=2.2)
        def desc():
            e=empty();cyl(1.75,1.15,gold,seg=8,par=e,loc=(0,0,1.75),rot=(0,0,pi/8),bev=.05);cyl(1.80,.10,dk,seg=8,par=e,loc=(0,0,2.34),rot=(0,0,pi/8),bev=.02);cyl(.62,.85,gr,.30,par=e,loc=(0,0,.85),bev=.01)
            for a in range(4):
                c,q=math.cos(a*pi/2-pi/2),math.sin(a*pi/2-pi/2);p=lambda r,z,o=0:(c*r-q*o,q*r+c*o,z);capsule(p(1.6,2.1),p(2.75,.14),.075,gold,par=e);capsule(p(1.6,1.25,.5),p(2.45,.65),.04,gr,par=e);capsule(p(1.6,1.25,-.5),p(2.45,.65),.04,gr,par=e);cyl(.42,.09,gold,.30,par=e,loc=p(2.78,.09));torus(.42,.02,gr,par=e,loc=p(2.78,.05))
            for i in range(8):z=.45+.235*i;y=-2.72+(z-.14)*.585;capsule((-.24,y-.10,z),(.24,y-.10,z),.020,gr,par=e)
            for x in(-.24,.24):capsule((x,-2.66,.35),(x,-1.63,2.2),.022,gr,par=e)
            box((1.0,.75,.06),gr,par=e,loc=(0,-2.0,2.36));return e
        s.dsc=grp('lm',desc)
        def asc():
            e=empty();cyl(1.05,1.9,sil,seg=14,par=e,loc=(0,0,3.55),rot=(pi/2,0,0),bev=.06);box((1.5,1.2,1.25),sil,par=e,loc=(0,1.25,3.45),bev=.12);box((2.7,1.05,.95),sil,par=e,loc=(0,.30,3.15),bev=.16);ball((.62,.62,.62),sil,28,par=e,loc=(-1.25,.25,3.05));ball((.5,.5,.5),sil,28,par=e,loc=(1.3,.25,3.1))
            box((.86,.10,.90),dk,par=e,loc=(0,-.96,2.98),bev=.05);box((.74,.10,.78),sil,par=e,loc=(0,-.99,2.98),bev=.05)
            for sd in(-1,1):
                for k_,m in((1.25,dk),(1.,win)):
                    bm=bmesh.new();bm.faces.new([bm.verts.new((sd*x*k_,0,z*k_)) for x,z in((-.20,.17),(.26,.20),(.10,-.26))]);frombm(bm,m,smooth=False,par=e,loc=(sd*.50,-.97-.02*(k_==1),3.90)).modifiers.new('s','SOLIDIFY').thickness=.02
                for y in(-.55,1.35):
                    q=empty(e,(sd*1.62,y,3.55));box((.22,.22,.24),gr,par=q,bev=.03);[cyl(.035,.16,dk,.085,par=q,loc=l,rot=r) for l,r in(((0,0,.20),(0,0,0)),((0,0,-.20),(pi,0,0)),((sd*.19,0,0),(0,sd*pi/2,0)))];capsule((0,0,0),(-sd*.6,.1,-.2),.035,gr,par=q)
            dsh=empty(e,(1.15,.2,4.75),(-.6,.5,0));loft([(0,.05,.05),(.05,.28,.28),(.16,.46,.46)],mat('#DFE3E1',.4),par=dsh,cap=False).modifiers.new('s','SOLIDIFY').thickness=.015;capsule((1.1,.25,4.0),(1.15,.2,4.75),.035,gr,par=e);capsule((-.7,.3,4.4),(-.75,.3,5.3),.015,gr,par=e)
            cyl(.36,.30,dk,.24,par=e,loc=(0,0,2.52));return e
        s.asc=grp('lm',asc)
        s.jet=grp('jet',lambda:(lambda e:(cyl(.34,1.5,mat('#DDF1FF',.5,emit=3.5,alpha=.55),.20,par=e,loc=(0,0,1.60)),ball((.34,.34,.55),mat('#FFFFFF',.5,emit=7),24,par=e,loc=(0,0,2.1)),e)[-1])(empty()));s.jd=grp('jet',lambda:[ball(1,mat('#B5B3AC',1),14) for _ in range(34)]);s.jr=[(R.uniform(0,6.3),R.uniform(.5,1.3),R.uniform(.6,1.4),R.random()) for _ in range(34)]
        s.foot=grp('foot',lambda:(lambda e:([box((.23-.05*abs(i-4.5)/4.5,.035,.030),mat('#6E6D69',.97),par=e,loc=(0,-.235+.052*i,.0),bev=.008) for i in range(10)],e)[-1])(empty()))
        # кабина: камера со стороны −Y
        pn=mat('#59666A',.55,var=.06);pn2=mat('#6F7D80',.55);kn=mat('#15191B',.4);lb=mat('#DDE5E2',.6);led=mat('#7FE0C0',.4,emit=2.5);
        def knob(par,l,rot,r=.016):e=empty(par,l,rot);cyl(r*1.45,.006,gr,par=e,loc=(0,0,.003));cyl(r,.034,kn,r*.92,par=e,loc=(0,0,.020));return e
        def cabin():
            bk=mat('#7C8B8E',.7,bump=('noise',5,.2),var=.08);box((2.3,.06,2.6),bk,loc=(0,.92,1.2),bev=0)
            for x in(-1.08,1.08):box((.06,3,2.6),bk,loc=(x,-.3,1.2),bev=0)
            box((2.3,3,.06),bk,loc=(0,-.3,2.28),bev=0);box((2.3,3,.06),mat('#5B6466',.9,bump=('noise',18,.4),var=.15),loc=(0,-.3,-.03),bev=0)
            for x,z,w,h in((-.72,1.75,.55,.55),(-.72,1.1,.55,.55),(.74,1.72,.5,.6),(.74,1.0,.5,.55),(0,2.0,.7,.3)):box((w,.16,h),pn2,loc=(x,.82,z),bev=.03);[box((w*.7,.02,.015),lb,loc=(x,.735,z+h*(.3-.2*i)),bev=0) for i in range(2)];[ball((.014,.01,.014),led if i%2 else lb,10,loc=(x-w*.3+w*.2*i,.735,z-h*.3)) for i in range(4)]
            torus(.42,.05,gr,loc=(0,.86,1.25),rot=(pi/2,0,0));cyl(.40,.05,mat('#98A5A7',.5),loc=(0,.87,1.25),rot=(pi/2,0,0))
            for p in(((-1.0,.8,2.1),(-.4,.75,2.18),(.5,.78,2.15),(1.0,.8,2.0)),((.98,.7,.3),(.9,.72,1.3),(.99,.6,2.1)),((-.98,.72,.2),(-.9,.74,.7),(-.5,.76,.55),(-.4,.8,.1))):tube(p,.022,mat('#C9CFC9',.6))
            # боковая панель Олдрина (x=−1.05) и окно (x=+1.05)
            for i,z in enumerate((1.05,1.45)):box((.05,.95,.36),pn,loc=(-1.03,-.35,z),bev=.02)
            for r_ in range(4):
                for c in range(9):
                    if (r_,c)==(2,4):continue
                    knob(None,(-1.00,-.74+.097*c,.95+.10*r_+(.20 if r_>1 else 0)),(0,pi/2,0),.013)
            cyl(.018,.012,mat('#0A0C0D',.9),loc=(-1.0,-.74+.097*4,1.35),rot=(0,pi/2,0));box((.05,.62,.62),gr,loc=(1.045,-.35,1.58),bev=.06);box((.055,.50,.50),mat('#05070A',.3),loc=(1.04,-.35,1.58),bev=.05)
        grp('cab',cabin);s.ew=grp('cab',lambda:ball((.012,.10,.10),earthmat(),32,loc=(1.012,-.42,1.64)))
        s.dust=grp('dust',lambda:[ball((lambda q:(q,q*.8,q*.4))(R.uniform(.0015,.006)),mat('#8E8C85',.97),8,loc=(R.gauss(0,.22),-.55+R.gauss(0,.15),.001)) for _ in range(420)])
        def stub():e=empty();cyl(.016,.034,kn,.0147,par=e,rot=(pi/2,0,0));cyl(.0065,.018,gr,par=e,loc=(.0,.024,0),rot=(pi/2,0,0));return e
        s.stub=grp('stub',stub)
        # макро-панель, лицом к −Y
        def macro():
            box((1.3,.05,1.6),pn,loc=(0,.025,0),bev=.01);rx=(pi/2,0,0)
            for r_ in range(7):
                box((1.0,.004,.003),lb,loc=(0,-.001,-.36+.13*r_),bev=0)
                for c in range(9):
                    x,z=-.44+.11*c,-.42+.13*r_
                    if (r_,c)==(3,4):continue
                    knob(None,(x,0,z),rx,.021);box((.045,.003,.008),lb,loc=(x,-.001,z+.041),bev=0)
            torus(.0265,.005,gr,loc=(0,-.003,-.03),rot=rx);cyl(.0215,.012,mat('#050607',1),loc=(0,.0045-.006,-.03),rot=rx);box((.07,.003,.010),lb,loc=(0,-.001,.014),bev=0);s.lamp0=ball((.011,.008,.011),mat('#3A4A46',.3),16,loc=(.055,-.004,-.03))
        grp('mac',macro);grp('lampon',lambda:(ball((.013,.010,.013),mat('#8CF5B8',.3,emit=9),16,loc=(.055,-.005,-.03)),light('POINT',(.055,-.06,-.03),(0,0,0),.35,'#8CF5B8',.02)))
        def arm(sk):h=Hand(sk,-1);return h,tube([(0,0,0)]*3,.062,wh),torus(.050,.016,mat('#3A6EA5',.5))
        s.H=grp('H',lambda:arm('#E9A987'))
        def pen(k=1.):
            e=empty();o=mat(OR,.35);cyl(.0105,.092,o,par=e,loc=(0,.0,0),rot=(pi/2,0,0),bev=.002);cyl(.0108,.030,mat('#F1EEE4',.4),par=e,loc=(0,.045,0),rot=(pi/2,0,0));cyl(.0062,.022,mat('#F1EEE4',.5),.0078,par=e,loc=(0,-.056,0),rot=(pi/2,0,0));cyl(.0034,.012,mat('#22282B',.8),.0024,par=e,loc=(0,-.071,0),rot=(-pi/2,0,0));box((.004,.045,.006),o,par=e,loc=(0,.035,.0125),bev=.001);return e   # кончик к −Y
        s.pen=grp('pen',pen)
        s.drv=grp('drv',lambda:(lambda e:(capsule((0,.02,0),(0,.13,0),.016,mat('#2F7C86',.4),par=e),cyl(.005,.14,mat('#D3DADC',.15,1),par=e,loc=(0,-.06,0),rot=(pi/2,0,0)),e)[-1])(empty()))
        sp=mat('#DFF4FF',.5,emit=12);s.spk=grp('spk',lambda:[tube([(0,0,0)]*4,.0022,sp,nurbs=False) for _ in range(7)])
        # центр управления
        def mcc():
            w=mat('#2C4B52',.85);box((9,.1,4),w,loc=(0,4.2,2),bev=0);box((9,9,.05),mat('#26363A',.95),loc=(0,0,-.03),bev=0);[box((.1,9,4),w,loc=(x,0,2),bev=0) for x in(-4.2,4.2)]
            box((3.6,.08,1.9),dk,loc=(0,4.1,2.55),bev=.03);box((3.45,.02,1.76),mat('#12343C',.4,emit=.8),loc=(0,4.05,2.55),bev=0);ball((.55,.02,.55),mat('#AEB6B4',.5,emit=.7),32,loc=(.75,4.03,2.5));ball((.32,.02,.32),mat('#3F8CC0',.5,emit=1.),32,loc=(-1.05,4.03,2.75));tube([(-1.05,4.02,3.05),(-.4,4.02,3.25),(.4,4.02,3.15),(.95,4.02,3.05),(1.3,4.02,2.5),(.8,4.02,1.95),(.1,4.02,2.1),(-.6,4.02,2.5),(-1.05,4.02,2.45)],.012,mat('#9FF0DC',.5,emit=3))
            for r_,y in enumerate((1.0,2.5)):
                for x in(-2.1,-.7,.7,2.1):
                    e=empty(None,(x,y,0));box((1.3,.7,.85),mat('#7F9A98',.6),par=e,loc=(0,0,.42),bev=.03);box((1.3,.35,.55),mat('#6B8684',.6),par=e,loc=(0,.12,1.05),rot=(-.15,0,0),bev=.05)
                    for k in(-.3,.3):box((.44,.03,.34),dk,par=e,loc=(k,-.085,1.08),rot=(-.15,0,0),bev=.03);box((.37,.03,.27),mat('#6FD6C2',.4,emit=1.6),par=e,loc=(k,-.092,1.08),rot=(-.15,0,0),bev=.02)
            box((1.9,.8,.06),mat('#8A6A4A',.6,bump=('noise',16,.3)),loc=(0,-1.25,.86),bev=.02);[capsule((x,y,0),(x,y,.84),.03,gr) for x in(-.85,.85) for y in(-1.55,-.95)]
            for i in range(9):box((.24,.32,.004),mat(('#F2EFE4','#E3EDEF','#F2EFE4')[i%3],.9),loc=(-.75+.19*i,-1.25+.12*math.sin(i*2),.894+.003*i),rot=(0,0,.5*math.sin(i*3.3)),bev=0)
        grp('mcc',mcc);s.plan=grp('mcc',lambda:(lambda e:(box((.42,.005,.32),mat('#F2EFE4',.9),par=e,bev=0),[torus(.018,.003,dk,par=e,loc=(-.14+.07*i,-.004,.06-.08*j),rot=(pi/2,0,0),seg=16) for i in range(5) for j in range(3)],e)[-1])(empty()))
        # аукцион
        def auc():
            box((8,.1,5),mat('#1F4048',.85),loc=(0,2.4,2),bev=0);box((8,8,.05),mat('#4A342A',.5,bump=('noise',9,.3)),loc=(0,0,-.03),bev=0)
            for i in range(17):cyl(.19,4.6,mat('#2F6570',.85),loc=(-2.9+.36*i,2.2+.06*(i%2),2.2),seg=20)
            box((.62,.62,1.0),mat('#6B4A36',.5,bump=('noise',14,.3)),loc=(0,0,.5),bev=.02);box((.70,.70,.05),mat('#D9B25A',.3,.8),loc=(0,0,1.02),bev=.01);box((.52,.42,.07),mat('#274E8A' if 0 else '#1D5660',.95,bump=('noise',40,.4)),loc=(0,0,1.075),bev=.03)
            gl=mat('#DDF0F2',.03,alpha=.025)
            for x,y,a,b in((-.29,0,.004,.58),(.29,0,.004,.58),(0,.29,.58,.004)):box((a,b,.46),gl,loc=(x,y,1.28),bev=0)
        grp('auc',auc)
        s.gav=grp('gav',lambda:(lambda e:(cyl(.045,.15,mat('#7A4A2C',.35),par=e,loc=(0,0,0),rot=(0,pi/2,0),bev=.01),[torus(.046,.005,mat('#D9B25A',.3,.8),par=e,loc=(x,0,0),rot=(0,pi/2,0)) for x in(-.045,.045)],capsule((0,0,0),(0,.30,0),.013,mat('#7A4A2C',.35),.016,par=e),e)[-1])(empty()));grp('blk',lambda:(cyl(.11,.05,mat('#7A4A2C',.35),loc=(0,-.5,1.05)),box((1.1,.55,1.02),mat('#5A3B2A',.5,bump=('noise',14,.3)),loc=(0,-.35,.51),bev=.03)))
        s.coin=grp('coin',lambda:[cyl(.055,.012,mat('#F5C64E',.35,.5),bev=.003) for _ in range(26)])
    def mood(s,w,ws,sun,se,sc='#FFFFFF',key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.hide_render=se<=0;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def hand(s,pos,d,palm,frm,k=1.,**p):
        """отдельная рука: pos — запястье, d — куда пальцы, frm — откуда рукав"""
        h,a,c=s.H;h.pose(**p);h.place(pos,d,palm);pos=V(pos);f=V(frm);settube(a,[pos-V(d).normalized()*.02,pos.lerp(f,.5),f],[.86,1.05,1.2]);c.matrix_basis=M.Translation(pos-V(d).normalized()*.012)@V(d).to_track_quat('Z','Y').to_matrix().to_4x4();return h.e.matrix_basis
    def moon(s,t=0,e=(7,46,17),r=5.,sun=(-.75,-.55,.55),se=4.2):
        s.mood('#05080D',.35,sun,se,'#FFF6E6');s.earth.location=e;s.earth.scale=(r,)*3;s.earth.rotation_euler=(.4,0,t*.03)
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);MO=('stars','earth','ground','lm');A,N=s.A,s.N;br=math.sin(t*2)
        s.asc.matrix_basis=M.Identity(4);s.dsc.matrix_basis=M.Identity(4);s.earth.rotation_euler=(.4,0,0)
        cab=lambda k=58,**q:(s.mood('#9FB4B8',.28,(0,0,1),0,'#FFFFFF',(.35,-1.75,2.1),k,'#FFF0DA',(-.85,-.9,1.9),14,'#A7E4F0',(0,0,1.2)),s.ew.__setattr__('rotation_euler',(.3,0,0)))
        fl=dict(curl=.3)
        if sh=='b01':
            vis(*MO);s.moon(t,(-9,46,15));aim(cam,mix((3.6,-12.5,1.6),(1.7,-8.2,2.9),ease(u)),mix((-.1,0,2.9),(-.1,0,3.55),ease(u)),lens=34)
        elif sh in('b02','b07','b24','b30'):
            vis('cab','A','N',*(['pA','pN'] if sh=='b07' else []),*(['pen'] if sh in('b24','b30') else []));cab()
            if sh=='b02':
                p=max(0,math.sin((t-.25)*9))*(t<1.3);q=ease((t-1.45)/.35);PP(A,(-.42,-.05,0),-.25,head=(.05,mix(-.35,.65,q),.03),lean=.04,R=((-.34,-.34-.03*p,1.28),(-.75,-.6,.15),(.3,-.4,-1),dict(curl=1.2,index=.05,thumb=.8)),L=((.16,-.26,1.0),(-.3,-.8,.1),(0,0,-1),fl),breath=br);A.face(frown=.6*(1-q),brow=.8*q,sad=.8*q,up=.4*q,smile=-.4,blink=bl(1.5),gaze=(-.95,-.6,1.35) if q<.5 else N.Mh.translation)
                PP(N,(.42,-.05,0),.15,head=(.05,mix(.55,.50,q),0),breath=br,L=((.20,-.20,.98),(-.4,-.8,.0),(0,0,-1),fl));N.face(brow=.6,sad=.7,smile=-.4,up=.3,open=.14*q,blink=bl(.8,2.2),gaze=A.Mh.translation);aim(cam,mix((.10,-3.0,1.50),(.0,-2.45,1.50),ease(u)),(0,0,1.32),lens=35)
            elif sh=='b07':
                k=math.sin(t*3.4);b=.05*max(0,k);PP(A,(-.30+b,.0,0),.9+.15*k,side=.04*k,head=(.05,-.3+.3*k,0),breath=br,R=((-.30,-.18,1.15),(-.3,-.8,.3),(0,0,-1),fl),L=((.28,-.14,1.30),(.3,-.5,.9),(0,-1,0),fl));PP(N,(.34-b,-.02,0),-.75+.12*k,side=-.04*k,head=(.05,.35-.3*k,0),breath=-br,L=((.30,-.18,1.18),(.3,-.8,.3),(0,0,-1),fl));A.face(brow=.5,smile=.1,up=.3,blink=bl(1.1),gaze=N.Mh.translation if k>0 else None);N.face(brow=.5,frown=.3,smile=-.1,blink=bl(.6,1.9),gaze=A.Mh.translation if k<0 else None);aim(cam,mix((.1,-2.9,1.55),(-.05,-2.6,1.5),u),(0,0,1.28),lens=32)
            else:
                q=ease(t/.3);e=sh=='b30';hop=.05*abs(math.sin(t*6))*(not e);wv=.18*math.sin(t*10);up=((-.20,-.20,1.46),(-.1,-.25,1),(.1,-1,.1),dict(curl=.9,index=.45,thumb=.8))
                PP(A,(-.27,-.1,hop),.16,head=(-.05,.0 if e else .35,.05),R=up,L=((.30,-.10,1.0),(.2,-.5,-.8),(-1,0,0),fl),breath=br);h=A.hand[0].e.matrix_basis;s.pen.matrix_basis=h@M.Translation((.0,.045,-.10))@M.Rotation(.25,4,'Y')@M.Rotation(pi/2,4,'X')@M.Scale(1.5,4)
                PP(N,(.30,-.05,hop*.8),-.16,head=(-.05,0 if e else -.35,-.05),L=((.22,-.20,1.44),(wv if e else .1,-.15,1),(-.1,-1,.1),dict(curl=.1 if e else 1.3,thumb=.1 if e else .9,spread=.2 if e else 0)),breath=br)
                for P,o in((A,N),(N,A)):P.face(smile=1,brow=.7,up=.5,open=0 if e else .5,blink=bl(.9 if P is A else .5),gaze=(0,-3,1.4) if e else o.Mh.translation)
                aim(cam,mix((.05,-3.0,1.52),(0,-2.7,1.5),ease(u)),(0,0,1.36),lens=35)
        elif sh in('b03','b13','b14'):
            vis('stars','earth',*(['moonb','lm'] if sh=='b03' else ['ground','lm']))
            if sh=='b03':
                s.moon(t,(-4,60,13),4.2,(-.8,-.4,.5),4);s.moonb.location=(0,10,-52);s.moonb.scale=(50,)*3;m=M.Translation((mix(2.6,-.6,u),0,mix(3.4,1.4,u)))@Rz(.5)@M.Rotation(.18,4,'X');s.asc.matrix_basis=s.dsc.matrix_basis=m;aim(cam,(0,-17,4.2),mix((.6,0,5.2),(-.2,0,4.7),u),lens=33)
            elif sh=='b13':s.moon(t,(-11,60,20),4.5,(-.9,-.1,.35),4.2);aim(cam,mix((7,-15,2.6),(11,-26,6.5),ease(u)),mix((0,0,3),(0,6,5.5),ease(u)),lens=34)
            else:s.moon(t,(2.5,60,24),8.5,(-.75,-.5,.5),4.2);aim(cam,mix((1.2,-7.5,3.1),(1.0,-7.0,3.6),u),mix((.6,0,4.6),(1.2,20,10.5),ease(u)),lens=32)
        elif sh in('b04','b05','b06'):
            vis(*MO,'E1',*(['E2'] if sh=='b04' else ['foot'] if sh=='b05' else []));s.moon(t,(-8,46,13),4.2)
            if sh=='b04':
                for P,x,y0,ph,ya in((s.E1,-.62,-2.9,0,.12),(s.E2,.62,-3.4,1.6,-.10)):
                    y=y0-1.0*t*.8;k=abs(math.sin(t*2.3+ph));r=(x,y,s.gz(x,y)+.16*k);PP(P,r,ya,lean=.16,head=(-.08,.15*math.sin(t*1.3+ph),0),feet=walkfeet(r,ya,t*4.6+2*ph,.22),L=((.38,-.25+.06*math.sin(t*4.6),1.02),(.2,-.8,-.3),(-1,0,0),dict(curl=.5)),R=((-.38,-.25-.06*math.sin(t*4.6),1.02),(-.2,-.8,-.3),(1,0,0),dict(curl=.5)))
                aim(cam,mix((.9,-9.6,.95),(.2,-9.9,1.15),u),mix((0,-3,1.35),(0,-5,1.30),u),lens=35)
            else:
                if sh=='b05':
                    x,y=.9,-5.2;z=s.gz(x,y);q=ease((t-.15)/.45);s.foot.location=(x,y,z+.006);r=(x+.10,y+.05+.25*q,z+.0);PP(s.E1,r,0,feet=[V((x,y+.02+.10*q,z+.05+.50*q)),V((x+.28,y+.5,z+.05))]);aim(cam,(x-.35,y-1.15,z+.62),(x+.03,y+.05,z+.05),lens=42)
                else:y=-2.72+.50;z=mix(.55,1.25,ease(u));q=t*5;PP(s.E1,(0,-2.72+(z-.14)*.585-.36,z),pi,lean=-.08,head=(-.1,0,0),feet=[V((-.12,-2.72+(z-.14)*.585-.20,z+.06+.10*max(0,math.sin(q)))),V((.12,-2.72+(z-.14)*.585-.20,z+.06+.10*max(0,-math.sin(q))))],L=((.26,-.30,1.35+.10*math.sin(q)),(0,-.5,1),(0,-1,0),dict(curl=1.2)),R=((-.26,-.30,1.35-.10*math.sin(q)),(0,-.5,1),(0,-1,0),dict(curl=1.2)));aim(cam,mix((2.9,-7.6,1.3),(2.3,-7.0,1.8),u),(0,-1.6,2.25),lens=34)
        elif sh in('b08','b10','b20'):
            vis('cab','A',*(['stub'] if sh=='b10' else []));cab()
            if sh=='b08':
                q=ease((t-.45)/.35);PP(A,(-.25,-.05,0),0,lean=.05+.12*q,head=(.05+.42*q,.25-.2*q,0),breath=br);A.face(up=.5*q,brow=.5*q,frown=.2*(1-q),blink=bl(.45,1.3),gaze=(-.1,-.75,0) if q>.4 else (.6,-1.5,1.4));aim(cam,mix((.1,-1.95,1.42),(.0,-1.65,1.25),ease(u)),(-.20,0,1.34),lens=40)
            elif sh=='b10':
                q=ease((t-.25)/.35);w=ease((t-1.45)/.3);PP(A,(-.38,-.10,0),-.25,lean=.05,head=(mix(.35,.02,q)+.08*w,mix(.1,-.62,q)*(1-w)+.1*w,0),L=((.04,-.33,1.24),(-.35,-.55,.75),(-.1,-.6,-.8),dict(curl=.75,index=.55,thumb=.9)),R=((-.24,-.10,.95),(-.1,-.4,-.9),(1,0,0),fl),breath=br)
                h=A.hand[1].e.matrix_basis;s.stub.matrix_basis=h@M.Translation((.022,.030,-.150))@M.Scale(1.5,4);A.face(frown=.4*(1-w),brow=.8*w,sad=.9*w,up=.8*w,open=.2*w,smile=-.4*w,blink=bl(1.4),gaze=(-1.0,-.4,1.35) if q>.5 and w<.5 else s.stub.matrix_basis.translation);aim(cam,mix((.30,-2.0,1.50),(.05,-1.55,1.46),ease(u)),(-.34,-.05,1.36),lens=40)
            else:
                q=ease((t-.5)/.25);w=ease((t-1.2)/.45);PP(A,(-.25,-.05,0),0,head=(.05+.22*w,-.1*q,.05*q),R=(mix((-.20,-.27,1.10),(-.155,-.30,.86),w),mix((.4,-.5,.7),(.45,-.1,-.9),w),mix((0,-1,.3),(0,1,0),w),dict(curl=.5)),L=((.24,-.12,.95),(.1,-.4,-.9),(-1,0,0),fl),breath=br);A.face(up=.9*q,brow=.9*q,frown=.6*(1-q),smile=-.3+.9*q,open=.12*q*(1-w),blink=bl(.5,1.6),gaze=(.1,-2.5,1.7) if w<.4 else (-.35,-.5,.8));aim(cam,mix((.0,-2.0,1.44),(-.08,-1.65,1.36),ease(u)),(-.24,0,1.28),lens=38)
        elif sh=='b09':
            vis('cab','dust','stub');s.mood('#9FB4B8',.20,(0,0,1),0,'#FFFFFF',(.9,-1.3,1.2),16,'#FFF0DA',(-.9,-.1,.5),7,'#A7E4F0',(0,-.55,0));s.stub.matrix_basis=M.Translation((0,-.55,.019))@Rz(.7)@M.Rotation(0,4,'X');aim(cam,mix((.36,-1.15,.46),(.12,-.80,.20),ease(u)),(0,-.55,.015),lens=46)
        elif sh in('b11','b17','b18','b19','b22','b23'):
            on=sh=='b23' and t>1.08;vis('mac',*(['H'] if sh in('b18','b22','b23') else []),*(['H','drv'] if sh=='b19' else []),*(['spk'] if sh=='b19' and 1.35<t<1.95 and int(t*24)%4<3 else []),*(['pen'] if sh in('b22','b23') else []),*(['lampon'] if on else []));s.mood('#9FB4B8',.30,(0,0,1),0,'#FFFFFF',(.55,-.9,.75),9,'#FFF0DA',(-.8,-.5,.1),5,'#8FDCEC',(0,0,0));c=V((0,0,-.03))
            if sh=='b11':aim(cam,mix((.35,-1.25,.25),(.06,-.62,.02),ease(u*1.15)),mix((.08,0,.05),c,ease(u)),lens=42)
            elif sh=='b17':aim(cam,mix((-.20,-.52,.10),(-.03,-.235,.0),ease(u)),c,lens=46)
            elif sh=='b18':
                k=ease((t-.15)/.35);w=.012*math.sin(t*16)*(t>.55)*(t<1.15);tip=V((w*.6,mix(-.14,-.012,k)-.006*abs(w)*40,-.03+w*.3));dr=V((-.12,1,.10)).normalized();s.hand(tip-dr*.158+V((.036,0,0)),dr,(.0,.25,-1),tip+V((.22,-.62,-.24)),curl=1.35,index=.04,thumb=.9);aim(cam,mix((-.33,-.44,.16),(-.27,-.38,.12),u),(0,-.05,-.03),lens=40)
            elif sh=='b19':
                k=ease(t/1.3);bk=ease((t-1.45)/.18);sh_=.006*math.sin(t*70)*(1.35<t<1.7);tip=V((sh_,mix(-.20,-.012,k)-.17*bk,-.03+.05*bk));dr=V((-.10,1,.14)).normalized();m=s.hand(tip-dr*.335,dr,(.25,.2,-1),tip+V((.30,-.95,-.34)),curl=1.05,index=.85,thumb=.9);s.drv.matrix_basis=M.Translation(tip+dr*(-.13))@(-dr).to_track_quat('Y','Z').to_matrix().to_4x4()
                for i,o in enumerate(s.spk):
                    f=int(t*24)*7+i;r=random.Random(f);a=r.uniform(0,6.3);l=r.uniform(.04,.11);P_=[c+V((0,-.01,0))+V((math.cos(a),-.35,math.sin(a)))*l*j/3+V((r.uniform(-1,1),0,r.uniform(-1,1)))*.012*(j>0) for j in range(4)];settube(o,P_,[1,1,.8,.3])
                aim(cam,mix((-.42,-.58,.22),(-.36,-.50,.17),u),(0,-.08,-.02),lens=38)
            else:
                e=sh=='b23';dr=V((-.06,1,.08)).normalized();y=mix(-.13,-.016,ease((t-.25)/1.0)) if not e else mix(-.016,.014,ease((t-.72)/.28))-.018*ease((t-1.5)/.3)*0;tip=V((.004*math.sin(t*9)*(not e)*(t<1.1),y,-.03));s.pen.matrix_basis=M.Translation(tip-dr*.117)@(-dr).to_track_quat('Y','Z').to_matrix().to_4x4()@M.Scale(1.5,4)
                s.hand(tip-dr*.262+V((.026,.0,.040)),dr,(-.15,.1,-1),tip+V((.34,-.95,-.10)),curl=1.0,index=.62,thumb=.85);aim(cam,mix((-.36,-.50,.17),(-.25,-.36,.11),ease(u)) if not e else mix((-.25,-.36,.11),(-.20,-.34,.07),ease(u)),(0,-.06,-.03),lens=40)
        elif sh=='b12':
            vis(*MO);s.moon(t,(9,46,20),4.);s.sun.data.energy=3;k=.012*math.sin(t*40)*(.3<t<1.1);s.asc.matrix_basis=M.Translation((0,0,k));aim(cam,mix((-3.6,-5.0,.55),(-2.6,-4.9,.75),u),mix((0,0,1.5),(0,0,2.9),ease(u)),lens=29)
        elif sh in('b15','b16'):
            C=s.C;vis('mcc','C0','C1','C2');s.mood('#6FA0A8',.30,(0,0,1),0,'#FFFFFF',(.6,-3.2,3.2),150,'#FFE8C8',(-2.5,.4,2.9),80,'#8FE0E8',(0,-.8,1.2));k=math.sin(t*3)
            if sh=='b15':
                PP(C[0],(-.72,-.66,0),.12,lean=.26,head=(.28+.05*k,.25,0),R=((-.02,-.42,.96),(.3,-.9,-.2),(0,0,-1),dict(curl=.3)),L=((.20,-.46+.04*k,.97),(-.1,-1,-.1),(0,0,-1),dict(curl=1.2,index=.05)),breath=br);PP(C[1],(.0,-.60,0),0,lean=.10,head=(.12,.35*math.sin(t*1.4),.05),R=((-.06,-.20,1.42),(.3,.2,1),(.2,.9,0),dict(curl=.9,index=.3)),breath=br);PP(C[2],(.74,-.66,0),-.15,lean=.14,head=(.20,-.35,0),L=((.10,-.38,1.13),(-.7,-.5,.2),(0,-.3,1),dict(curl=.6)),R=((-.17,-.38,1.13),(.7,-.5,.2),(0,-.3,1),dict(curl=.6)),breath=-br);s.plan.location=(.70,-1.08,1.18);s.plan.rotation_euler=(-.7,0,-.15)
                for i,P in enumerate(C):P.face(frown=.7,brow=.1,smile=-.3,blink=bl(.4+.5*i,1.9+.1*i),open=.2*max(0,math.sin(t*9+i*2))*(int(t*1.1)%3==i),gaze=(0,-1.25,.9) if i!=1 else None)
                aim(cam,mix((.9,-4.3,2.0),(-.5,-3.9,1.75),ease(u)),(0,-.6,1.28),lens=34)
            else:PP(C[1],(0,-.60,0),0,head=(.10,.38*math.sin(t*9),.0),R=((-.20,-.20,1.0),(-.3,-.8,0),(0,0,1),fl),L=((.20,-.20,1.0),(.3,-.8,0),(0,0,1),fl));PP(C[0],(-.80,-.3,0),.3,head=(.45,.1,0));PP(C[2],(.80,-.3,0),-.3,head=(.40,-.1,0));s.plan.location=(.3,-1.2,.91);s.plan.rotation_euler=(-pi/2,0,.3);[P.face(sad=.9,smile=-.7,brow=.2,blink=.35) for P in C];aim(cam,mix((.1,-2.9,1.62),(.05,-2.4,1.58),u),(0,-.5,1.42),lens=38)
        elif sh=='b21':
            vis('cab','A','pen');cab(52);q=ease((t-.05)/.7);w=ease((t-1.75)/.35);PP(A,(-.25,-.05,0),.0,lean=.02,head=(.10,-.12,.05),R=(mix((-.16,-.28,.92),(-.13,-.40,1.13),q),mix((.45,-.1,-.9),(.25,-.25,1),q),mix((0,1,0),(.3,.9,.1),q),dict(curl=.85,index=.55,thumb=.9)),L=((.24,-.12,.95),(.1,-.4,-.9),(-1,0,0),fl),breath=br)
            h=A.hand[0].e.matrix_basis;tr=h@V((.01,.035,-.125));s.pen.matrix_basis=M.Translation(tr)@Rz(.0)@M.Rotation(-.55+.2*math.sin(t*2)*w,4,'Y')@M.Rotation(-pi/2,4,'X')@M.Scale(1.45,4);A.face(up=.6,brow=.7,smile=.7,blink=bl(1.3,2.5),gaze=tr);aim(cam,mix((-.10,-1.80,1.36),(-.22,-1.42,1.38),ease(u)),mix((-.27,0,1.26),(-.33,-.1,1.32),ease(u)),lens=40)
        elif sh in('b25','b26'):
            vis(*MO,'jet') if sh=='b25' else vis('stars','earth','moonb','lm','jet')
            if sh=='b25':
                s.moon(t,(-9,46,24),4.6);z=2.6*max(0,t-.12)**2;s.asc.matrix_basis=M.Translation((0,0,z))@M.Rotation(.02*math.sin(t*9),4,'Y');s.jet.matrix_basis=M.Translation((0,0,z))
                for o,(a,v,k,f) in zip(s.jd,s.jr):g=clamp((t-.05-.25*f)/1.1);r=1.2+4.2*v*ease(g**.7);o.location=(math.cos(a)*r,math.sin(a)*r,1.2+1.3*k*math.sin(g*pi*.8)-.9*g);o.scale=(max(.001,.11*k*math.sin(min(1,g*1.1)*pi)**.6),)*3
                aim(cam,mix((4.6,-9.0,1.0),(4.2,-8.6,1.2),u),mix((0,0,3.0),(0,0,5.6),ease(u)),lens=31)
            else:
                s.moon(t,(-3.5,60,18),9.5,(-.6,-.7,.4),4);s.moonb.location=(8,20,-54);s.moonb.scale=(50,)*3
                for o in G['lm']:pass
                m=M.Translation(mix((1.6,-3,-.6),(-1.2,16,5.4),ease(u*.9)))@M.Rotation(-.9,4,'X')@M.Rotation(.3,4,'Y');s.asc.matrix_basis=s.jet.matrix_basis=m;s.dsc.matrix_basis=M.Translation((0,-200,0));[setattr(o,'scale',(.001,)*3) for o in s.jd];aim(cam,(0,-13,2.2),mix((.3,0,3.0),(-.6,10,5.0),u),lens=33)
        elif sh in('b27','b28'):
            if sh=='b27':
                vis('auc','pen','stub');s.mood('#3A5A60',.35,(0,0,1),0,'#FFFFFF',(.5,-1.3,2.7),70,'#FFE9C4',(-1.3,.7,2.2),40,'#8FE0E8',(0,0,1.1));s.pen.matrix_basis=M.Translation((-.05,-.03,1.135))@Rz(1.15)@M.Scale(1.9,4);s.stub.matrix_basis=M.Translation((.13,-.06,1.145))@Rz(-.5)@M.Scale(1.7,4);a=mix(-.5,.35,ease(u));r_=mix(1.9,.95,ease(u*1.1));aim(cam,(math.sin(a)*r_,-math.cos(a)*r_,mix(1.85,1.50,ease(u))),(0,-.02,1.14),lens=42)
            else:
                C=s.C;vis('auc','C0','gav','blk','coin');G_=G['auc'];[setattr(o,'hide_render',o.location.y<1 and o.location.z>.4) for o in G_];s.mood('#3A5A60',.45,(0,0,1),0,'#FFFFFF',(1.0,-2.8,2.9),130,'#FFE9C4',(-1.6,1.3,2.6),70,'#8FE0E8',(0,0,1.3));H=(.55,);k=ease((t-.15)/.2)-ease((t-.42)/.13)+.25*(ease((t-.62)/.1)-ease((t-.72)/.1))
                gp=V((.0,-.52,1.13+.34*k));PP(C[0],(.10,.16,0),0,lean=.06,head=(.05,0,.04),R=((-.10,-.36,1.14+.30*k),(0,-1,-.15+.7*k),(1,0,.0),dict(curl=1.3,thumb=.9)),L=((.30,-.14,1.35),(.35,-.4,.8),(0,-.4,1),dict(curl=.15)),breath=br);h=C[0].hand[0].e.matrix_basis;g=h@V((0,.03,-.09));s.gav.matrix_basis=M.Translation(g+V((0,-.20,.02+.12*k-.0)))@M.Rotation(-.55*k,4,'X');C[0].face(smile=.9,brow=.7,up=.4,open=.35*(t<1.2),blink=bl(1.5),gaze=(0,-4,1.5))
                for i,o in enumerate(s.coin):r=random.Random(i);f=t-.55-r.random()*.5;o.location=(r.choice((-1,1))*r.uniform(.34,.85),r.uniform(-.9,-.2)*(1 if i%2 else -.5),3.0-2.2*max(0,f)**2 if f>0 else 9);o.rotation_euler=(t*7+i,t*5+i*2,0)
                aim(cam,mix((.15,-3.1,1.75),(.05,-2.7,1.65),ease(u)),(.05,0,1.42),lens=36)
        elif sh=='b29':
            vis('stars','earth','ground','pen');s.moon(t,(-5,46,15),7.5,(-.7,-.7,.5),4);z=s.gz(1,-5);s.pen.matrix_basis=M.Translation((1,-5,z+.52+.03*math.sin(t*2)))@Rz(t*.9)@M.Rotation(.55,4,'X')@M.Scale(3.2,4);aim(cam,mix((1.15,-6.9,z+.42),(1.05,-6.3,z+.44),ease(u)),(1,-5,z+.60),lens=42)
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
