"""Ролик 03 «Как девушка упала с неба и вышла из джунглей».  python film.py still|render OUT [план…]"""
import sys,os,json,time;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from k3 import *
FPS=24;TOTAL=66.0
B=[('a01',0),('a02',2.66),('a03',5.44),('a04',8.32),('a05',10.56),('a06',13.02),('a07',14.82),('a08',15.70),('a09',18.02),('a10',20.28),('a11',21.48),('a12',23.44),('a13',25.92),('a14',27.46),('a15',29.60),('a16',31.98),('a17',34.36),
('a18',36.48),('a19',38.98),('a20',42.58),('a21',45.52),('a22',47.66),('a23',49.20),('a24',50.70),('a25',51.98),('a26',54.58),('a27',56.00),('a28',57.96),('a29',59.60),('a30',62.78),('a31',64.46)]
S=[(n,b,B[i+1][1] if i+1<len(B) else TOTAL) for i,(n,b) in enumerate(B)]
OR='#FF4A1C';DR='#DDE7E4';G={};PEO={}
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
def legs(P,root,yaw,K,F):
    """свои ноги: колени и стопы в системе персонажа"""
    if not P.on:return
    m=M.Translation(root)@Rz(yaw)@M.Scale(P.h,4)
    for i,sd in enumerate((-1,1)):
        t,sh=P.leg[i];H=P.Mt@V((sd*.075,0,-.03));Kn=m@V(K[i]);f=m@V(F[i]);settube(t,[H,H.lerp(Kn,.7),Kn,Kn.lerp(f,.45),f],[1.05,1,.9,.78,.66]);sh.matrix_basis=M.Translation(f+m.to_3x3()@V((0,-.05,.005)))@Rz(yaw)
def walkfeet(root,yaw,ph,st=.2,z=.05):
    m=M.Translation(root)@Rz(yaw);return [m@V((sd*.09,-st*math.sin(ph+a),z+.08*max(0,math.cos(ph+a)))) for sd,a in((-1,pi),(1,0))]
class Hair:
    """длинные волосы: пряди от затылка, g — куда тянет"""
    def __init__(s,P,col,ln=.27,n=11):
        s.P=P;s.ln=ln;m=mat(col,.7,bump=('wave',38,.8,'X'));s.a=[-1.95+3.9*i/(n-1) for i in range(n)];s.t=[tube([(0,0,0)]*5,.030,m) for _ in s.a]
    def pose(s,g=(0,0,-1),t=0,fl=0,out=.02):
        if not s.P.on:return
        H=s.P.Mh;g=V(g);r3=H.to_3x3();k=s.P.h
        for i,(a,o) in enumerate(zip(s.a,s.t)):
            d=V((math.sin(a),math.cos(a),0));p=H@V((d.x*.136,d.y*.140+.006,.035));q=H@V((d.x*.158,d.y*.160+.006,-.03 if g.z<0 else .10));w=(r3@d).normalized();n=V((math.sin(t*9+i*1.7),math.cos(t*8+i*2.1),0))*fl
            L=s.ln*k*(1+.12*math.sin(i*2.4));settube(o,[p,q,q+g*L*.35+w*out*k+n*.3,q+g*L*.7+w*out*1.1*k+n*.7,q+g*L+w*out*.3*k+n],[.7*k,1.05*k,1.1*k,.9*k,.25*k])
def leafmesh(bm,base,d,up,ln,w,droop=.5,n=6,fold=.25):
    d=V(d).normalized();up=V(up);sd=d.cross(up).normalized();up=sd.cross(d).normalized();rows=[]
    for i in range(n+1):
        f=i/n;c=V(base)+d*ln*f*(1-.15*droop*f)+up*(ln*(.28*f-droop*f*f));ww=w*math.sin(pi*min(1,(f*.93+.05))**.75)*.5;rows.append([bm.verts.new(c-sd*ww+up*ww*fold),bm.verts.new(c),bm.verts.new(c+sd*ww+up*ww*fold)])
    for a,b in zip(rows,rows[1:]):
        for j in(0,1):bm.faces.new((a[j],a[j+1],b[j+1],b[j]))
def plant(kind,seed):
    R=random.Random(seed);bm=bmesh.new()
    if kind=='broad':
        for i in range(9):a=i*2.4+R.random()*.5;e=.9+R.random()*.7;leafmesh(bm,(0,0,.02),(math.cos(a),math.sin(a),e),(0,0,1),R.uniform(.8,1.25),R.uniform(.26,.40),R.uniform(.35,.65))
    if kind=='fern':
        for i in range(11):
            a=i*2.4;d=V((math.cos(a),math.sin(a),.8)).normalized();s_=V((-math.sin(a),math.cos(a),0));ln=R.uniform(.5,.8)
            for j in range(1,12):
                f=j/12;c=d*ln*f+V((0,0,-.45*ln*f*f))
                for sg in(-1,1):leafmesh(bm,c,s_*sg+d*.5+V((0,0,-.1)),(0,0,1),.20*(1-f*.8),.045,.3,2)
    if kind=='palm':
        for i in range(10):
            a=i*2.4;d=V((math.cos(a),math.sin(a),.75)).normalized();s_=V((-math.sin(a),math.cos(a),0));ln=R.uniform(1.6,2.2)
            for j in range(1,15):
                f=j/15;c=d*ln*f+V((0,0,-.55*ln*f*f+.3))
                for sg in(-1,1):leafmesh(bm,c,s_*sg+d*.7+V((0,0,-.25)),(0,0,1),.62*(1-f*.65),.075,.4,2)
    if kind=='clump':
        for i in range(120):
            p=V((R.gauss(0,1),R.gauss(0,1),R.gauss(0,.45)));p*=1.15/max(1,p.length*.8);d=V((p.x,p.y,R.uniform(-.5,.3)));leafmesh(bm,p,d+V((.01,0,0)),(0,0,1),R.uniform(.4,.65),R.uniform(.18,.28),.5,3)
    me=bpy.data.meshes.new(kind);bm.to_mesh(me);bm.free()
    for p in me.polygons:p.use_smooth=True
    return me
