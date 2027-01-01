"""Ролик 11 «Почему небоскрёб чинили тайно по ночам» (Citicorp Center, 1978).  python film.py still|render OUT [план…]
Город: 1 единица = 10 м. Комнаты и люди — в метрах. Оранжевые только БОЛТЫ."""
import sys,os;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from kit import *
TOTAL=62.0
B=[('c01',0),('c02',2.02),('c03',4.92),('c04',7.88),('c05',10.66),('c06',12.86),('c07',16.08),('c08',17.8),('c09',19.94),('c10',22.14),('c11',23.64),('c12',25.94),('c13',27.55),('c14',28.76),('c15',30.1),('c16',33.02),('c17',34.7),('c18',35.63),('c19',37.65),('c20',39.28),('c21',41.28),('c22',43.3),('c23',45.15),('c24',47.13),('c25',48.9),('c26',49.94),('c27',52.0),('c28',54.82),('c29',57.74),('c30',60.42)]
S=shots(B,TOTAL);E=ease
def quads(fs,m,**k):
    """fs: [(центр, полуось u, полуось v)] одной сеткой"""
    bm=bmesh.new()
    for c,u,v in fs:c,u,v=V(c),V(u),V(v);bm.faces.new([bm.verts.new(p) for p in(c-u-v,c+u-v,c+u+v,c-u+v)])
    return frombm(bm,m,smooth=False,**k)
def boxes(L,m,**k):
    bm=bmesh.new()
    for c,s_ in L:bmesh.ops.create_cube(bm,size=1,matrix=T_(c)@M.Diagonal((*s_,1)))
    return frombm(bm,m,smooth=False,**k)