class World:
    def __init__(s):
        s.W=bpy.context.scene.world.node_tree.nodes['Background'];s.sun=light('SUN',(0,0,5),(0,0,0),3,'#FFE2B8',.05);s.key=light('AREA',(0,-3,3),(0,0,1),100,'#FFFFFF',1.6);s.rim=light('AREA',(0,3,3),(0,0,1),100,'#A7DCEA',1.6)
        s.key.visible_glossy=s.rim.visible_glossy=False
        R=random.Random(5)
        # люди
        def girl(h=1.):
            P=Person(skin='light',hair='#D9B36A',eye='#3F7FA0',cloth=DR,style='side',short_sleeve=True,pants='#35657E',knit=False,nose=.8,jaw=.38,width=.86,brow=.8,face=(.95,1,.98),h=h);P.hr=Hair(P,'#D9B36A');m=mat(DR,.85,bump=('noise',14,.25));P.sk=loft([(-.17,.195,.160),(-.08,.178,.148),(.0,.160,.128),(.07,.148,.114)],m,par=P.tor,cap=False);P.lap=ball((.178,.135,.10),m,28,par=P.tor,loc=(0,-.035,.0))
            for z in(.34,.22,.10):ball((.010,.006,.010),mat('#3E7F83',.4),10,par=P.tor,loc=(0,-.113,z))
            return P
        s.J=grp('J',girl);s.kid=grp('kid',lambda:girl(.70))
        def mom():P=Person(skin='light',hair='#7A4B2E',eye='#4A6A4C',cloth='#2F6F78',style='side',pants='#33454C',knit=True,nose=.9,jaw=.25,width=.92,brow=.9,face=(1,1,.98));P.hr=Hair(P,'#7A4B2E',.16);P.lap=ball((.178,.135,.10),mat('#2F6F78',.85),28,par=P.tor,loc=(0,-.035,.0));return P
        s.mom=grp('mom',mom)
        def dad():P=Person(skin='light',hair='#5A3E28',eye='#3F7F5B',cloth='#A79A6B',beard='#5A3E28',style='side',pants='#6B6148',knit=False,nose=1.15,jaw=.3,glasses=True,h=1.05);return P
        s.dad=grp('dad',dad)
        def hat(P,c):e=empty(P.head,(0,.01,.088),(-.08,0,0));m=mat(c,.9,bump=('wave',60,.5,'X'));loft([(0,.235,.25),(.012,.24,.255),(.02,.23,.245),(.02,.145,.155)],m,par=e);ball((.140,.152,.115),m,30,shape=lambda p:(p.x,p.y,max(0,p.z)),par=e,loc=(0,0,.012));return e
        s.lg=[]
        for i,(sk,hr,cl,w,hc,br) in enumerate((('warm','#1E1512','#3E6B5A',1.1,'#B9995E',None),('warm','#2A1B14','#7B8C93',1.,'#8C7046','#2A1B14'),('warm','#1E1512','#C9BB93',.95,'#6E5A3C',None))):
            def f():P=Person(skin=sk,hair=hr,eye='#4A3424',cloth=cl,style='under',beard=br,pants='#3B4650',knit=False,nose=1.2,jaw=.3-.1*i,width=w,h=(1.02,1.08,.97)[i]);hat(P,hc);return P
            s.lg.append(grp('lg%d'%i,f))
        PEO.update(J=s.J,kid=s.kid,mom=s.mom,dad=s.dad,lg0=s.lg[0],lg1=s.lg[1],lg2=s.lg[2])
        for P in PEO.values():P.face=(lambda P,f0:lambda **k:f0(**k) if P.on else None)(P,P.face)
        for P in PEO.values():P.on=True;P.pose()
        # кресла
        def seat(par,x):
            f=mat('#2F6F78',.85,bump=('noise',30,.3));g=mat('#8E9AA0',.35,.7);e=empty(par,(x,0,0));box((.46,.46,.13),f,par=e,loc=(0,-.05,.43),bev=.05);box((.45,.12,.72),f,par=e,loc=(0,.22,.82),rot=(-.14,0,0),bev=.05);box((.30,.05,.17),mat('#E9E2CF',.8),par=e,loc=(0,.185,1.10),rot=(-.14,0,0),bev=.02)
            for sd in(-1,1):box((.055,.40,.045),g,par=e,loc=(sd*.255,-.02,.66),bev=.02);box((.03,.05,.24),g,par=e,loc=(sd*.255,.10,.54))
            for a,b in(((-.17,-.19,0),(-.17,-.14,.40)),((.17,-.19,0),(.17,-.14,.40)),((-.17,.15,0),(-.17,.12,.40)),((.17,.15,0),(.17,.12,.40))):capsule(a,b,.014,g,par=e)
            return e
        def row():e=empty();[seat(e,x) for x in(-.54,0,.54)];return e
        s.seat=grp('seat',row);s.rows=grp('rows',lambda:[setattr(r_,'location',(.27,y,0)) or r_ for r_,y in((row(),.95),(row(),1.9))])
        s.belt=grp('belt',lambda:(tube([(-.20,-.02,.50),(-.16,-.17,.60),(0,-.215,.625),(.16,-.17,.60),(.20,-.02,.50)],.020,mat('#39444A',.7)),box((.075,.03,.055),mat('#C9D2D6',.2,1),loc=(0,-.24,.625),bev=.008)))
        # облака
        cm=[]
        for k in range(4):
            bm=bmesh.new()
            for i in range(30):
                q=V((clamp(R.gauss(0,.85),-1.7,1.7),clamp(R.gauss(0,.55),-1,1),0));q.z=R.uniform(-.15,.55)*(1-abs(q.x)/1.8);r_=R.uniform(.34,.72)*(1.15-.35*abs(q.x));bmesh.ops.create_uvsphere(bm,u_segments=24,v_segments=16,radius=max(.3,r_),matrix=M.Translation(q))
            me=bpy.data.meshes.new('cl');bm.to_mesh(me);bm.free();me.materials.append(mat('#EEF2F4',.95))
            for p in me.polygons:p.use_smooth=True
            cm.append(me)
        s.cl=grp('cl',lambda:[link(bpy.data.objects.new('c',cm[i%4])) for i in range(34)]);s.cr=[(R.random(),R.random(),R.random(),R.uniform(.6,1.3),R.random()*6) for _ in range(34)]
        # самолёт: вперёд −Y
        wh=mat('#E6ECEC',.35);st=mat('#2F6F78',.4);dk=mat('#18262C',.25);al=mat('#AAB4B8',.3,.7)
        def half(fr):
            e=empty();a=empty(e,(0,0,0),(pi/2,0,0))  # локальная z → −Y
            loft([(0,.42,.42),(1.2,.42,.42),(2.3,.42,.42),(2.8,.36,.38),(3.15,.20,.24),(3.28,.05,.07)] if fr else [(-3.3,.05,.06),(-2.8,.13,.15),(-1.8,.30,.32),(-.9,.41,.42),(0,.42,.42)],wh,par=a)
            loft([(0,.427,.427),(2.3,.427,.427)] if fr else [(-1.0,.41,.417),(0,.427,.427)],st,par=a,cap=False).scale=(1,.34,1)
            torus(.40,.03,dk,par=e,loc=(0,0,0),rot=(pi/2,0,0))
            for sd in(-1,1):
                for i in range(9 if fr else 4):ball((.03,.045,.06),dk,12,par=e,loc=(sd*.405,(-.25-i*.25) if fr else (.25+i*.25),.12))
            if fr:
                box((.60,.20,.11),dk,par=e,loc=(0,-2.83,.20),rot=(.5,0,0),bev=.03)
                bm=bmesh.new();v=[bm.verts.new(c) for c in((-4,.18,.10),(-4,-.28,.10),(0,-1.15,-.12),(4,-.28,.10),(4,.18,.10),(0,.05,-.12))];bm.faces.new(v);o=frombm(bm,wh,smooth=False,par=e,loc=(0,-.55,-.15));d=o.modifiers.new('s','SOLIDIFY');d.thickness=.09
                s.prop=[]
                for x in(-2.5,-1.3,1.3,2.5):ball((.15,.62,.16),wh,20,par=e,loc=(x,-1.35+.10*abs(x),-.16+.05*abs(x)));p=empty(e,(x,-1.97+.10*abs(x),-.16+.05*abs(x)));[box((.07,.02,1.05),al,par=p,rot=(0,a_,0),bev=.01) for a_ in(0,pi/2)];ball((.06,.10,.06),dk,12,par=p);s.prop.append(p)
            else:
                bm=bmesh.new();v=[bm.verts.new(c) for c in((0,2.1,.2),(0,3.2,.15),(0,3.45,1.35),(0,3.0,1.35))];bm.faces.new(v);d=frombm(bm,st,smooth=False,par=e).modifiers.new('s','SOLIDIFY');d.thickness=.08;d.offset=0
                bm=bmesh.new();v=[bm.verts.new(c) for c in((-1.4,3.3,.2),(-1.4,2.95,.2),(0,2.3,.15),(1.4,2.95,.2),(1.4,3.3,.2),(0,3.1,.15))];bm.faces.new(v);frombm(bm,wh,smooth=False,par=e).modifiers.new('s','SOLIDIFY').thickness=.07
            return e
        s.pF=grp('plane',lambda:half(1));s.pB=grp('plane',lambda:half(0))
        bz=mat('#DDF3FF',.5,emit=14);P_=[V((0,0,0))]
        for i in range(9):P_.append(P_[-1]+V((R.uniform(-.55,.55),R.uniform(-.2,.2),.75)))
        s.bolt=grp('bolt',lambda:(lambda e:(tube(P_,.05,bz,nurbs=False,par=e),tube([P_[3],P_[3]+V((.6,0,-.4)),P_[3]+V((.8,0,-1.1)),P_[3]+V((1.3,0,-1.5))],.025,bz,nurbs=False,par=e),tube([P_[6],P_[6]+V((-.7,0,-.3)),P_[6]+V((-1.,0,-1.1))],.025,bz,nurbs=False,par=e),e)[-1])(empty()))
        # салон
        def cabin():
            w=mat('#D8DDD6',.7);w2=mat('#8FB0AE',.7);sk=mat('#BFE3F2',.5,emit=1.5);fr=mat('#F0F2EC',.5)
            box((.06,7,1.0),w2,loc=(-.62,1,.25),bev=0);box((.06,7,.55),w,loc=(-.62,1,1.85),bev=0);box((3.4,7,.06),w,loc=(.9,1,2.12),bev=0);box((.5,7,.30),fr,loc=(-.30,1,1.86),bev=.08);box((4,7,.05),mat('#3F565C',.95),loc=(.9,1,-.03),bev=0);box((4,.08,2.4),w2,loc=(.9,3.2,1.1),bev=0)
            for y in[-2.2+.62*i for i in range(9)]:box((.07,.24,.85),w,loc=(-.62,y+.31,1.17),bev=0);torus(.21,.028,fr,loc=(-.585,y,1.17),rot=(0,pi/2,0),scale=(1.3,1,1))
            box((.02,7,1),sk,loc=(-.9,1,1.2),bev=0)
        grp('cabin',cabin)
        def gift():e=empty();box((.20,.14,.13),mat('#B33A4E',.5),par=e,bev=.008);box((.206,.03,.136),mat('#F1D9A0',.4),par=e,bev=.003);box((.03,.146,.136),mat('#F1D9A0',.4),par=e,bev=.003);[torus(.028,.008,mat('#F1D9A0',.4),par=e,loc=(sd*.03,0,.08),rot=(pi/2,0,0),scale=(1.3,1,.8)) for sd in(-1,1)];return e
        s.gift=grp('gift',gift)
        # джунгли
        s.JB=[empty(),empty()];g1=mat('#4B4A2C',.95,bump=('noise',7,.9),var=.35);gr=[mat(c,.6,var=.12) for c in('#3E7A3C','#2F6B45','#5C8F3A','#27583F')];tr=mat('#6B5138',.9,bump=('noise',9,1.),var=.25);rk=mat('#6F7770',.8,bump=('noise',6,.5),var=.15)
        ms=[]
        for i,(k,c) in enumerate((('broad',0),('broad',2),('fern',2),('fern',0),('palm',1),('palm',0),('clump',0),('clump',1),('clump',3))):me=plant(k,i);me.materials.append(gr[c]);ms.append((k,me))
        fm=[]
        for i,c in enumerate(('#6FA882','#5B9575','#86B88C')):me=plant('clump',20+i);me.materials.append(mat(c,.9,emit=.30));fm.append(me)
        s.gz=lambda x,y:.16*ease(x/.55)-.28+.10*math.sin(x*1.3+y*.9)*ease((x-.5)/1.5)+.05*math.sin(x*3.1-y*2.3)*ease((x-.3)/1)+.12+.10*ease((x-.9)/.8)
        def put(me,sd,x,y,z,sc,rz=None,tilt=0):o=link(bpy.data.objects.new('p',me),par=s.JB[(sd+1)//2],loc=(sd*x,y,z),rot=(tilt,0,R.random()*6.3 if rz is None else rz),scale=(sc,)*3);return o
        def jungle(part):
            for sd in(-1,1):
                E=s.JB[(sd+1)//2]
                if part=='base':
                    bm=bmesh.new();N=[(.18*i if i<8 else 1.26+.6*(i-7)) for i in range(24)];V_=[[bm.verts.new((sd*x,-15+.5*j,s.gz(x,-15+.5*j)+R.uniform(-.015,.015))) for x in N] for j in range(61)]
                    for a,b in zip(V_,V_[1:]):
                        for i in range(len(N)-1):q=(a[i],a[i+1],b[i+1],b[i]);bm.faces.new(q if sd>0 else q[::-1])
                    frombm(bm,g1,par=E)
                    for _ in range(26):y=R.uniform(-10,11);x=R.uniform(.12,.5);ball((R.uniform(.06,.17),R.uniform(.06,.17),R.uniform(.05,.10)),rk,14,par=E,loc=(sd*x,y,s.gz(x,y)+.01))
                n=dict(near=44,far=70).get(part,0)
                for _ in range(n):
                    y=R.uniform(-13,13);x=R.uniform(.75,2.6) if part=='near' else R.uniform(2.4,8);hut=sd>0 and 0<y<7.5 and x<5.5
                    k=R.choice([0,1,2,3,2,3] if part=='near' else [0,1,4,5,4,0]);o=put(ms[k][1],sd,x,y,s.gz(x,y)-.03,R.uniform(.6,.95) if part=='near' else R.uniform(.9,1.5))
                    if hut:G.setdefault('clr',[]).append(o)
                if part=='trees':
                    for i in range(17):
                        y=-12+1.5*i+R.uniform(-.5,.5);x=R.uniform(1.9,2.8) if i%2 else R.uniform(3.4,6.5);r_=R.uniform(.15,.34);L0=len(bpy.data.objects);e=empty(E,(sd*x,y,s.gz(x,y)));a0=set(bpy.data.objects)
                        loft([(0,r_*1.35,r_*1.3),(.5,r_*1.05,r_),(3,r_*.9,r_*.85),(9,r_*.7,r_*.7)],tr,par=e,cap=False)
                        for j in range(5):a=j*1.26+R.random();capsule((math.cos(a)*r_*.8,math.sin(a)*r_*.8,.7*r_*3),(math.cos(a)*r_*2.6,math.sin(a)*r_*2.6,-.05),r_*.30,tr,r_*.16,par=e)
                        if i%3==0:tube([(r_*1.1,0,8),(r_*1.5,.1,5),(r_*2.5,.3,2.6),(r_*1.4,.2,1.2)],.022,mat('#4F6B35',.8),par=e)
                        if sd>0 and 0<y<7.5 and x<5.5:G.setdefault('clr',[]).extend([o for o in bpy.data.objects if o not in a0]+[e])
                if part=='far':
                    for i in range(46):put(fm[i%3],sd,R.uniform(0,7),R.uniform(12.5,15),R.uniform(.3,7.5),R.uniform(1.6,2.4),None,R.uniform(-.5,.5))
                if part=='canopy':
                    for _ in range(70):x=R.uniform(.7,8);put(ms[R.choice((6,7,8))][1],sd,x,R.uniform(-13,13),R.uniform(5.2,8.5)-.15*x,R.uniform(1.2,1.9),None,R.uniform(-.3,.3))
        for p in('base','near','far','trees','canopy'):
            c0=set(G.get('clr',[]));grp(p,lambda:jungle(p));c1=set(G.get('clr',[]));G[p]=[o for o in G[p] if o not in c1]
        wt=mat('#2F7C7E',.06,bump=('noise',5,.35),var=.1);s.water=grp('water',lambda:box((24,80,.02),wt,bev=0,loc=(0,0,-.10)))
        s.foam=grp('foam',lambda:[ball((.010,.05,.003),mat('#CFE9E6',.4),12) for _ in range(40)]);s.fr=[(R.uniform(-.95,.95),R.random(),R.uniform(.5,1.2)) for _ in range(40)]
        def paper():
            e=empty();bm=bmesh.new();v=[bm.verts.new(c) for c in((0,-.5,.22),(.17,0,.20),(0,.5,.22),(-.17,0,.20),(0,-.20,0),(0,.20,0),(0,0,.46),(0,-.27,.10),(0,.27,.10))]
            for f in((0,4,1),(1,4,5),(1,5,2),(2,5,3),(3,5,4),(3,4,0)):bm.faces.new([v[i] for i in f])
            bm.faces.new((v[7],v[8],v[6]));o=frombm(bm,mat(OR,.75),smooth=False,par=e);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.012;return e
        s.pb=grp('pb',paper)
        def bag():
            e=empty();m=mat('#F0E6CC',.5,bump=('noise',18,.7));loft([(-.10,.075,.030),(-.06,.085,.042),(.02,.080,.045),(.07,.070,.040),(.095,.082,.046)],m,par=e,cap=False);ball((.07,.028,.02),m,16,par=e,loc=(0,0,-.10));box((.10,.004,.06),mat('#3E8C90',.5),par=e,loc=(0,-.046,-.02),bev=.002);return e
        s.bag=grp('bag',bag)
        def candy(c):e=empty();m=mat(c,.35);ball((.022,.016,.016),m,16,par=e);[loft([(0,.004,.004),(.02,.015,.008)],m,par=e,loc=(sd*.019,0,0),rot=(0,sd*pi/2,0)) for sd in(-1,1)];return e
        s.cd=grp('candy',lambda:[candy(c) for c in('#D94F70','#E9C24A','#57A6A8','#F1EBDD',OR)]);
        def bench():e=empty(None,(0,0,0));return e
        # карта-макет
        def model():
            e=empty(None,(0,0,0));box((1.5,2.5,.06),mat('#9A7A4E',.8,bump=('noise',10,.3)),par=e,loc=(0,0,-.05),bev=.02);box((1.4,2.4,.03),mat('#7FA35A',.9,bump=('noise',8,.5),var=.15),par=e,loc=(0,0,-.01),bev=.01);b=mat('#3C98B0',.15)
            s.path=[V((-.35,1.15,0)),V((-.25,.85,0)),V((.10,.60,0)),V((-.05,.30,0)),V((-.28,.02,0)),V((0,-.25,0)),V((.22,-.50,0)),V((.05,-.80,0)),V((-.05,-1.17,0))]
            tube(s.path,.10,b,rad=[.13,.16,.2,.26,.36,.55,.9,1.3,1.6],par=e,loc=(0,0,.009)).scale=(1,1,.10)
            for i in range(85):
                x,y=R.uniform(-.66,.66),R.uniform(-1.15,1.15);q=min((V((x,y,0))-a.lerp(b_,f)).length for a,b_ in zip(s.path,s.path[1:]) for f in(0,.5))
                if q<.13+.10*(y<-.3) or (x>.25 and y<-.72):continue
                cyl(.05,.13,gr[i%4],.004,seg=10,par=e,loc=(x,y,.07))
            for x,y in((.42,-.86),(.56,-1.02),(.34,-1.06)):box((.10,.09,.08),mat('#E8DCC0',.8),par=e,loc=(x,y,.045));cyl(.095,.07,mat('#A8573A',.8),.004,seg=4,par=e,loc=(x,y,.118),rot=(0,0,pi/4))
            return e
        grp('model',model)
        # лодка и хижина
        wd=mat('#7C5A3A',.8,bump=('wave',14,.6,'X'),var=.15);wd2=mat('#94714A',.8,bump=('wave',14,.6,'Z'),var=.15)
        def canoe():
            e=empty();bm=bmesh.new();V_=[]
            for i in range(21):
                f=-1+i/10;w=.36*math.sqrt(max(0,1-f*f*.97));zb=.05+.20*abs(f)**3;V_.append([bm.verts.new((math.sin(a)*w,f*1.75,zb+(1-math.cos(a))*(.36+.16*abs(f)**3-.05)*.68)) for a in[-1.9+.38*j for j in range(11)]])
            for a,b in zip(V_,V_[1:]):
                for j in range(10):bm.faces.new((a[j],a[j+1],b[j+1],b[j]))
            d=frombm(bm,wd,par=e).modifiers.new('s','SOLIDIFY');d.thickness=.04
            for y in(-.7,.6):box((.62,.20,.03),wd2,par=e,loc=(0,y,.32))
            capsule((.10,-1.0,.40),(-.12,1.0,.44),.018,wd2,par=e);box((.13,.34,.02),wd2,par=e,loc=(-.14,1.12,.44),bev=.01);return e
        s.can=grp('canoe',canoe)
        def hut():
            e=empty(s.JB[1],(2.6,3.9,.05),(0,0,-pi/2+.25));th=mat('#B59A5C',.95,bump=('wave',30,1.,'X'),var=.2)
            for i in range(13):box((.19,1.9,.06),wd,par=e,loc=(-1.2+.2*i,-.1,.50),bev=.01)
            for x in(-1.2,1.2):
                for y in(-.95,.85):capsule((x,y,-.2),(x,y,2.3),.055,wd,par=e)
            for i in range(12):
                x=-1.1+.2*i;
                box((.185,.05,1.55),wd2,par=e,loc=(x,.80,1.28),bev=.01)
                if not(4<=i<=6):box((.185,.05,1.55),wd2,par=e,loc=(x,.0,1.28),bev=.01)
            box((.64,.03,1.5),mat('#1B1712',.9),par=e,loc=(-.1,.06,1.27));[box((.05,.80,1.55),wd2,par=e,loc=(x,.4,1.28)) for x in(-1.2,1.2)]
            for sd,y,a in((-1,-.55,.52),(1,.62,-.52)):
                for k in range(5):box((3.0,.50,.07),th,par=e,loc=(0,y+sd*(.55-.30*k),2.25+.172*k-.01),rot=(a+.06,0,0),bev=.03)
            for z,y in((.30,-1.2),(.12,-1.45)):box((.9,.26,.06),wd,par=e,loc=(0,y,z))
            return e
        s.hut=grp('hut',hut)
        s.litter=grp('litter',lambda:(box((4,.05,4),mat('#4A3E26',.95,bump=('noise',9,.8),var=.3),loc=(0,.22,1.5),bev=0),[link(bpy.data.objects.new('p',ms[R.choice((0,1))][1]),loc=(R.choice((-1,1))*R.uniform(.55,1.1),.16,1.45+R.uniform(-1,1)),rot=(pi/2*.75,R.random()*6,0),scale=(.5,)*3) for _ in range(16)]))
        s.cv=grp('cv',lambda:[link(bpy.data.objects.new('p',ms[6+i%3][1]),loc=((i%14-6.5)*1.5+R.uniform(-.5,.5),(i//14-7)*1.5+R.uniform(-.5,.5),R.uniform(-.5,.4)),rot=(0,0,R.random()*6),scale=(R.uniform(1.0,1.5),)*3) for i in range(224)])
        s.cv2=grp('cv',lambda:box((40,40,.1),mat('#1D3A26',1),loc=(0,0,-1),bev=0))
    def mood(s,w,ws,sun,se,sc,key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def banks(s,w,t=0,sp=.6):
        s.JB[0].location=(-w,0,0);s.JB[1].location=(w,0,0);s.water.location=(0,-t*sp,-.10)
        for o,(x,f,k) in zip(s.foam,s.fr):o.location=(x*max(.05,w+.12),(f*9-4-t*sp*1.6*k)%9-4.5,-.088);o.scale=(k,k*1.3,1)
    def clouds(s,box_,v,t,sc=1.,hole=1.6):
        """облака в коробке (x0,x1,y0,y1,z0,z1), скорость v, не ближе hole к оси"""
        x0,x1,y0,y1,z0,z1=box_
        for o,(a,b,c,k,r) in zip(s.cl,s.cr):
            p=[x0+(x1-x0)*a,y0+(y1-y0)*((b+v[1]*t/(y1-y0))%1),z0+(z1-z0)*((c+v[2]*t/(z1-z0))%1)]
            h=math.hypot(p[0],p[1]) if v[2] else math.hypot(p[0],p[2])
            if h<hole*sc:f=hole*sc/max(h,.05);p[0]*=f;(p.__setitem__(1,p[1]*f) if v[2] else p.__setitem__(2,p[2]*f))
            o.location=p;o.scale=(sc*k,)*3;o.rotation_euler=(0,0,r)
    def sit(s,P,root,yaw,t,K=None,F=None,**k):
        if hasattr(P,'sk'):P.sk.hide_render=True
        P.lap.hide_render=not P.on
        PP(P,root,yaw,hip=.53,legs=True,**k);legs(P,root,yaw,K or ((-.095,-.40,.54),(.095,-.40,.54)),F or ((-.10,-.46,.10),(.10,-.46,.10)))
    def stand(s,P,*a,**k):
        if P.on and hasattr(P,'sk'):P.lap.hide_render=True;P.sk.hide_render=False
        PP(P,*a,**k)
    def clear(s,cam,tg):
        a=V(cam.location);d=V(tg)-a
        for o in s.cl:
            q=V(o.location)-a;f=clamp(q.dot(d)/d.length_squared);h=(q-d*f).length;z=o.scale[0];o.scale=(max(.001,z*clamp((h-1.5*z)/(1.1*z))),)*3
    def boat(s,p,t,sc=.17,rz=0):s.pb.matrix_basis=M.Translation(p)@Rz(rz+.12*math.sin(t*2.1))@Euler((.06*math.sin(t*3.1),.10*math.sin(t*2.6),0)).to_matrix().to_4x4()@M.Scale(sc,4)
    def bagat(s,P,i=0,off=(0,0,0)):s.bag.location=(P.hand[i].e.matrix_basis@V((0,.05,-.08)))+V(off)
    def frame(s,sh,t,d,cam):
        u=t/d;J=s.J;bl=lambda *a:max([0]+[max(0,1-abs(t-x)/.10) for x in a]);JN=('base','near','far','trees','canopy','clr');day=lambda tg,k=(1.6,-2.2,2.6),e=70,r=(-1.6,2.2,2.8),**q:s.mood('#BFE0C4',.95,(.45,-.35,1),5.,'#FFE6A8',k,e*2.,'#FFF0D0',r,170,'#BFE8C8',tg,**q)
        if sh in('a01','a02'):
            vis('J','seat','belt','cl');s.mood('#7FA9BD',.9,(.5,-.6,1),2.6,'#FFE9CF',(2.2,-2.6,2.2),150,'#FFF2DE',(-2,2.4,.3),160,'#9AD4F0',(0,0,1));sk=.012*math.sin(t*31)
            a=(.66+.03*math.sin(t*13),-.05,.66)
            s.seat.location=(0,0,0);s.sit(J,(0,0,0),0,t,lean=-.04+.02*math.sin(t*9),head=(.10+.05*math.sin(t*5),.15*math.sin(t*2.3),.08*math.sin(t*3)),L=((.25,-.16,.72),(0,-.9,-.35),(0,0,-1),dict(curl=1.1,thumb=.8)),R=((-.25,-.16,.72),(0,-.9,-.35),(0,0,-1),dict(curl=1.1,thumb=.8)),F=((-.13,-.55+.05*math.sin(t*7),.20),(.14,-.50+.05*math.sin(t*8+1),.24)),breath=math.sin(t*6))
            J.hr.pose((.12*math.sin(t*6),.25,1),t,.035,-.035)
            if sh=='a01':J.face(up=1,brow=.9,sad=.6,open=.55,smile=-.3,blink=0,gaze=(0,-3,-1));s.clouds((-9,9,-6,9,-13,9),(0,0,7.5),t,1.25,2.9);aim(cam,mix((1.5,-3.5,4.7),(.5,-3.1,2.3),ease(u)),mix((0,-.1,.75),(0,-.1,.95),u),roll=mix(-.55,.25,ease(u)),lens=40)
            else:J.face(up=.8,brow=.8,sad=.8,open=.15,smile=-.4,blink=max(bl(.5),ease((t-1.2)/.15)*(1-ease((t-1.9)/.2))),gaze=(.3,-3,.4));s.clouds((-9,9,-5,10,-13,9),(0,0,7.5),t+3,1.25,2.9);aim(cam,mix((.45,-1.75,1.42),(-.35,-2.15,1.05),ease(u)),mix((0,-.05,1.15),(0,-.10,.80),ease(u)),roll=mix(.2,-.12,u),lens=44)
        elif sh in('a03','a06','a07','a08'):
            vis('plane','cl',*(['bolt'] if sh=='a07' and (.05<t<.22 or .34<t<.55) else []),*(['seat'] if sh=='a08' else []));[setattr(p,'rotation_euler',(0,t*40+i,0)) for i,p in enumerate(s.prop)]
            for o in(s.pF,s.pB):o.matrix_basis=M.Identity(4)
            if sh=='a03':s.mood('#8CC4DC',1.,(.8,-.5,.7),3.2,'#FFDFA8');s.clouds((-14,14,-16,18,-7,3),(0,5,0),t,1.6,2.6);b=Euler((.02,.05*math.sin(t),0)).to_matrix().to_4x4();s.pF.matrix_basis=s.pB.matrix_basis=b;aim(cam,mix((5.2,-7.4,2.6),(3.4,-8.6,1.5),ease(u)),(0,-.2,.05),lens=33)
            elif sh=='a06':s.mood('#39505E',.55,(.3,-.5,1),.8,'#AFC6D8',(3,-6,4),260,'#9FC4D8',(-4,3,3),300,'#6FA0C8',(0,0,0));s.clouds((-9,9,-14,14,-6,6),(0,8,0),t+2,1.9,2.9);k=.05*math.sin(t*17);s.pF.matrix_basis=s.pB.matrix_basis=M.Translation((0,0,k))@Euler((.05*math.sin(t*5),.16*math.sin(t*4),0)).to_matrix().to_4x4();aim(cam,mix((-4.6,-8.6,.9),(-3.8,-7.6,-.5),u),(0,-.4,.0),roll=.1*math.sin(t*3),lens=32)
            elif sh=='a07':f=1 if (.05<t<.22 or .34<t<.55) else 0;s.mood('#DDF0FF' if f else '#2A3B47',1.3 if f else .5,(.1,.2,1),3.5 if f else .6,'#D8EEFF',(2,-6,4),420 if f else 150,'#CFE8FF');s.clouds((-9,9,-14,14,-6,6),(0,8,0),t+6,1.9,2.9);s.bolt.location=(1.2,-1.35,.05);s.pF.matrix_basis=s.pB.matrix_basis=Euler((.0,-.2+.1*math.sin(t*20)*f,0)).to_matrix().to_4x4();aim(cam,(4.8,-7.0,2.4),(.3,-.5,.8),lens=31)
            else:
                f=ease(t/1.9)*1.;s.mood('#4F6B7B',.7,(.3,-.5,1),1.3,'#DCE8F0',(3,-5,5),420,'#E4F0F6',(-4,3,1),300,'#7FB4D8',(0,0,-1));s.clouds((-9,9,-9,12,-12,7),(0,0,5),t,1.7,3.4)
                s.pF.matrix_basis=M.Translation((-.5*f,-1.7*f,-1.3*f*f))@Euler((.55*f,-.5*f,-.2*f)).to_matrix().to_4x4();s.pB.matrix_basis=M.Translation((.6*f,1.5*f,-.5*f))@Euler((-.75*f,.6*f,.3*f)).to_matrix().to_4x4();s.seat.matrix_basis=M.Translation((.1+.4*t,-.1-.25*t,-.3-1.0*t*t*.55))@Euler((t*1.9,t*1.2,.4)).to_matrix().to_4x4()@M.Scale(.42,4)
                aim(cam,mix((5.6,-4.2,2.4),(4.9,-3.9,1.5),u),mix((0,-.9,-.1),(.2,-.9,-1.0),ease(u)),roll=.08*math.sin(t*6),lens=23)
        elif sh in('a04','a05'):
            vis('J','mom','seat','rows','cabin',*(['gift'] if sh=='a05' else []));s.mood('#CFE3E8',.55,(-1,-.3,.5),1.5,'#FFE9C8',(1.5,-2.2,1.9),38,'#FFF0DC',(-.45,-.4,1.3),9,'#BFE6FF',(.2,0,1));s.seat.location=(.27,0,0);Jx=(-.27,0,0);q=ease((t-.9)/.5)
            hs=lambda y:dict(L=((.10,-.30,.66),(-.3,-.9,-.1),(0,0,-1),dict(curl=.5)),R=((-.10,-.30,.66),(.3,-.9,-.1),(0,0,-1),dict(curl=.5)))
            if sh=='a04':
                s.sit(J,Jx,0,t,head=(.0,mix(-.75,.12,q),.05),breath=math.sin(t*2),**hs(0));J.face(smile=.9,brow=.3,up=.2,blink=bl(.95,1.9),gaze=(-2,-1.2,1.2) if q<.4 else (.1,-2.6,1.2));s.sit(s.mom,(.27,0,0),0,t,head=(.25,-.1,0),breath=math.sin(t*1.8),**hs(0));s.mom.face(blink=.6,smile=.3)
                aim(cam,mix((.35,-2.0,1.28),(.12,-1.55,1.24),ease(u)),(-.24,0,1.14),lens=46)
            else:
                g=(0,-.34,.80+.03*math.sin(t*4));s.gift.location=g;s.gift.rotation_euler=(0,0,.15*math.sin(t*3))
                s.sit(J,Jx,0,t,head=(.12,.42,.10),breath=math.sin(t*2),L=((.155,-.33,.78),(.7,-.4,.1),(.3,0,1),dict(curl=.5)),R=((-.10,-.30,.66),(.3,-.9,-.1),(0,0,-1),dict(curl=.5)));J.face(smile=1,brow=.6,up=.5,blink=bl(1.5),gaze=g);s.sit(s.mom,(.27,0,0),0,t,head=(.08,-.45,-.08),breath=math.sin(t*1.8),R=((-.155,-.33,.78),(-.7,-.4,.1),(-.3,0,1),dict(curl=.5)),L=((.10,-.30,.66),(-.3,-.9,-.1),(0,0,-1),dict(curl=.5)));s.mom.face(smile=1,blink=bl(.8),gaze=J.Mh.translation)
                aim(cam,mix((.10,-2.35,1.28),(.04,-2.0,1.22),ease(u)),(0,0,1.02),lens=40)
            J.hr.pose(t=t);s.mom.hr.pose(t=t)
        elif sh=='a09':
            vis('J','litter');s.mood('#8FB79A',.5,(-.4,-1,.7),1.8,'#FFEBB8',(1.0,-1.8,2.6),30,'#FFF3D6',(-1.2,-.6,.8),22,'#A8E0C0',(0,0,1.5));q=ease((t-.45)/.35)*(1-.8*bl(1.0))
            s.stand(J,(0,0,0),0,head=(0,mix(.35,-.05,ease((t-.6)/.9)),.05),breath=math.sin(t*3),L=((.30,-.10,1.32),(.2,-.2,1),(0,-1,0),dict(curl=.5)));J.hr.pose((.0,.25,-.35),t,0,.16);J.face(blink=1-q,up=.3*q,sad=.7,brow=.3,smile=-.2,open=.13*q,gaze=(.05,-3,1.9) if q>.3 else None);aim(cam,mix((.10,-1.05,1.56),(.0,-1.45,1.50),ease(u)),(0,0,1.47),roll=mix(1.25,1.02,ease(u)),lens=46)
        elif sh in('a10','a11','a12'):
            vis('J','seat',*JN);s.banks(-.55,t);day((0,0,1));s.seat.matrix_basis=M.Translation((.15,1.0,.0))@Euler((.10,.12,.5)).to_matrix().to_4x4()
            if sh=='a10':s.stand(J,(-.1,-.1,-.02),0,head=(-.25,.5*math.sin(t*2.2),0),breath=math.sin(t*3));J.hr.pose(t=t);J.face(up=.7,brow=.6,sad=.5,gaze=(1,-3,4));aim(cam,mix((.2,-4.6,.75),(.1,-5.2,1.15),ease(u)),mix((0,0,2.5),(0,0,1.85),ease(u)),lens=26)
            elif sh=='a11':
                y=mix(.15,-.55,ease(t/d));r=(.0,y,-.02);s.stand(J,r,0,lean=.10,side=.06*math.sin(t*4),head=(.10,.08*math.sin(t*3),.08),feet=walkfeet(r,0,t*4.2,.13),R=((-.06,-.18,1.12),(.9,-.15,.35),(0,1,0),dict(curl=.5)),L=((.10,-.20,1.06),(-.95,-.1,.15),(0,1,0),dict(curl=.55)),breath=math.sin(t*4));J.hr.pose(t=t,fl=.006);J.face(sad=.9,frown=.3,smile=-.4,blink=bl(.5,1.4),gaze=(0,-3,1.0));aim(cam,mix((.45,-3.6,1.35),(.25,-3.2,1.38),u),(0,y*.8,1.18),lens=40)
            else:s.stand(J,(-.25,-.35,-.02),0,head=(0,.9*math.sin(t*1.9),0),breath=math.sin(t*3));J.hr.pose(t=t,fl=.004);J.face(up=.5,sad=.8,smile=-.3);aim(cam,mix((.45,-3.3,2.0),(.15,-4.9,3.3),ease(u)),(-.05,.2,.9),lens=32)
        elif sh in('a13','a28'):
            vis('plane','cv');b=sh=='a28';s.mood('#A9D0DC',.8,(.5,-.4,.9),3.,'#FFE9BE');y=mix(4.5,-5,u) if not b else mix(-1.5,5,u);[setattr(p,'rotation_euler',(0,t*40+i,0)) for i,p in enumerate(s.prop)];m=M.Translation((.3 if not b else .6,y,3.3+(1.2*u if b else 0)))@Rz(0 if not b else pi)@Euler((0,.12*math.sin(t*2),0)).to_matrix().to_4x4()@M.Scale(.42,4);s.pF.matrix_basis=s.pB.matrix_basis=m
            aim(cam,(2.6,-6.5,7.2) if not b else (-1.8,-7.2,5.6),(0,mix(.5,-1.2,u),1.2) if not b else (.2,mix(0,4,u),2.2),lens=31)
        elif sh=='a14':
            vis('J','plane',*JN);s.banks(-.55,t);s.mood('#C4E6E2',1.,(.3,-.5,1),3.,'#FFE9B0',(-1.3,-2.5,1.0),330,'#FFF0D0',None,0,tgt=(0,0,1.6));wv=math.sin(t*9)*.16
            m=M.Translation((mix(-3.5,3.5,u),1.6,10.5))@Rz(pi/2)@M.Scale(.42,4);s.pF.matrix_basis=s.pB.matrix_basis=m
            s.stand(J,(0,0,-.02),pi*.92,lean=-.10,head=(-.45,.1*math.sin(t*2),0),L=((.30,-.05,1.78),(.2+wv,0,1),(0,-1,0),dict(curl=.1,spread=.2)),R=((-.30,-.05,1.78),(-.2+wv,0,1),(0,-1,0),dict(curl=.1,spread=.2)));J.hr.pose(t=t,fl=.006);J.face();aim(cam,mix((.5,-2.2,.55),(.25,-2.0,.45),u),(0,.35,2.35),lens=25)
        elif sh in('a15','a23'):
            e=sh=='a23';vis('J','bag','candy','water','foam','near','far','trees','base','clr');s.banks(-.55 if not e else .5,t);day((0,0,1.2),(.9,-2.0,2.4),45);q=ease((t-.5)/.5);Rt=((-.02,-.33,1.16),(.75,-.35,.35),(-.25,.35,1),dict(curl=.45,thumb=.5))
            s.stand(J,(0,0,0 if not e else -.1),0,lean=.05,head=(.42,-.03,.05),L=((.045,-.34,1.11),(-.8,-.3,.15),(.1,-.4,1),dict(curl=.55,thumb=.5)),R=((-.11,-.33,1.24),(.35,-.45,-.85) if e else (.8,-.35,.2),(.9,.2,.3) if e else (-.1,-.2,1),dict(curl=1.0 if e else .35,thumb=.7)),breath=math.sin(t*3));J.hr.pose(t=t,fl=.004)
            J.face(sad=.6+.3*e*q,brow=.3,smile=-.1-.5*e*q,blink=bl(1.6,.6),gaze=(-.02,-.38,1.15));c=V((-.01,-.43,1.19 if not e else 1.20));z0=-.1*e
            if not e:s.bag.matrix_basis=M.Translation(c+V((.0,0,z0)))@Euler((-.25,.12*math.sin(t*5),0)).to_matrix().to_4x4()
            else:s.bag.matrix_basis=M.Translation(c+V((0,0,z0+.05)))@Euler((-.3,2.35*q+.18*math.sin(t*16)*q,0)).to_matrix().to_4x4()
            for i,o in enumerate(s.cd):
                if not e:o.location=c+V(((i-2)*.024,(-.012 if i%2 else .014),.098+.012*(i==4)+.006*math.sin(t*5+i)));o.rotation_euler=(.3*i,.8-.5*i,i)
                elif i==1:f=clamp((t-1.0)/.30);o.location=c+V((.10,-.03,.0-.17*f*f));o.rotation_euler=(f*3,1,f*2)
                else:o.location=(0,0,-9)
            aim(cam,mix((.20,-1.70,1.62),(.10,-1.30,1.58),ease(u)),(0,-.16,1.28+z0),lens=46)
        elif sh=='a16':
            vis('J',*JN);s.banks(-.55,t);day((0,0,1.4),(-1.0,-2.2,2.2),55);q=ease((t-.75)/.3);s.stand(J,(0,0,0),0,head=(.05-.05*q,mix(-.25,.62,q),.10*q),L=(mix((.24,-.05,.9),(.215,-.01,1.40),q),mix((0,-.2,-1),(-.05,.25,1),q),mix((-1,0,0),(-.55,-.75,.1),q),dict(curl=.25,thumb=.2)),breath=math.sin(t*2)*(1-q));J.hr.pose(t=t,fl=.004);J.face(up=.9*q,brow=.7*q,blink=bl(.72,1.7),smile=.25*q,gaze=(2.5,-2.2,1.0) if q>.3 else (-1,-3,1));aim(cam,mix((.0,-1.95,1.50),(.12,-1.45,1.50),ease(u)),(.02,0,1.46),lens=46)
        elif sh in('a17','a29'):
            b=sh=='a29';w=.02 if not b else .16;vis('pb','water','foam',*JN);s.banks(w,t,.5);day((0,0,.2),(1.0,-1.6,1.6),45);y=mix(1.3,-.35,ease(u*.9+.1)) if not b else mix(1.6,-1.9,u);x=.03*math.sin(t*1.6);s.boat((x,y,-.095),t,.30,.1)
            if not b:aim(cam,mix((.50,-1.15,.55),(.24,-1.15,.36),ease(u)),mix((0,.9,.12),(0,-.1,0),ease(u)),lens=32)
            else:aim(cam,mix((.42,.55,.42),(.10,-3.9,1.15),ease(u)),(x*.5,mix(1.6,-1.3,u),mix(-.02,.35,ease(u))),lens=34)
        elif sh in('a18','a19'):
            vis('dad','kid','water','foam','pb',*JN);s.banks(.12,t,.5);s.mood('#FFE2B0',.55,(.5,-.5,.9),3.2,'#FFD28A',(1.4,-2.8,2.4),90,'#FFE3B0',(-1.6,2.2,2.6),90,'#FFF0C0',(0,0,.8));D_,K_=s.dad,s.kid;br=math.sin(t*2)
            if sh=='a18':
                g=.5+.5*math.sin(t*2.6);s.stand(D_,(-.52,.1,.0),.35,lean=.12,head=(.20,.25,.05),L=((.13,-.36,1.16+.02*g),(.4,-.9,.25),(-.3,.2,1),dict(curl=.15+.1*g,thumb=.2)),breath=br);D_.face(smile=.8,brow=.3*g,blink=bl(1.2),open=.14+.18*g*(t<2.2),gaze=K_.Mh.translation)
                s.stand(K_,(.50,.0,.0),-.45,head=(-.28,-.18,.06),breath=br);K_.face(smile=.9,up=.5,brow=.5,blink=bl(.7,2.0),gaze=D_.Mh.translation);s.boat((.0,1.2-.25*t,-.095),t,.28);aim(cam,mix((.15,-3.7,1.40),(.05,-3.2,1.34),ease(u)),(-.02,0,.98),lens=36)
            else:
                q=ease((t-.9)/.5);p=ease((t-1.7)/.5);s.stand(D_,(-.50,.1,.0),.25,lean=.30+.05*q,head=(.25,.15,0),L=(mix((.14,-.34,1.10),(.30,-.44,.74),q),mix((.4,-.9,.1),(.55,-.65,-.55),q),(-.3,.1,1),dict(curl=1.2,index=.02,thumb=.9)),breath=br);D_.face(smile=.6,open=.14+.2*abs(math.sin(t*6)),blink=bl(1.5),gaze=(0,mix(.2,-1.5,p),0))
                s.stand(K_,(.50,.05,.0),-.35,lean=.15*q,head=(.25*q,-.15-.15*q,0),breath=br);K_.face(smile=.9,up=.5,blink=bl(1.1,2.6),gaze=(0,mix(.2,-1.5,p),0));s.boat((.0,mix(.9,-1.9,ease(clamp((t-.3)/3.2))),-.095),t,.30);aim(cam,mix((.45,-3.3,1.70),(.25,-3.9,1.55),ease(u)),mix((0,-.1,.80),(0,-.6,.60),ease(u)),lens=35)
        elif sh=='a20':
            vis('model','pb');s.mood('#BFD9D2',.6,(.6,-.4,.9),2.8,'#FFE3B0',(1.2,-1.8,2.2),45,'#FFF0D8');f=ease(clamp((t-.1)/2.55))*.93*8;i=min(7,int(f));p=s.path[i].lerp(s.path[i+1],f-i);dr=s.path[i+1]-s.path[i];s.pb.matrix_basis=M.Translation((p.x,p.y,.032+.005*math.sin(t*6)))@Rz(math.atan2(dr.x,-dr.y))@M.Scale(.17,4);aim(cam,mix((.1,.15,2.1),(.25,-2.35,1.75),ease(u)),mix((-.08,.55,0),(.08,-.55,0),ease(u)),lens=38)
        elif sh in('a21','a22','a24'):
            w=.28 if sh=='a21' else mix(.45,2.1,ease(u)) if sh=='a22' else 1.1;vis('J','water','foam','pb',*JN);s.banks(w,t,.6)
            sp=.75 if sh!='a24' else .38;y=1.2-sp*t;x=.05*math.sin(t*2);r=(x,y,-.24);st=sh=='a24'
            s.stand(J,r,0,lean=.07+.16*st,side=.05*math.sin(t*4.5)*(1+st),head=(.10+.25*st,.06*math.sin(t*2),.05*math.sin(t*3)*(1+st)),feet=walkfeet(r,0,t*(5.2 if not st else 3.4),.19 if not st else .12),L=((.34,-.10+.08*math.sin(t*5),.98),(.5,-.3,-.7),(-.5,0,-1),dict(curl=.25)),R=((-.34,-.10-.08*math.sin(t*5),.98),(-.5,-.3,-.7),(.5,0,-1),dict(curl=.25)) if not st else ((-.10,-.20,1.05),(.9,-.1,.2),(0,1,0),dict(curl=.5)),breath=math.sin(t*4));J.hr.pose(t=t,fl=.01)
            if not st:J.face(up=.3,brow=.2,smile=.1,blink=bl(.8,1.9),gaze=(0,y-1.6,0));day((0,y,1.1),(1.4,y-2.6,2.2),65,(-1.5,y+2,2.6))
            else:J.face(sad=.9,smile=-.4,blink=.45+.5*bl(.7),gaze=(0,y-1.5,.3));s.mood('#4F7F96',.40,(-.4,.5,1),1.6,'#9CC8F0',(1.2,y-2.2,2.2),105,'#D3E6F6',(-1.4,y+1.8,2.4),90,'#7FC0F0',(0,y,1.1))
            s.boat((.02+.06*math.sin(t*1.3),y-1.05-(.0 if sh!='a22' else .3),-.095),t,.30)
            if sh=='a21':aim(cam,(.35,y-3.5,1.20),(0,y-.35,.78),lens=35)
            elif sh=='a22':aim(cam,mix((.3,y-4.4,2.0),(.2,y-5.6,4.6),ease(u)),(0,y-.2,.55),lens=32)
            else:aim(cam,mix((.25,y-2.5,1.35),(.15,y-2.2,1.32),u),(0,y,1.10),lens=42)
        elif sh in('a25','a26','a27'):
            w=2.4;jn=('base','near','far','trees','canopy');s.can.matrix_basis=M.Translation((w-.35,2.2 if sh=='a25' else 2.2,-.16+.01*math.sin(t*2)))@Rz(.18)@Euler((0,.03*math.sin(t*1.7),0)).to_matrix().to_4x4()
            s.banks(w,t,.6);Hm=M.Translation((w+2.6,3.9,.05))@Rz(-pi/2+.25);hx=lambda p:Hm@V(p)
            if sh=='a25':
                vis('J','water','foam','canoe','hut','pb',*jn);y=mix(-1.1,-.75,ease(u));r=(.45,y,-.26);q=ease((t-1.0)/.3);s.stand(J,r,pi*.93-.12,lean=.05,head=(mix(.25,-.05,q),-.1,0),feet=walkfeet(r,pi,t*3.4,.10*(1-q)),R=((.26,-.05,.95),(0,-.3,-1),(-1,0,0),dict(curl=.3)) if 0 else None,L=(mix((.26,-.05,.90),(.20,-.45,1.28),q),mix((0,-.3,-1),(-.05,-1,.2),q),mix((-1,0,0),(-.2,0,-1),q),dict(curl=.25)),breath=math.sin(t*4));J.hr.pose(t=t,fl=.006);J.face(up=q);s.boat((1.25,.6+.15*t,-.095),t,.30);day((1.5,1.5,.8),(0,-2.6,3),110,(3.5,6,3.5));aim(cam,mix((-.35,-4.1,1.75),(.35,-3.2,1.60),ease(u)),mix((1.25,1.0,.85),(1.75,1.8,.65),ease(u)),lens=30)
            elif sh=='a26':vis('water','foam','canoe','hut',*jn);day((w+2,3.5,1),(.5,1,3.4),150,(4.5,7.5,4));aim(cam,mix((.1,-.4,1.1),(.1,1.2,1.5),ease(u)),mix((w-.2,2.6,.4),(w+1.8,3.7,1.25),ease(u*1.3)),lens=32)
            else:
                vis('J','hut','water','canoe','lg0','lg1','lg2',*jn);day((w+1.4,3.5,1),(1.6,1.6,2.4),85,(2.5,6.5,3.2));Y=-pi/2+.25;b=hx((.25,-.62,0));b.z=.05;s.sit(J,b+V((0,0,.02)),Y,t,head=(-.18,mix(-.1,-.55,ease((t-.3)/.5)),0),K=((-.095,-.36,.50),(.095,-.36,.50)),F=((-.10,-.52,.13),(.10,-.50,.13)),L=((.12,-.32,.66),(-.3,-.9,-.1),(0,0,-1),dict(curl=.4)),R=((-.12,-.32,.66),(.3,-.9,-.1),(0,0,-1),dict(curl=.4)),breath=math.sin(t*3));J.hr.pose(t=t);J.face(up=.6,brow=.8,sad=.5,smile=.6*ease((t-.8)/.5),gaze=s.lg[0].Mh.translation)
                for i,(P,p0,p1) in enumerate(zip(s.lg,((-1.9,-3.0),(-1.0,-3.9),(-2.6,-2.2)),((-.62,-1.45),(.25,-2.9) if 0 else (-.95,-2.15),(-1.55,-1.25)))):
                    q=ease(t/(1.15+.15*i));l=hx((*mix(p0,p1,q),0));l.z=.02;dv=V(J.Mh.translation)-l;ya=math.atan2(dv.x,-dv.y);k=1-q;s.stand(P,l,ya,lean=.10+.12*(1-k)*(i==0),head=(.10,0,.04),feet=walkfeet(l,ya,t*7+i,.22*min(1,k*3),.05),L=(mix((.24,-.1,.95),(.16,-.45,1.10),q),mix((0,-.3,-1),(0,-1,.1),q),(-.3,0,1) if q>.5 else (-1,0,0),dict(curl=.25)) if i==0 else None);P.face(up=.7,brow=.8,sad=.3,open=.3*(i==0)*(t>.6),gaze=J.Mh.translation)
                aim(cam,mix(hx((1.9,-4.0,1.55)),hx((1.5,-3.5,1.45)),ease(u)),hx((-.30,-1.1,1.0)),lens=27)
        elif sh in('a30','a31'):
            vis('J','pb','water','foam',*JN);s.banks(.25,t,.5);day((0,0,1.3),(1.1,-2.4,2.2),60,(-1.4,1.8,2.5));e=sh=='a31';q=1 if e else ease((t-.1)/.6);wv=math.sin(t*10)*.18
            s.stand(J,(0,0,-.2),0,lean=.02,head=(.12 if not e else .0,.05*math.sin(t*2),.06+.04*math.sin(t*2.2)),L=((.07,-.40,1.10+.10*q),(-.55,-.75,.12),(0,-.1,1),dict(curl=.22,thumb=.2)),R=((-.13,-.38,1.08+.10*q),(.75,-.5,.10),(0,-.1,1),dict(curl=.25,thumb=.2)) if not e else ((-.30,-.16,1.42),(-.15+wv,-.1,1),(.1,-1,.1),dict(curl=.1,thumb=.1,spread=.2)),breath=math.sin(t*2));J.hr.pose(t=t,fl=.006)
            b=(J.hand[1].e.matrix_basis@V((0,0,-.09)));s.pb.matrix_basis=M.Translation((b.x,b.y,b.z+.035))@Rz(1.15+.1*math.sin(t*2))@M.Scale(.19,4);J.face(smile=1,brow=.4,blink=bl(.5,1.3) if not e else bl(1.1),gaze=b if not e and t<1.1 else (0,-3,1.3),sad=.15)
            aim(cam,mix((.08,-1.75,1.34),(.05,-1.45,1.33),ease(u)) if not e else mix((.05,-1.9,1.32),(.0,-2.2,1.30),ease(u)),(0,-.12,1.15),lens=44 if not e else 40)
        if sh in('a01','a02','a03','a06','a07','a08'):s.clear(cam,(0,0,.7) if sh<'a03' else (0,0,0))
if __name__=='__main__':
    mode,out=sys.argv[1:3];want=sys.argv[3:] or [x[0] for x in S];os.makedirs(out,exist_ok=True);W=int(os.environ.get('W','324' if mode=='still' else '648'))
    sc=reset(W,W*16//9,int(os.environ.get('SPP','8' if mode=='still' else '6')),world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;cam=camera();cs=World()
    for n,b,e in S:
        if n not in want:continue
        F=range(math.ceil(b*FPS),math.ceil(e*FPS));t0=time.time()
        if mode=='still':F=[F[int(len(F)*q)] for q in map(float,os.environ.get('Q','.55').split(','))]
        for f in F:
            p=f'{out}/{n}_{f:05d}.jpg' if mode=='still' else f'{out}/{f:05d}.jpg'
            if mode!='still' and (f%int(os.environ.get('STEP','1')) or os.path.exists(p)):continue
            [cs.frame(n,f/FPS-b,e-b,cam) for _ in (0,1)];sc.render.filepath=p+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p+'.tmp.jpg',p)
        print('SHOT',n,len(F),round(time.time()-t0,1),flush=True)