def emis(m,v):m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=v
class World(Base):
    def __init__(s):
        s.lights();R=random.Random(17);al=mat('#C9D0D3',.35,.5);met=mat('#8E999F',.4,.7);dk=mat('#1D262B',.5);wood=mat('#8E6A4C',.55,bump=('noise',14,.35),var=.12);wd2=mat('#64483A',.6,bump=('noise',16,.3));wh=mat('#F2F0E8',.6);steel=mat('#76838C',.5,.6,bump=('noise',18,.25),var=.08);org=mat(OR,.38,.2,emit=.35);skinm='#D9956F'
        # люди
        def diana():
            P=Person(skin='pale',hair='#5A3A26',eye='#4A7A5C',cloth='#3F7F7A',pants='#3E4E66',style='side',nose=.85,jaw=.34,width=.86,h=.96,face=(.96,1,1.0),brow=.75);h=mat('#5A3A26',.75,bump=('wave',38,.8,'X'));ball((.150,.085,.215),h,32,shape=lambda p:(p.x*(1+.10*max(0,-p.z)),p.y,p.z),par=P.head,loc=(0,.095,-.075))
            for sd in(-1,1):capsule((sd*.128,.015,.08),(sd*.138,.045,-.20),.034,h,.026,par=P.head)
            for sd in(-1,1):capsule((sd*.03,-.095,.47),(sd*.085,-.118,.425),.014,wh,.010,par=P.tor)
            return P
        def eng():
            P=Person(skin='light',hair='#3B332E',eye='#5B6E7E',cloth='#3A4756',pants='#2E3843',knit=False,style='side',glasses=True,nose=1.2,jaw=.22,width=1.06,face=(1.02,1,1.02));box((.085,.010,.26),wh,par=P.tor,loc=(0,-.117,.335),rot=(-.05,0,0),bev=.003);box((.042,.012,.25),mat('#7A2F48',.6),par=P.tor,loc=(0,-.124,.32),rot=(-.06,0,0),bev=.004)
            for sd in(-1,1):box((.055,.014,.25),mat('#313D4A',.75),par=P.tor,loc=(sd*.066,-.124,.33),rot=(-.06,0,sd*-.10),bev=.004)
            return P
        def o1():
            P=Person(skin='warm',hair='#1E1715',eye='#4A3A2A',cloth='#B9C7B4',pants='#4A4A46',knit=False,style='short',nose=1.05,jaw=.12,width=1.12,face=(1.06,1,.96),brow=1.3);box((.045,.012,.26),mat('#3A5A78',.6),par=P.tor,loc=(0,-.126,.30),rot=(-.06,0,0),bev=.004);return P
        def o2():
            P=Person(skin='pale',hair='#B98A52',eye='#4A7AA0',cloth='#8E5A74',pants='#3A3E4E',knit=True,style='side',nose=.9,jaw=.4,width=.90,h=.97);h=mat('#B98A52',.75,bump=('wave',38,.8,'X'));ball((.152,.10,.14),h,28,par=P.head,loc=(0,.085,-.02));return P
        def weld():
            P=Person(skin='light',hair='#4A3426',eye='#4C6E8A',cloth='#4E6A86',pants='#3E5064',knit=False,cap='#39454E',nose=1.3,jaw=.15,width=1.16,beard='#4A3426');s.msk=empty(P.head,(0,-.03,.10));k=empty(s.msk,(0,.03,-.10));g=mat('#39454E',.45);q=loft([(-.20,.10,.10),(-.08,.150,.165),(.06,.160,.175),(.13,.13,.14)],g,par=k,loc=(0,-.045,0),cap=False);bm=bmesh.new();bm.from_mesh(q.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.y>-.02],context='VERTS');bm.to_mesh(q.data);q.modifiers.new('s','SOLIDIFY').thickness=.01;box((.155,.03,.065),mat('#101A1E',.08),par=k,loc=(0,-.212,.035),bev=.01)
            ap=mat('#8A6E4E',.85,bump=('noise',16,.4));box((.30,.02,.62),ap,par=P.tor,loc=(0,-.145,.06),rot=(.02,0,0),bev=.01)
            for i in(0,1):paint(P.hand[i].e,mat('#A08058',.85));P.arm[i][2].data.materials[0]=mat('#A08058',.85);P.arm[i][2].scale=(1.3,)*3
            return P
        s.H=grp('H',diana);s.N=grp('N',eng);s.O1=grp('O1',o1);s.O2=grp('O2',o2);s.W1=grp('W1',weld);people(H=s.H,N=s.N,O1=s.O1,O2=s.O2,W1=s.W1)
        # ---------- город (1 = 10 м)
        s.lit=mat('#FFD890',.5,emit=2.0);s.lit.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.07,.13,.17,1);s.gls=mat('#34505F',.18,.3)
        def tower(par,lights=True,seed=1):
            r=random.Random(seed);W=4.8;box((W,W,21.6),al,par=par,loc=(0,0,14.3),bev=.03)
            box((1.5,1.5,3.6),mat('#9AA4A8',.5),par=par,loc=(0,0,1.8),bev=.03)
            for a in range(4):box((.78,.78,3.9),mat('#DDE2E4',.35,.3),par=par,loc=((W/2-.37)*(a==0)-(W/2-.37)*(a==1),(W/2-.37)*(a==2)-(W/2-.37)*(a==3),1.9),bev=.03)
            bm=bmesh.new();v=[bm.verts.new(p) for p in((-W/2,-W/2,25.1),(W/2,-W/2,25.1),(W/2,W/2,25.1),(-W/2,W/2,25.1),(-W/2,W/2,28.4),(W/2,W/2,28.4))];[bm.faces.new([v[i] for i in f]) for f in((0,1,5,4),(1,2,5),(0,4,3),(3,4,5,2),(0,3,2,1))];frombm(bm,al,smooth=False,par=par)
            A,Bq=[],[]
            for k in range(46):
                z=3.95+.455*k
                for f in range(4):
                    d=V(((1,0,0),(0,1,0),(-1,0,0),(0,-1,0))[f]);u=V((-d.y,d.x,0))
                    for j in range(8):
                        c=d*(W/2+.012)+u*(-2.07+.592*j)+V((0,0,z));(A if lights and r.random()<.42 else Bq).append((c,u*.272,V((0,0,.125))))
            if A:quads(A,s.lit,par=par)
            quads(Bq,s.gls,par=par)
        s.tw=grp('tower',lambda:empty());grp('tower',lambda:tower(s.tw))
        def city():
            r=random.Random(5);cm=[mat(c,.85,var=.08,bump=('noise',2,.3)) for c in('#7E6A5E','#8C8478','#6A7278','#94806A','#5E666E')];bl=[[] for _ in cm];A,Bq=[],[]
            for i in range(-9,10):
                for j in range(-7,13):
                    x,y=i*5.6+(.8 if j%2 else 0),j*5.4
                    if abs(x)<5.2 and -14<y<5.2:continue
                    if y<-10 and abs(x)<9:continue
                    w,d=r.uniform(2.8,4.4),r.uniform(2.8,4.2);h=r.uniform(4,15)*(1 if abs(x)+abs(y)>14 else .7);k=r.randrange(5);bl[k].append(((x,y,h/2),(w,d,h)))
                    if r.random()<.5:bl[k].append(((x,y,h+.5),(w*.45,d*.45,1.0)))
                    for f,(n,e_) in enumerate((((0,-1,0),w),((1 if x<0 else -1,0,0),d))):
                        n=V(n);u=V((-n.y,n.x,0));o=V((x,y,0))+n*((d if f==0 else w)/2+.012);nx=int(e_/.55)
                        for a in range(nx):
                            for b in range(int(h/.62)):
                                c=o+u*((a-(nx-1)/2)*.52)+V((0,0,.55+.62*b));(A if r.random()<.26 else Bq).append((c,u*.15,V((0,0,.19))))
            for L,m in zip(bl,cm):boxes(L,m)
            quads(A,s.lit);quads(Bq,s.gls);box((160,160,.1),mat('#3A4044',.8,bump=('noise',3,.3),var=.1),loc=(0,10,-.05),bev=0);box((13,13,.06),mat('#9A968C',.8),loc=(0,0,.01),bev=0)
            quads([((-6+1.2*i,-9.1,.02),(.3,0,0),(0,.04,0)) for i in range(40)]+[((-30+1.2*i,-9.1,.02),(.3,0,0),(0,.04,0)) for i in range(20)],mat('#E8D88A',.7))
        grp('city',city)
        def car(c):
            e=empty();m=mat(c,.35,.1);box((.46,.19,.085),m,par=e,loc=(0,0,.075),bev=.025);box((.25,.17,.075),dk,par=e,loc=(-.02,0,.145),bev=.025);box((.20,.165,.02),m,par=e,loc=(-.02,0,.185),bev=.008);[cyl(.042,.03,dk,par=e,loc=(x,y,.042),rot=(YH,0,0),bev=.004) for x in(-.14,.14) for y in(-.09,.09)];return e
        s.cars=grp('cars',lambda:[car(c) for c in('#E8C23A','#E8C23A','#5E7E9A','#E8C23A','#8A3A44','#D9DDDA')])
        s.mini=grp('mini',lambda:[(lambda e,c:(capsule((0,0,.045),(0,0,.115),.026,mat(c,.8),.020,par=e),ball((.019,.019,.022),mat(skinm,.6),12,par=e,loc=(0,0,.160)),[capsule((sd*.011,0,.05),(sd*.013,0,.008),.010,mat('#2E3843',.8),par=e) for sd in(-1,1)],e)[-1])(empty(),c) for c in('#3F7F7A','#7A3A56','#4E6A86','#B9A25A','#5E5A74','#3A4756','#8A9A6A','#7E5A44','#C9CDC8','#4A7A5C','#6E4A6A','#34505F')])
        s.rain=grp('rain',lambda:[capsule((0,0,0),(.05,0,-.9),.006,mat('#CFE6F2',.3,emit=.5,alpha=.45)) for _ in range(150)])
        # ---------- модель на столе
        s.mod=grp('model',lambda:(lambda e:(tower(e,False,2),e)[-1])(empty()));s.mbase=grp('model',lambda:(box((.34,.34,.02),wood,bev=.004)))
        s.wnd=grp('wind',lambda:[tube([(0,0,0)]*7,.0042,mat('#E6FAFF',.5,emit=1.2,alpha=.65)) for _ in range(14)])
        # ---------- комнаты
        def shell(w1,w2,fl):
            a,b=mat(w1,.9),mat(w2,.85);box((7,.1,4.6),a,loc=(0,2.3,2.3),bev=0);[box((.1,7,4.6),a,loc=(x,-1,2.3),bev=0) for x in(-3,3)];box((7,8,.1),mat(fl,.6,bump=('wave',3,.2,'X'),var=.08),loc=(0,-1,-.05),bev=0);box((7,.06,.9),b,loc=(0,2.25,.45),bev=0)
        def desk():box((1.9,.75,.05),wood,loc=(0,-.62,.785),bev=.012);[box((.5,.62,.74),wd2,loc=(x,-.60,.38),bev=.015) for x in(-.66,.66)]
        grp('desk',desk);s.pap=grp('desk',lambda:[box((.24,.32,.004),wh,loc=(x,y,.813+.003*i),rot=(0,0,a),bev=.001) for i,(x,y,a) in enumerate(((-.10,-.72,.05),(.30,-.68,-.25),(-.48,-.58,.3)))]);s.pen=grp('desk',lambda:capsule((0,0,0),(0,0,.14),.005,mat('#C9A93A',.5)))
        ln=mat('#3A4A56',.8);grp('desk',lambda:[box((.16,.004,.003),ln,loc=(-.10,-.61-.028*i,.816),rot=(0,0,.05),bev=0) for i in range(5)])
        def roomH():
            shell('#B5A88E','#8E7A62','#7A5E46')
            for z in(1.5,1.95,2.4):box((1.9,.28,.04),wood,loc=(-1.0,2.1,z),bev=.006)
            r=random.Random(3)
            for z in(1.52,1.97):
                x=-1.88
                while x<-.12:w=r.uniform(.035,.07);h=r.uniform(.24,.33);box((w,.2,h),mat(r.choice(('#7A3A44','#3F6E7A','#C2A25A','#5E7A52','#4A4E6E','#D9D0BA')),.7),loc=(x,2.08,z+h/2),bev=.004);x+=w+.004
            box((1.0,.03,1.25),mat('#2E5A78',.8),loc=(1.05,2.22,1.85),bev=.004);w=mat('#DCEBF2',.8);[tube(p,.006,w,nurbs=False) for p in([(.80,2.2,1.55),(.80,2.2,2.25),(1.3,2.2,2.38),(1.3,2.2,1.55),(.80,2.2,1.55)],[(.84,2.2,1.55),(.84,2.2,1.33)],[(1.05,2.2,1.55),(1.05,2.2,1.33)],[(1.26,2.2,1.55),(1.26,2.2,1.33)],[(.80,2.2,1.55),(1.05,2.2,1.72),(1.3,2.2,1.55)],[(.80,2.2,1.82),(1.05,2.2,1.99),(1.3,2.2,1.82)])]
        grp('roomH',roomH)
        def lamp():cyl(.08,.02,dk,loc=(-.72,-.50,.82));tube([(-.72,-.50,.82),(-.76,-.46,1.05),(-.62,-.54,1.20)],.010,dk);loft([(0,.03,.03),(-.07,.075,.075),(-.10,.085,.085)],mat('#3F7F7A',.4),loc=(-.60,-.55,1.22),rot=(0,-.25,0),cap=False).modifiers.new('s','SOLIDIFY').thickness=.006;ball(.035,s.lit,16,loc=(-.60,-.55,1.155));light('POINT',(-.58,-.56,1.10),(0,0,0),9,'#FFD9A0',.06)
        grp('lamp',lamp)
        def roomE():
            shell('#8FA0A8','#6E7E88','#5E5A56')
            for x in(-1.3,.35):box((1.5,.03,1.5),dk,loc=(x,2.235,1.75),bev=.01);[box((.05,.08,1.5),wh,loc=(x+a,2.2,1.75),bev=.005) for a in(-.74,0,.74)];[box((1.53,.08,.05),wh,loc=(x,2.2,1.75+a),bev=.005) for a in(-.74,.74)]
            box((.75,.35,1.5),met,loc=(2.1,2.0,.75),bev=.02);[box((.64,.02,.30),mat('#7E8B92',.45,.5),loc=(2.1,1.82,.3+.42*i),bev=.01) for i in range(3)]
        grp('roomE',roomE);s.pD=mat('#CFE6F2',.5,emit=1.5);grp('paneD',lambda:[box((1.42,.02,1.42),s.pD,loc=(x,2.215,1.75),bev=0) for x in(-1.3,.35)]);s.pN=mat('#1E3550',.5,emit=.55)
        def pn():
            r=random.Random(6);[box((1.42,.02,1.42),s.pN,loc=(x,2.215,1.75),bev=0) for x in(-1.3,.35)];bb=[((x0+.02+.2*i,2.20,1.06+h/2),(.17,.01,h)) for x0 in(-1.95,-.30) for i in range(7) for h in[r.uniform(.25,.85)]];boxes(bb,mat('#0E1A28',.8));quads([((c[0]-.05+.05*a,2.19,1.1+.07*b),(.013,0,0),(0,0,.018)) for c,z in bb for a in range(3) for b in range(int(z[2]/.07)-1) if r.random()<.35],s.lit)
        grp('paneN',pn);s.phone=grp('phone',lambda:(lambda e:(capsule((0,0,-.085),(0,0,.085),.016,dk,par=e),ball((.03,.03,.024),dk,16,par=e,loc=(0,-.02,.092)),ball((.03,.03,.024),dk,16,par=e,loc=(0,-.02,-.092)),e)[-1])(empty()));grp('phone',lambda:(box((.2,.2,.07),dk,loc=(.62,-.55,.85),bev=.02),tube([(.60,-.50,.86),(.50,-.40,.95),(.35,-.25,1.1),(.20,-.1,1.25)],.006,dk)))
        s.calc=grp('calc',lambda:(box((.15,.21,.03),mat('#C4C8BE',.5),loc=(.24,-.72,.825),rot=(.06,0,-.1),bev=.008),box((.12,.05,.008),mat('#12342A',.3,emit=.3),loc=(.247,-.655,.845),rot=(.06,0,-.1),bev=.002),[box((.024,.022,.01),dk,loc=(.19+.035*i+.005*j,-.70-.032*j,.843),rot=(.06,0,-.1),bev=.003) for i in range(4) for j in range(4)]))
        # ---------- узел: балки, болты, сварка
        def ibeam(par,ln,c,rot):
            e=empty(par,c,rot);box((ln,.30,.045),steel,par=e,loc=(0,0,.24),bev=.006);box((ln,.30,.045),steel,par=e,loc=(0,0,-.24),bev=.006);box((ln,.05,.46),steel,par=e,bev=.004);return e
        s.jt=grp('joint',lambda:empty(None,(0,0,0),(0,-.62,0)));s.b1=grp('joint',lambda:ibeam(s.jt,2.6,(-1.31,0,0),(0,0,0)));s.b2=grp('joint',lambda:ibeam(s.jt,2.6,(1.31,0,0),(0,0,0)))
        grp('bolts',lambda:box((.86,.03,.40),mat('#9AA6AC',.4,.6),par=s.jt,loc=(0,-.045,0),bev=.006));s.bo=grp('bolts',lambda:[(lambda e:(cyl(.048,.05,org,seg=6,par=e,rot=(YH,0,0),bev=.006),cyl(.060,.012,met,par=e,loc=(0,.026,0),rot=(YH,0,0)),e)[-1])(empty(s.jt,(x,-.09,z))) for x in(-.33,-.12,.12,.33) for z in(-.12,.12)])
        s.bead=grp('weldb',lambda:[ball((.020,.022,.016),mat('#FFE9B0',.4,emit=2.2),12,par=s.jt,loc=(0,-.03-.125*(abs(z)>.21),z)) for z in[-.25+.02*i for i in range(26)]]);s.pl=grp('plate',lambda:box((1.12,.07,.44),mat('#A9B7C0',.35,.7,bump=('noise',20,.2)),par=s.jt,bev=.012))
        s.sp=grp('spark',lambda:[ball(1,mat('#FFF2C0',.5,emit=9),8) for _ in range(90)]);s.fl=grp('spark',lambda:ball(1,mat('#F2FAFF',.5,emit=22),16));s.fll=grp('spark',lambda:light('POINT',(0,-.3,0),(0,0,0),30,'#CFE6FF',.03))
        s.coin=grp('coin',lambda:[cyl(.16,.045,mat('#E8C04A',.35,.35),loc=(x,0,.0225+.047*i),bev=.008) for x,n in((-.42,13),(.42,5)) for i in range(n)]);grp('coin',lambda:(box((12,9,.05),mat('#35606A',.6),loc=(0,.5,-.025),bev=0),box((.34,.05,.24),steel,loc=(-.58,-.35,.12),bev=.005),box((.34,.05,.24),steel,loc=(-.235,-.35,.12),bev=.005),[ball((.016,.02,.014),mat('#FFE9B0',.4,emit=1.6),10,loc=(-.408,-.38,.02+.022*i)) for i in range(10)],[(cyl(.055,.045,org,seg=6,loc=(x,-.38,.03),bev=.006),cyl(.026,.16,met,loc=(x,-.38,.12))) for x in(.28,.42,.56)]))
        # ---------- ночной этаж: вскрытая стена
        def site():
            shell('#9AA29E','#7A827E','#5A5650');box((2.3,.05,1.9),mat('#3A3430',.95,bump=('noise',8,.5)),loc=(.25,2.24,1.25),bev=.01);box((.10,.12,1.9),wood,loc=(-.9,2.2,1.25));box((.10,.12,1.9),wood,loc=(1.4,2.2,1.25));e=empty(None,(.25,1.98,1.20),(0,-.62,0));box((2.5,.05,.42),steel,par=e,bev=.005);[box((2.5,.24,.04),steel,par=e,loc=(0,0,z),bev=.005) for z in(-.22,.22)];box((.66,.03,.34),mat('#9AA6AC',.4,.6),par=e,loc=(0,-.04,0),bev=.005);[cyl(.036,.045,org,seg=6,par=e,loc=(x,-.075,z),rot=(YH,0,0),bev=.005) for x in(-.24,-.08,.08,.24) for z in(-.10,.10)]
            box((1.1,.5,.05),wood,loc=(1.9,1.2,.75),bev=.01);[box((.05,.05,.74),wd2,loc=(1.9+a,1.2+b,.37)) for a in(-.5,.5) for b in(-.2,.2)];box((.34,.30,.26),mat('#5E6E70',.5),loc=(1.85,1.2,.91),bev=.02);cyl(.10,.62,mat('#3A6EA5',.4,.3),loc=(-1.55,1.7,.31),bev=.04);cyl(.10,.62,mat('#8E999F',.4,.5),loc=(-1.80,1.7,.31),bev=.04)
        grp('site',site);s.torch=grp('torch',lambda:(lambda e:(capsule((0,0,0),(0,0,.16),.016,dk,par=e),capsule((0,0,.16),(0,-.05,.25),.008,met,par=e),e)[-1])(empty()));s.cse=grp('case',lambda:(lambda e:(box((.34,.14,.22),mat('#3F5A4A',.5),par=e,bev=.015),torus(.05,.010,dk,par=e,loc=(0,0,.12),rot=(YH,0,0)),e)[-1])(empty()))
        # офис днём
        def offd():
            for x in(-.85,.95):box((1.2,.6,.05),wood,loc=(x,.1,.785),bev=.01);box((1.1,.5,.74),wd2,loc=(x,.14,.38),bev=.01);box((.34,.30,.12),mat('#AEB6B0',.5),loc=(x,.0,.87),bev=.02);box((.30,.02,.16),wh,loc=(x,.08,.98),rot=(-.2,0,0),bev=.002);box((.12,.16,.06),wh,loc=(x+.38,.05,.84),bev=.002)
            e=empty(None,(0.05,1.6,0));cyl(.14,.3,mat('#8A5A44',.7),.17,par=e,loc=(0,0,.15));[capsule((0,0,.3),(.30*math.cos(a),.30*math.sin(a),.75+.1*(i%3)),.03,mat('#4E8A4A',.7),.008,par=e) for i,a in enumerate([.8*k for k in range(8)])]
        grp('offd',offd)
        # улица в метрах
        def street():
            box((40,40,.1),mat('#565C60',.85,bump=('noise',4,.3),var=.1),loc=(0,8,-.05),bev=0);r=random.Random(4);bm=[mat(c,.85,bump=('noise',5,.3)) for c in('#8C7466','#7E8488','#9A8A72')];[box((3.6,4,12),bm[i%3],loc=(-9+3.7*i,13,6),bev=.03) for i in range(6)];quads([((-10.2+.9*i,10.98,1.6+1.5*j),(.28,0,0),(0,0,.45)) for i in range(23) for j in range(7)],s.gls);box((2.6,2.6,14),mat('#DDE2E4',.35,.3),loc=(2.4,6.5,7),bev=.05);[box((.9,.04,.02),mat('#E8E4D0',.7),loc=(-4+1.7*i,3.2,.005),bev=0) for i in range(6)]
        grp('street',street)
        # ---------- карта и ураган
        def mapp():
            box((14,14,.1),mat('#2C6E9A',.45,bump=('noise',4,.5),var=.10),loc=(0,0,-.05),bev=0);co=[(-.9,-5),(-1.0,-3.6),(-.5,-2.9),(-.75,-2.0),(-.35,-1.2),(-.1,-.5),(.35,.0),(.55,.35),(1.3,.55),(1.45,.95),(2.0,1.5),(2.3,2.3),(3.2,2.9),(3.9,3.9),(5,5)]
            for k,(c,z,o) in enumerate((('#E6D9B0',.05,.07),('#6E9A5A',.09,0))):
                bm=bmesh.new();f=bm.faces.new([bm.verts.new((x+o,y-o,z)) for x,y in co]+[bm.verts.new(p) for p in((5,7,z),(-7,7,z),(-7,-5,z))]);bmesh.ops.triangulate(bm,faces=[f]);frombm(bm,mat(c,.8,bump=('noise',5,.4),var=.12),smooth=False)
        grp('map',mapp);s.pin=grp('map',lambda:empty(None,(.18,.32,.09)));grp('map',lambda:tower(s.pin,False,3))
        cl=mat('#F6FAFB',.95,emit=.18)
        s.hu=grp('map',lambda:empty())
        def hur():
            r=random.Random(9);P=[]
            for a in range(4):
                for i in range(46):q=i/45;th=a*pi/2+q*4.4;rd=.16+1.05*q**1.15;z=.16*(1-q)+.03;k=(.155-.085*q)*r.uniform(.8,1.15);P.append(ball((k,k,k*.62),None,12,loc=(rd*math.cos(th)+r.gauss(0,.02),rd*math.sin(th)+r.gauss(0,.02),z)))
            for i in range(14):P.append(ball((.13,.13,.10),None,12,loc=(.21*math.cos(i*.449),.21*math.sin(i*.449),.16)))
            for p in P:p.data.materials.clear()
            o=remesh(P,cl,.022,5);o.parent=s.hu;return o
        grp('map',hur)
        # ---------- рентген башни
        def xr():
            e=empty();box((4.8,4.8,21.6),mat('#8FC8DC',.1,alpha=.13,emit=.08),par=e,loc=(0,0,14.3),bev=.03);[box((.7,.7,3.6),al,par=e,loc=p,bev=.02) for p in((2.05,0,1.8),(-2.05,0,1.8),(0,-2.05,1.8))];J=[]
            for k in range(6):
                z=3.6+3.6*k
                for f in(0,1):
                    g=(lambda x,z_,f=f:(x,-2.42,z_)) if f==0 else (lambda x,z_,f=f:(2.42,x,z_));tube([g(0,z),g(2.35,z+3.45)],.085,steel,nurbs=False,par=e);tube([g(0,z),g(-2.35,z+3.45)],.085,steel,nurbs=False,par=e);tube([g(-2.35,z+3.55),g(2.35,z+3.55)],.055,steel,nurbs=False,par=e)
                    for x,zz in((0,z+.05),(1.17,z+1.72),(-1.17,z+1.72),(2.25,z+3.3),(-2.25,z+3.3)):p=g(x,zz);a=ball(.21,org,16,par=e,loc=p);b=box((.56,.56,.42),mat('#DDF2F8',.3,.4,emit=.5),par=e,loc=p,bev=.05);J.append((a,b,zz))
            return e,J
        s.xr=grp('xr',xr)
        # газета
        def news():
            e=empty();p=mat('#EDE6D2',.85,bump=('noise',30,.2));box((1.5,.012,2.0),p,par=e,bev=.003);k=mat('#1E1E1E',.8);text('БАШНЯ',.30,k,font=FT,par=e,loc=(0,-.010,.78),rot=(YH,0,0));text('МОГЛА УПАСТЬ',.165,k,font=FT,par=e,loc=(0,-.010,.56),rot=(YH,0,0));box((.62,.004,.98),mat('#9FB2BA',.8),par=e,loc=(-.36,-.009,-.08),bev=0);g=mat('#3E4A50',.8);box((.20,.004,.62),g,par=e,loc=(-.36,-.013,.02),bev=0);[box((.03,.004,.16),g,par=e,loc=(-.36+x,-.013,-.36),bev=0) for x in(-.075,0,.075)];bm=bmesh.new();bm.faces.new([bm.verts.new(q) for q in((-.46,-.014,.33),(-.26,-.014,.33),(-.26,-.014,.43))]);frombm(bm,g,smooth=False,par=e)
            [box((.56 if i%5!=4 else .34,.004,.020),mat('#6E6A60',.9),par=e,loc=(.36-(0 if i%5!=4 else .11),-.009,.38-.062*i),bev=0) for i in range(17)];[box((1.30 if i!=3 else .8,.004,.020),mat('#6E6A60',.9),par=e,loc=(0 if i!=3 else -.25,-.009,-.66-.062*i),bev=0) for i in range(4)];return e
        s.nw=grp('news',news)
    # ---- свет
    def night(s,ws=.55,key=None,ke=0):emis(s.lit,2.6);s.mood('#1B2E4E',ws,(.5,-.6,.6),.55,'#9FC0F0',key,ke,'#BFD6FF',None,0)
    def day(s,sun=(-.6,-.55,.6),se=3.6,sc='#FFF0D4',w='#A9CDE0',ws=.65):emis(s.lit,.10);s.mood(w,ws,sun,se,sc)
    def room(s,night=False,ke=62,tgt=(0,0,1.1),warm=True):
        emis(s.lit,2.2);s.mood('#33485E' if night else '#AEBEC4',.55 if night else .75,(0,0,1),0,key=(1.0,-2.4,2.4),ke=ke*(.6 if night else 1),kc='#FFE3BC' if warm else '#E6F0FF',rim=(-1.8,1.6,2.4),re=70 if night else 50,rc='#7FB0F0' if night else '#CFEFFA',tgt=tgt)
    def seat(s,P,t,**k):
        d=dict(hip=.62,lean=.08,legs=False,breath=math.sin(t*2),L=((.26,-.42,.845),(-.3,-1,0),(0,0,-1),dict(curl=.3)),R=((-.26,-.42,.845),(.3,-1,0),(0,0,-1),dict(curl=.3)),head=(.05,0,0));d.update(k);PP(P,(0,-.02,0),**d)
    def writing(s,p):s.pen.location=p;s.pen.rotation_euler=(-.35,-.55,0);return (tuple(V(p)+V((-.045,.06,.055))),(.55,-.62,-.5),(.5,.3,-.5),dict(curl=.9,index=.7,thumb=.8))
    def rainf(s,t,c,sz,k=1,sl=.10):
        for i,o in enumerate(s.rain):r=random.Random(i);z=(r.random()-t*(1.6+.5*r.random()))%1;o.location=(c[0]+r.uniform(-1,1)*sz[0]+sl*(1-z)*sz[2],c[1]+r.uniform(-1,1)*sz[1],c[2]+sz[2]*z);o.scale=(k,k,k)
    def sparks(s,t,c,g=4,v=1.5,k=.008,dr=(0,-1,.2),on=True,lp=30):
        c=V(c);fz=.8+.4*abs(math.sin(t*61));s.fl.location=c;s.fl.scale=(.035*k/.008*fz,)*3;s.fll.location=c+V((0,-.16,.05));s.fll.data.energy=lp*fz*on
        if not on:s.fl.scale=(.0001,)*3
        for i,o in enumerate(s.sp):
            r=random.Random(i);q=((t*2.2+r.random())%1)*.55;d=V((r.gauss(0,1),r.gauss(0,1)+dr[1]*.6,r.gauss(0,1)+.6)).normalized()*v*r.uniform(.4,1);p=c+d*q+V((0,0,-g*q*q));o.location=p;z=k*(1-q/.56)*r.uniform(.5,1.2)*on;o.scale=(max(.0001,z),)*3
    def hurr(s,p,rot,k=1):s.hu.matrix_basis=T_((p[0],p[1],.30))@Rz(rot)@M.Scale(k,4)
    def pinm(s,sway=0):s.pin.scale=(.045,)*3;s.pin.rotation_euler=(0,sway,-.5)
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:blinks(t,*a);H,N,O1,O2,W1=s.H,s.N,s.O1,s.O2,s.W1;CT=('tower','city');s.tw.matrix_basis=M.Identity(4);cam.data.dof.use_dof=False;s.jt.location=(0,0,0)
        for i,(c,(x,y,v,a)) in enumerate(zip(s.cars,((-6,-8.4,1.5,0),(3,-8.4,1.5,0),(8,-9.8,-1.7,pi),(-2,-9.8,-1.7,pi),(-10,-8.4,1.5,0),(14,-9.8,-1.7,pi)))):c.matrix_basis=T_((((x+v*(t+3)+14)%28)-14,y,.02))@Rz(a)
        for i,m in enumerate(s.mini):r=random.Random(i);a=r.choice((0,pi));v=.16*(1 if a==0 else -1);b=abs(math.sin(t*7+i))*.008;m.matrix_basis=T_((((r.uniform(-5,5)+v*t+5)%10)-5,r.uniform(-5.6,-1.0) if i%3 else r.uniform(-.6,.6)-2.0,.04+b))@Rz(a+YH)
        if sh in('c01','c15'):
            vis(*CT,'rain');fl=0
            for x in((.55,.72) if sh=='c01' else (.35,.50,1.75,1.9)):fl=max(fl,1-abs(t-x)/.07)
            s.night(.60+2.2*fl);a=.010*math.sin(t*5)*(1+t) if sh=='c01' else .20*E((t-.9)/1.7)+.012*math.sin(t*6);s.tw.matrix_basis=M.Rotation(a,4,'Y')
            if sh=='c01':p=mix((3.5,-15.5,1.6),(1.6,-12.5,1.2),E(u));aim(cam,p,mix((0,0,9),(0,0,12.5),E(u)),roll=.05*math.sin(t*2),lens=22)
            else:p=mix((-5,-27,9),(-3,-24,8),E(u));aim(cam,p,(1.0,0,13.0),roll=-.04,lens=30)
            f=(V((0,0,12))-V(p)).normalized();s.rainf(t,V(p)+f*3.2+V((0,0,-1.9)),(1.8,1.2,3.8),1,.25)
        elif sh in('c02','c21'):
            vis('site','W1','spark','torch',*(['O1','case'] if sh=='c21' else []));s.room(True,45,(.2,1.2,1.2),warm=False)
            if sh=='c02':
                q=E((t-1.15)/.25);w=E((t-1.5)/.25);wc=(.36,1.84,1.26);yaw=mix(pi-.5,.25,q);on=t<1.1;s.sparks(t,wc,on=on,v=2.0)
                PP(W1,(-.10,1.25,0),yaw,lean=.05,head=(.05,0,0),L=((.235,-.06,.80),(0,-.1,-1),(-1,0,0),dict(curl=.5)) if q>.5 else ((-.10,-.42,1.22),(-.3,-1,.1),(0,0,-1),dict(curl=.9)),R=(mix((-.235,-.10,.95),(-.045,-.275,1.335),w),mix((0,-.6,-.8),(.30,-.05,1),w),mix((1,0,0),(.9,.3,0),w),dict(curl=mix(.9,1.5,w),index=mix(.9,.0,w),thumb=.9)) if q>.5 else ((-.28,-.46,1.20),(-.1,-1,.1),(0,0,-1),dict(curl=1.1)),elbow=((-1,.1,-.6),None),breath=math.sin(t*3))
                s.msk.rotation_euler=(-1.55*E((t-1.05)/.3),0,0);W1.face(brow=.4*w,frown=.25,smile=.25*w,blink=bl(1.9,2.5),gaze=(.3,-3,1.5));h=hm(W1,0);s.torch.matrix_basis=(h@T_((0,.03,-.07))@M.Rotation(-1.4,4,'X')) if q<.5 else T_((0,0,-9));aim(cam,mix((.9,-1.6,1.55),(.25,-.55,1.50),E((t-.7)/1.2)),mix((.1,1.5,1.25),(-.02,1.2,1.42),E((t-.7)/1.0)),lens=32)
            else:
                s.sparks(t,(.36,1.84,1.26),on=t>1.35,v=2.0);s.msk.rotation_euler=(-1.55*(1-E((t-1.0)/.25)),0,0);q=E(t/.95);x=mix(-1.6,-.02,q);y=mix(.2,1.25,q);mv=q<.97;yw=mix(2.2,pi-.45,E((t-.6)/.4));PP(W1,(x,y,.02*abs(math.sin(t*9))*mv),yw,lean=.06,feet=walkfeet((x,y,0),yw,t*9,.2 if mv else 0),L=((-.10,-.42,1.22),(-.3,-1,.1),(0,0,-1),dict(curl=.9)) if t>1.1 else None,R=((-.30,-.46,1.20),(-.1,-1,.1),(0,0,-1),dict(curl=1.1)));W1.face(frown=.3)
                h=hm(W1,0);s.torch.matrix_basis=h@T_((0,.03,-.07))@M.Rotation(-1.4,4,'X');x2=mix(-2.6,-.72,E(t/1.5));mv=t<1.4;PP(O1,(x2,.55,.02*abs(math.sin(t*9+1))*mv),1.9,feet=walkfeet((x2,.55,0),1.9,t*9+1,.2 if mv else 0),R=((-.26,-.10,.78),(0,-.1,-1),(1,0,0),dict(curl=1.3)));O1.face(brow=.3,blink=bl(.6,1.7),gaze=(.3,1.9,1.3));s.cse.matrix_basis=T_(hm(O1,0)@V((0,.03,-.22)))@Rz(1.9);aim(cam,mix((1.9,-2.0,1.75),(1.15,-1.5,1.6),E(u)),(-.42,1.3,1.12),lens=28)
        elif sh in('c03','c04','c27'):
            vis(*CT,'cars','mini')
            if sh=='c03':s.day();a=mix(-.75,-.35,E(u));aim(cam,(48*math.sin(a),-48*math.cos(a)+4,mix(30,23,u)),(0,2,11),lens=34)
            elif sh=='c04':s.day();aim(cam,mix((-4.5,-17,1.0),(-6.5,-19,10),E(u)),mix((0,0,3.5),(0,0,19),E(u)),lens=26)
            else:s.day((.55,-.75,.28),3.0,'#FFC98A','#C9B5B0',.60);a=mix(-.35,.10,u);aim(cam,(30*math.sin(a),-30*math.cos(a),mix(15,21,E(u))),(0,0,15),lens=30)
        elif sh=='c05':vis(*CT,'cars','mini');s.day(sun=(-.35,-.55,1.0));aim(cam,mix((-7.5,-9.5,.9),(-3.8,-11.5,1.1),E(u)),mix((0,0,3.4),(0,0,3.0),E(u)),lens=27)
        elif sh in('c06','c07','c29','c30'):
            vis('roomH','desk','lamp','H','model');s.room(False,55);b=(.58,-.50,.81) if sh!='c30' else (.50,-.55,.81);s.mbase.location=V(b)+V((0,0,.01));s.mod.matrix_basis=T_(V(b)+V((0,0,.02)))@Rz(.5)@M.Scale(.0265,4)
            if sh=='c06':p=V((-.10+.05*math.sin(t*1.7)+.03*math.sin(t*9),-.72+.012*math.sin(t*13),.822));g=E((t-1.8)/.3)*(1-E((t-2.7)/.3));s.seat(H,t,head=(.22-.15*g,.05+.35*g,0),R=s.writing(p));H.face(brow=.15+.3*g,smile=.3,blink=bl(.8,2.0),gaze=p if g<.5 else (.58,-.5,1.3));aim(cam,mix((-.9,-2.6,1.75),(-.25,-2.05,1.50),E(u)),mix((.10,0,1.18),(.16,-.1,1.18),E(u)),lens=32)
            elif sh=='c07':q=E((t-.25)/.3);s.seat(H,t,lean=.04,head=(mix(.2,-.04,q),-.06*q,.07*q),R=(mix((-.15,-.62,.90),(-.20,-.26,1.20),q),mix((.5,-.6,-.5),(.05,-.15,1),q),mix((.5,.3,-.5),(.4,-1,0),q),dict(curl=1.35,index=mix(.8,.03,q),thumb=.9)));s.pen.location=(.02,-.72,.82);s.pen.rotation_euler=(1.5,0,.6);H.face(brow=.9*q,up=.35*q,smile=.15,open=.16*abs(math.sin(t*10))*(t>.4)*(t<1.5),blink=bl(.3,1.3),gaze=(.1,-3,1.5) if q>.5 else (-.1,-.7,.8));aim(cam,mix((.1,-1.85,1.50),(.0,-1.45,1.45),E(u)),(.0,-.05,1.22),lens=33)
            elif sh=='c29':s.seat(H,t,lean=.03,head=(.02,.25*math.sin(t*1.1)*(t<1.6),.05),L=((.22,-.40,.845),(-.9,-.5,0),(0,0,-1),dict(curl=.3)),R=((-.13,-.23,1.02),(.45,-.05,1),(.5,.8,0),dict(curl=1.2,index=.9,thumb=.6)));s.pen.location=(.02,-.72,.82);s.pen.rotation_euler=(1.5,0,.6);H.face(brow=.5,smile=.55*E((t-1.2)/.4)+.1,blink=bl(.7,1.9),gaze=(.58,-.5,1.3) if t<1.3 else (0,-3,1.45));aim(cam,mix((.3,-2.3,1.55),(.1,-1.75,1.45),E(u)),(.12,-.05,1.20),lens=32)
            else:q=E((t-.1)/.25);a=.25*math.sin(t*11)*q;s.seat(H,t,lean=.02,head=(0,0,.05*math.sin(t*3)),R=(mix((-.26,-.42,.9),(-.30,-.20,1.30),q),(a,-.1,1),(0,-1,.1),dict(curl=.06,spread=.2)));s.pen.location=(.02,-.72,.82);s.pen.rotation_euler=(1.5,0,.6);H.face(smile=1,brow=.5,open=.12,blink=bl(.9),gaze=(0,-3,1.4));aim(cam,mix((.1,-1.9,1.48),(.05,-1.7,1.45),E(u)),(.10,-.05,1.20),lens=32)
        elif sh=='c08':
            vis('roomH','desk','model','wind');s.room(False,55,(0,-.6,1.2));s.mbase.location=(0,-.60,.82);s.mbase.rotation_euler=(0,0,.785*E(t/.7));s.mod.matrix_basis=T_((.004*math.sin(t*21)*E((t-.9)/.3),-.60,.83))@Rz(.785*E(t/.7))@M.Scale(.0265,4)
            for i,o in enumerate(s.wnd):
                z=.95+.60*((i*.382)%1);sd=1 if i%2 else -1;of=.012+.03*((i*.27)%1);q=(t*1.3+i*.37)%1;P=[(0+sd*of*.4,-1.45,0),(sd*of*.6,-1.1,0),(sd*of,-.80,0),(sd*(of+.05),-.72,0),(sd*(of+.14),-.58,0),(sd*(of+.20),-.40,0),(sd*(of+.26),-.15,0)];n=6;pts=[]
                for k in range(7):f=clamp(q*1.5-.5+.5*k/6)*(n);j=min(int(f),n-1);pts.append(V(P[j]).lerp(V(P[j+1]),f-j)+V((0,0,z+.012*math.sin(t*8+k+i))))
                settube(o,pts,[.1,.5,.9,1.1,1.2,1,.3]);o.hide_render=t<.55
            aim(cam,mix((.75,-1.75,1.75),(.35,-1.95,1.60),E(u)),(0,-.62,1.18),lens=34)
        elif sh in('c09','c10','c14','c17'):
            nt=sh in('c14','c17');vis('roomE','paneN' if nt else 'paneD','desk','N',*(['lamp'] if nt else []),*(['phone'] if sh=='c10' else []),*(['calc'] if sh in('c09','c14') else []));s.room(nt,62)
            if sh=='c09':p=V((-.10+.10*math.sin(t*2.2),-.66-.05*t,.822));s.seat(N,t,lean=.14,head=(.24,.06*math.sin(t*2),0),R=s.writing(p));N.face(frown=.45,brow=.1,blink=bl(.7,1.6),gaze=p);aim(cam,mix((.9,-2.5,1.75),(.4,-2.0,1.55),E(u)),(0,-.1,1.16),lens=32)
            elif sh=='c10':
                q=E((t-.45)/.25);s.seat(N,t,lean=.04,head=(.03,-.05,-.05),L=((.215,-.10,1.28),(-.10,-.15,1),(-1,-.1,0),dict(curl=1.1,thumb=.7)));s.phone.matrix_basis=hm(N,1)@T_((0,.035,-.075));N.face(up=.9*q,brow=.95*q,frown=.3*(1-q),open=.2*q,smile=-.2,blink=bl(.25),gaze=(-.3,-2,1.3));aim(cam,mix((.2,-1.75,1.5),(.05,-1.2,1.44),E(u)),(.02,0,1.32),lens=33)
            elif sh=='c14':p=V((-.10+.03*math.sin(t*14),-.70,.822));k=.5+.5*math.sin(t*13);s.seat(N,t,lean=.16,head=(.25,-.15,0),R=s.writing(p),L=((.27,-.58,.93+.02*k),(-.10,-.75,-.55),(0,.5,-1),dict(curl=.9,index=.25+.2*k)));N.face(frown=.8,sad=.3,smile=-.3,blink=bl(.6),gaze=(.05,-.7,.82));aim(cam,mix((-.7,-2.1,1.6),(-.35,-1.7,1.48),E(u)),(.02,-.15,1.15),lens=32)
            else:s.seat(N,t,lean=.05,head=(.08,.1*math.sin(t*4),0),L=((.175,-.04,1.37),(-.45,.1,1),(-1,.1,0),dict(curl=.35,spread=.15)),R=((-.175,-.04,1.37),(.45,.1,1),(1,.1,0),dict(curl=.35,spread=.15)),elbow=((-1,.1,-.1),(1,.1,-.1)));N.face(sad=.9,brow=.6,up=.4,smile=-.6,open=.1,blink=bl(.6),gaze=(0,-2,1.1));aim(cam,mix((.1,-1.5,1.45),(0,-1.15,1.42),E(u)),(0,0,1.33),lens=33)
        elif sh in('c11','c12','c22'):
            vis('joint',*(['weldb','spark'] if sh=='c11' else ['bolts']),*(['plate','spark'] if sh=='c22' else []));s.mood('#33505C',.9,(0,0,1),0,key=(-1.4,-2.2,1.8),ke=85,kc='#FFEFD6',rim=(1.6,1.2,1.2),re=60,tgt=(0,0,0));RT=M.Rotation(-.62,4,'Y')
            if sh=='c11':
                q=E(t/.5);s.b1.location=(-1.31-.45*(1-q),0,0);s.b2.location=(1.31+.45*(1-q),0,0);k=clamp((t-.55)/1.45);[setattr(o,'hide_render',i>k*26 or k<=0) for i,o in enumerate(s.bead)];c=RT@V((0,-.10,-.25+.5*k));s.sparks(t,c,g=3,v=1.3,k=.011,on=0<k<1,lp=14);aim(cam,mix((.5,-2.9,.5),(.15,-2.1,.2),E(u)),(0,0,0),lens=34)
            elif sh=='c12':
                s.b1.location=(-1.31,0,0);s.b2.location=(1.31,0,0)
                for i,o in enumerate(s.bo):q=E((t-.06-.085*i)/.22);o.location=((-.33,-.12,.12,.33)[i//2],-.09-.7*(1-q),(-.12,.12)[i%2]);o.rotation_euler=(0,(1-q)*6,0)
                aim(cam,mix((-.6,-2.4,.3),(-.15,-1.75,.1),E(u)),(0,0,0),lens=34)
            else:
                s.b1.location=(-1.31,0,0);s.b2.location=(1.31,0,0)
                for i,o in enumerate(s.bo):o.location=((-.33,-.12,.12,.33)[i//2],-.09,(-.12,.12)[i%2]);o.rotation_euler=(0,0,0)
                q=E((t-.15)/.5);s.pl.location=(0,mix(-.9,-.135,q),mix(.5,0,q));s.pl.rotation_euler=(.5*(1-q),0,0);k=clamp((t-.7)/1.1);x=mix(-.56,.56,k);s.sparks(t,RT@V((x,-.18,.22)),g=3,v=1.4,k=.011,on=k>0,lp=14);aim(cam,mix((.5,-2.5,.45),(.1,-2.1,.2),E(u)),(0,0,0),lens=34)
        elif sh=='c13':
            vis('coin');s.mood('#4E7480',.9,(0,0,1),0,key=(-1.2,-2.4,2.2),ke=70,kc='#FFEFD6',rim=(1.6,1.2,1.2),re=30,tgt=(0,0,.2))
            for i,o in enumerate(s.coin):q=E((t-.02-.035*(i if i<13 else i-13))/.18);k=i if i<13 else i-13;o.location=(-.42 if i<13 else .42,0,.0225+.047*k+.5*(1-q));o.scale=(1,)*3 if q>0 else (.001,)*3
            aim(cam,mix((.3,-3.2,1.2),(.05,-2.75,1.0),E(u)),(0,-.1,.27),lens=34)
        elif sh in('c16','c23','c26'):
            vis('map');s.mood('#9CC2D4',.75,(-.5,-.4,.8),2.2,'#FFF6E4');s.pinm(.05*math.sin(t*12) if sh=='c23' else 0);r=t*2.4
            if sh=='c16':s.hurr(mix((3.0,-4.3),(2.5,-3.7),u),r,.25+.75*E(t/1.1));aim(cam,mix((1.6,-5.0,9.2),(1.5,-4.9,7.6),E(u)),mix((1.5,-1.9,0),(1.5,-2.0,0),E(u)),lens=34)
            elif sh=='c23':s.hurr(mix((2.6,-3.6),(1.15,-1.25),E(u)),r,1);aim(cam,mix((1.3,-4.6,5.0),(.8,-3.2,3.5),E(u)),mix((1.2,-1.8,0),(.55,-.35,.2),E(u)),lens=34)
            else:q=E(u);p=(1.15+2.7*q,-1.25+.55*math.sin(pi*q*.8)+.3*q);s.hurr(p,r,1-.15*q);aim(cam,mix((.9,-3.8,4.6),(2.1,-4.8,6.4),E(u)),mix((.7,-.6,.1),(2.1,-.6,0),E(u)),lens=34)
        elif sh=='c18':
            vis('street','H','O1','O2');s.day(sun=(-.5,-.7,.5),w='#B5C4CC',ws=.8)
            for i,(P,x,y0,ph,v) in enumerate(((O1,-.55,2.6,0,2.0),(H,.15,3.3,1.9,2.1),(O2,.80,2.9,3.9,2.2))):
                y=y0-v*t;b=.05*abs(math.sin(t*11+ph));yw=.12*math.sin(t*3+i);hl=((.185,-.06,1.52),(-.35,.2,1),(-1,.1,0),dict(curl=.3,spread=.15));hr=((-.185,-.06,1.52),(.35,.2,1),(1,.1,0),dict(curl=.3,spread=.15));PP(P,(x,y,b),yw,lean=.14,head=(-.28,.35*math.sin(t*4+i),0),L=hl if i!=2 else ((.30,-.24,1.45),(.3,-.2,1),(0,-1,0),dict(curl=.1,spread=.25)),R=hr,elbow=((-1,.1,0),(1,.1,0)),feet=walkfeet((x,y,0),yw,t*11+ph,.34));P.face(up=.9,brow=.9,sad=.7,open=.55+.2*math.sin(t*14+i),smile=-.3,gaze=(x,y-1,3.2))
            aim(cam,mix((.5,-2.2,1.05),(.2,-3.6,1.15),u),mix((.1,0,1.3),(.22,-.5,1.2),u),roll=.05*math.sin(t*6),lens=30)
        elif sh=='c19':
            vis('roomE','paneN','desk','lamp','N','O1','O2');s.room(True,70);s.seat(N,t,lean=.10,head=(.03,-.25*math.sin(t*2.2),0),R=((-.05,-.262,1.145),(.28,-.05,1),(.9,.3,0),dict(curl=1.5,index=.0,thumb=.9)),elbow=((-1,-.2,-.5),None));N.face(brow=.4,frown=.35,blink=bl(.8),gaze=(0,-2.5,1.3))
            for P,x,yw,sd in((O1,-.62,.75,-1),(O2,.62,-.75,1)):PP(P,(x,-.02,0),yw,lean=.16,head=(.10+.05*math.sin(t*5+x),0,0),L=((.22,-.40,.95),(-.2,-1,-.2),(0,0,-1),dict(curl=.3)),R=((-.22,-.40,.95),(.2,-1,-.2),(0,0,-1),dict(curl=.3)),breath=math.sin(t*2+x));P.face(brow=.5,frown=.2,blink=bl(.5+.3*sd*sd,1.3),gaze=(0,-.2,1.2))
            aim(cam,mix((.3,-2.9,1.7),(.1,-2.45,1.55),E(u)),(0,-.1,1.18),lens=31)
        elif sh=='c20':
            vis('roomE','paneD','offd','O1','O2');s.room(False,75)
            for P,x,ph in((O1,-.85,0),(O2,.95,2)):
                k=.02*math.sin(t*17+ph);PP(P,(x,.62,0),0,hip=.62,lean=.10,legs=False,head=(.15,.10*math.sin(t*1.7+ph),0),L=((.10,-.46,.97+k),(-.05,-1,-.35),(0,-.3,-1),dict(curl=.5)),R=((-.10,-.46,.97-k),(.05,-1,-.35),(0,-.3,-1),dict(curl=.5)),breath=math.sin(t*2));P.face(smile=.3,brow=.2,blink=bl(.5+.2*ph,1.6),gaze=(x,.1,.95) if (t+ph*.4)%2<1.3 else (-x*.5,.5,1.3))
            aim(cam,mix((-1.0,-3.0,1.75),(.2,-3.1,1.65),E(u)),(.05,.3,1.12),lens=29)
        elif sh=='c24':
            vis('xr');emis(s.lit,2);s.mood('#173E50',.9,(-.4,-.7,.5),1.6,'#DDF2FF');e,J=s.xr;q=E((t-.1)/.8)
            for a,b,z in J:f=z<3.5+11.0*q;a.hide_render=f;b.hide_render=not f
            an=mix(.35,.75,u);aim(cam,(28*math.sin(an),-28*math.cos(an),14),(0,0,13.3),lens=32)
        elif sh=='c25':
            vis('roomE','paneN','N','rain');s.room(True,60,(0,1.3,1.3));PP(N,(-.05,1.35,0),2.55,head=(-.03,.25,0),L=((.05,-.24,1.06),(-1,-.15,.1),(0,1,0),dict(curl=.3)),R=((-.04,-.28,1.13),(1,-.15,.1),(0,1,0),dict(curl=.3)),breath=math.sin(t*4));N.face(frown=.3,sad=.6,brow=.3,blink=bl(.55),gaze=(.35,2.2,1.9));aim(cam,mix((1.9,.1,1.7),(1.5,.55,1.6),E(u)),(.05,1.5,1.42),lens=32)
            for i,o in enumerate(s.rain):r=random.Random(i);z=(r.random()-t*2)%1;o.location=(r.uniform(-.35,1.0),2.17,1.05+1.4*z);o.scale=(.5,.5,.12)
        elif sh=='c28':
            vis('roomH','desk','news','lamp');s.room(False,48,(0,-.9,1.2));q=E(t/.55);s.nw.matrix_basis=T_((0,-1.05+.3*(1-q),1.28+.012*math.sin(t*1.5)))@M.Rotation(-.10+.02*math.sin(t*1.2),4,'X')@M.Rotation((1-q)*5,4,'Y')@M.Scale(mix(.05,.52,q),4);aim(cam,mix((.25,-2.9,1.50),(.05,-2.45,1.38),E(u)),(0,-1.05,1.26),roll=.03,lens=36)
if __name__=='__main__':main(World,S,world='#AEBEC4',strength=.6)
