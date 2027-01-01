"""Ролик 12 «Как лягушка оживает после заморозки» (лесная лягушка).  python film.py still|render OUT [план…]
Лягушка смотрит в −Y, длина тела ≈1 единица; оранжевое только СЕРДЦЕ."""
import sys,os;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from kit import *
TOTAL=62.6
B=[('f01',0),('f02',2.28),('f03',3.74),('f04',5.22),('f05',7.46),('f06',9.9),('f07',12.62),('f08',14.28),('f09',16.14),('f10',18.2),('f11',19.72),('f12',21.56),('f13',22.96),('f14',26.34),('f15',28.54),('f16',30.52),('f17',31.9),('f18',33.28),('f19',37.42),('f20',40.08),('f21',43.26),('f22',45.44),('f23',47.64),('f24',48.62),('f25',50.86),('f26',52.74),('f27',55.5),('f28',57.14),('f29',59.02),('f30',60.9)]
S=shots(B,TOTAL);E=ease
class Frog:
    """tag: 'F' обычная; xray=True — прозрачная с органами"""
    def __init__(s,skin,xray=False,eye='#C9963A'):
        s.root=empty();s.body=empty(s.root);m=skin;s.x=xray
        P=[ball((.30,.44,.20),None,40,loc=(0,.12,.27),rot=(.30,0,0)),ball((.235,.25,.145),None,36,loc=(0,-.36,.38),rot=(.10,0,0)),ball((.20,.20,.12),None,28,loc=(0,-.14,.27)),ball((.11,.10,.075),None,20,loc=(-.125,-.33,.475)),ball((.11,.10,.075),None,20,loc=(.125,-.33,.475)),ball((.16,.16,.13),None,24,loc=(0,.44,.17))]
        for o in P:o.data.materials.clear()
        s.sk=remesh(P,m,.022,10);s.sk.parent=s.body
        s.thr=ball((.165,.15,.085),mat('#D9CDA6',.45,sss=.1,var=.05) if not xray else m,32,par=s.body,loc=(0,-.33,.285))
        if not xray:
            dk=mat('#2E2018',.45);tube([(q*a,b,c) for q,K in((-1,((.235,-.28,.335),(.205,-.44,.335),(.12,-.575,.338))),(0,((0,-.615,.345),)),(1,((.12,-.575,.338),(.205,-.44,.335),(.235,-.28,.335)))) for a,b,c in K],.0105,mat('#DDD0AE',.5),par=s.body)
            for sd in(-1,1):
                # тёмная «маска» за глазом и светлая полоска губы
                ball((.018,.135,.045),dk,24,par=s.body,loc=(sd*.212,-.27,.395),rot=(.18,0,sd*-.20))
                tube([(sd*.13,-.24,.478),(sd*.17,-.02,.455),(sd*.20,.22,.375),(sd*.16,.44,.25)],.016,mat('#A78B62',.5),par=s.body,rad=[.6,1.1,1,.4])
                ball((.010,.008,.007),dk,10,par=s.body,loc=(sd*.045,-.598,.43))
        s.eyes=[]
        for sd in(-1,1):
            if xray:continue
            e=empty(s.body,(sd*.155,-.385,.500),(0,0,sd*.62));ball(.074,mat(eye,.07,.1),36,par=e);pu=ball((.050,.022,.036),mat('#060505',.04),28,par=e,loc=(0,-.056,0));ball((.013,.006,.013),mat('#FFFFFF',.2,emit=2.5),12,par=e,loc=(.022,-.076,.026))
            def lid(up):
                bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=32,v_segments=24,radius=.0805);bmesh.ops.delete(bm,geom=[v for v in bm.verts if (v.co.z<-.001 if up else v.co.z>.001)],context='VERTS');o=frombm(bm,m,par=e);o.modifiers.new('s','SOLIDIFY').thickness=.006;return o
            s.eyes.append((e,lid(1),lid(0),sd,pu))
        g=lambda r,n:tube([(0,0,0)]*n,r,m)
        s.fl=[(g(.052,4),[g(.017,3) for _ in range(4)],[ball(.022,m,12) for _ in range(4)]) for _ in(0,1)];s.hl=[(g(.085,4),g(.060,3),g(.034,3),[g(.016,3) for _ in range(5)],[ball(.020,m,12) for _ in range(5)]) for _ in(0,1)]
        if not xray and 1:
            dk=mat('#4A382A',.5);s.bars=[[ball(1,dk,14) for _ in range(5)] for _ in(0,1)]
        s.m=m;s.on=True
    def pose(s,root=M.Identity(4),blink=0,throat=0,curl=0,jump=0,wig=0,look=(0,0),tilt=0,breath=0):
        """curl 0 сидит … 1 сжалась/лапы подобраны; jump 0..1 — вытянута в прыжке; wig — шевеление правой передней лапки"""
        s.root.matrix_basis=root;s.body.location=(0,.0,mix(0,-.085,curl)+.02*breath);s.body.rotation_euler=(-.30*jump+.16*curl+tilt,0,0);s.thr.scale=(1,1,1+.28*throat);bpy.context.view_layer.update();W=s.root.matrix_world;Bm=s.body.matrix_world
        for e,u,l,sd,pu in s.eyes:
            e.rotation_euler=(look[1],0,sd*.62*.75+look[0]);u.rotation_euler=(-mix(.95,-.42,blink),0,0);l.rotation_euler=(mix(.62,.36,blink),0,0)
        for i,sd in enumerate((-1,1)):
            T,F_,K=s.fl[i];sh=Bm@V((sd*.20,-.18,.27));w=wig if i==0 else 0
            hand=W@V((sd*mix(.34,.235,curl),mix(-.42,-.36,curl)-.0,.025+.13*w)) if jump<.01 else (W@V((sd*mix(.34,.235,curl),-.42,.025))).lerp(Bm@V((sd*.24,-.50,.08)),jump)
            el=sh.lerp(hand,.5)+W.to_3x3()@V((sd*.10,.07,.04));settube(T,[sh,sh.lerp(el,.6),el.lerp(hand,.35),hand],[1.3,1.05,.8,.62])
            R3=(W.to_3x3() if jump<.5 else Bm.to_3x3());k=mix(1,.55,curl)
            for j,(f,b) in enumerate(zip(F_,K)):
                a=sd*(-.75+.50*j)+sd*.15;dr=V((math.sin(a),-math.cos(a),0))*.115*k+V((0,0,.02*math.sin(wig*9+j)*w-.012));p=hand+R3@dr;settube(f,[hand,hand.lerp(p,.55)+R3@V((0,0,.018)),p],[1.2,.9,.7]);b.location=p
            A,Bb,C,F2,K2=s.hl[i];hip=Bm@V((sd*.15,.38,.17));kn=W@V((sd*mix(.42,.33,curl),mix(.06,.0,curl),mix(.20,.14,curl)));an=W@V((sd*mix(.34,.27,curl),mix(.46,.40,curl),.055));tp=W@V((sd*mix(.40,.30,curl),mix(.14,.10,curl),.028))
            if jump>0:kn=kn.lerp(Bm@V((sd*.26,.62,.08)),jump);an=an.lerp(Bm@V((sd*.22,1.02,.0)),jump);tp=tp.lerp(Bm@V((sd*.26,1.28,-.05)),jump)
            settube(A,[hip,hip.lerp(kn,.35)+W.to_3x3()@V((0,0,.05)),hip.lerp(kn,.75)+W.to_3x3()@V((0,0,.03)),kn],[1.2,1.25,1.05,.75]);settube(Bb,[kn,kn.lerp(an,.45)+W.to_3x3()@V((sd*.02,0,.015)),an],[1.05,1.15,.62]);settube(C,[an,an.lerp(tp,.5),tp],[1.05,.95,1])
            d0=(tp-an).normalized();sdv=V((0,0,1)).cross(d0).normalized()*sd
            for j,(f,b) in enumerate(zip(F2,K2)):
                a=-.55+.34*j;ln=(.13,.17,.20,.24,.18)[4-j]*mix(1,.8,curl)*mix(1,.8,jump);p=tp+(d0*math.cos(a)+sdv*math.sin(-a))*ln;p.z=max(p.z,.012+W.translation.z*0) if jump<.01 else p.z;settube(f,[tp,tp.lerp(p,.5)+V((0,0,.012)),p],[1.3,.9,.7]);b.location=p
            if not s.x:
                for j,o in enumerate(s.bars[i]):
                    q,a_,b_=((.35,hip,kn),(.68,hip,kn),(.3,kn,an),(.62,kn,an),(.5,sh,hand))[j];p=a_.lerp(b_,q);n=(b_-a_).normalized();o.matrix_basis=T_(p+V((0,0,.047 if j<2 else .018)))@n.to_track_quat('Y','Z').to_matrix().to_4x4()@M.Diagonal(((.072,.024,.048,1) if j<2 else (.056,.020,.046,1) if j<4 else (.042,.016,.038,1)))
class World(Base):
    def __init__(s):
        s.lights();R=random.Random(7);org=mat(OR,.35,emit=.9,sss=.1)
        fs=mat('#86694A',.42,bump=('noise',16,.35),var=.16);fs2=mat('#6E6448',.42,bump=('noise',15,.35),var=.16);fr=mat('#8FA3A6',.35,bump=('noise',34,.6),var=.22)
        def fro(m,**k):return lambda:Frog(m,**k)
        s.F=grp('F',fro(fs));s.F2=grp('F2',fro(fs2,eye='#D2A44A'));s.G=grp('G',lambda:[Frog(mat(c,.4,bump=('noise',14,.3),var=.12),eye='#D9B23A') for c in('#5E8A46','#6E8F3E','#4E7A4A')])
        xm=mat('#9CD8E8',.10,alpha=.16,emit=.10);s.X=grp('X',lambda:Frog(xm,xray=True))
        # иней на коже: тонкая чешуя из кристалликов на теле
        def frost(fg,n,k):
            out=[];me=fg.sk.data;r=random.Random(3);vs=[v for v in me.vertices if v.normal.z>-.1];fm=mat('#EAF6FA',.25,emit=.35)
            proto=box((.020,.020,.006),fm,bev=.002);proto.location=(0,0,-50);out.append(proto)
            for i in range(n):
                v=r.choice(vs);d=dup(proto,None,(0,0,0));d.parent=fg.body;q=v.normal.to_track_quat('Z','Y').to_matrix().to_4x4();d.matrix_basis=T_(v.co+v.normal*.003)@q@Rz(r.random()*6)@M.Scale(r.uniform(.5,1.5)*k,4);d['k']=d.matrix_basis.copy() if 0 else 0;out.append(d)
            return out
        s.fst=grp('frost',lambda:frost(s.F,760,.62));s.fm0=[o.matrix_basis.copy() for o in s.fst]
        # органы
        def organs():
            b=s.X.body;s.h=empty(b,(.0,-.07,.27));ball((.072,.062,.080),org,32,shape=lambda p:(p.x*(1+.25*p.z),p.y,p.z),par=s.h);[ball((.040,.036,.036),mat('#FF6A3C',.35,emit=.7),20,par=s.h,loc=(x,-.01,.072)) for x in(-.040,.040)];tube([(0,0,.08),(.01,-.02,.13),(.03,-.07,.15)],.016,org,par=s.h)
            lv=mat('#8C3A4A',.35,emit=.15);s.lv=empty(b,(0,.13,.27));[ball(r_,lv,28,par=s.lv,loc=l) for r_,l in(((.125,.10,.055),(-.08,0,.02)),((.115,.095,.055),(.085,.02,.02)),((.08,.07,.045),(0,.08,.01)))]
            ve=mat('#5E8FC0',.4,emit=.35);s.vp=[[(0,-.10,.34),(0,-.25,.37),(-.05,-.42,.40)],[(0,-.10,.34),(-.12,-.16,.31),(-.17,-.20,.27),(-.22,-.28,.20),(-.24,-.35,.13)],[(0,-.10,.34),(.12,-.16,.31),(.17,-.20,.27),(.22,-.28,.20),(.24,-.35,.13)],[(0,-.05,.28),(0,.05,.30),(0,.13,.30),(0,.30,.26),(-.15,.36,.20),(-.24,.20,.21),(-.30,.07,.21)],[(0,.30,.26),(.15,.36,.20),(.24,.20,.21),(.30,.07,.21)]]
            [tube(p,.0095,ve,par=b) for p in s.vp]
            [ball((.045,.06,.04),mat('#C98A96',.5),20,par=b,loc=(sd*.10,-.04,.33)) for sd in(-1,1)]
        grp('X',organs)
        ice=mat('#DDF4FF',.08,alpha=.50,emit=.30)
        def cryst():
            r=random.Random(5);L=[];me=s.X.sk.data;vs=[v for v in me.vertices]
            p=cyl(.014,.10,ice,.003,seg=6,bev=.001);p.location=(0,0,-50);L.append((p,None))
            for i in range(150):v=r.choice(vs);d=dup(p);d.parent=s.X.body;n=(-v.normal+V((r.gauss(0,.5),r.gauss(0,.5),r.gauss(0,.5)))).normalized();L.append((d,(v.co-v.normal*.022,n,r.uniform(.5,1.4),r.random())))
            return L
        s.cr=grp('ice',cryst);gold=mat('#FFD25A',.25,emit=1.3);s.gl=grp('sug',lambda:[ball(1,gold,10) for _ in range(150)])
        # лесная подстилка
        LC=['#6E543A','#86693F','#54422F','#97804C','#5E4B38','#77603F']
        def leafp(c):
            bm=bmesh.new();n=7;rows=[]
            for i in range(n):q=i/(n-1);w=.20*math.sin(pi*min(1,q*.97+.03))**.7*(1-.35*q);rows.append([bm.verts.new((x*w,-.28+.56*q,.045*abs(x)+.05*math.sin(q*3))) for x in(-1,0,1)])
            for a,b in zip(rows,rows[1:]):[bm.faces.new((a[j],a[j+1],b[j+1],b[j])) for j in(0,1)]
            o=frombm(bm,mat(c,.75,var=.15,bump=('noise',20,.4)),sub=1);o.modifiers.new('s','SOLIDIFY').thickness=.006;o.location=(0,0,-50);return o
        s.lp=[leafp(c) for c in LC];s.lps=[leafp(c) for c in('#C9D6D8','#B5AEA0','#D6E0E0')]
        def litter(pr,n,rad,seed,hole=.0):
            r=random.Random(seed);L=[]
            for i in range(n):
                a=r.uniform(0,6.28);q=rad*math.sqrt(r.random())
                if q<hole:continue
                L.append(dup(r.choice(pr),None,(q*math.cos(a),q*math.sin(a),.012+.03*r.random()),(r.gauss(0,.22),r.gauss(0,.22),r.random()*6.28),(r.uniform(.5,1.05),)*3))
            return L
        grp('soil',lambda:box((60,60,.2),mat('#4A3524',.95,bump=('noise',5,.8),var=.2),loc=(0,0,-.1),bev=0));s.lit=grp('leaves',lambda:litter(s.lp,620,5,1));grp('leavesW',lambda:litter(s.lps+s.lp[:2],560,5,2));s.cov=grp('cover',lambda:[dup(s.lp[i%6],None,(0,0,0)) for i in range(16)])
        s.cvp=[(R.uniform(-.42,.42),R.uniform(-.30,.62),R.uniform(0,6.28),R.gauss(0,.15),R.gauss(0,.15)) for _ in range(16)]
        def trees(bark,cap):
            r=random.Random(11)
            for i in range(34):
                a=r.uniform(.15,2.99);d=r.uniform(5,19);x,y=d*math.cos(a),d*math.sin(a);q=r.uniform(.16,.34)
                if i%4==0:cyl(q,9,mat('#D9D6CC' if i%2 else bark,.85,bump=('noise',6,.6),var=.18),q*.7,loc=(x,y,4.4),bev=.01)
                else:
                    cyl(q*.8,2,mat(bark,.9),loc=(x,y,.9));[cyl(1.5-.28*k,1.7,mat(cap,.9,bump=('noise',5,.6)),.12,seg=18,loc=(x,y,1.9+.95*k),bev=.03) for k in range(5)]
        grp('treesA',lambda:trees('#5E4632','#4E6A4A'));grp('treesW',lambda:trees('#55493E','#C9DADF'));grp('treesS',lambda:trees('#6A5038','#5E9A50'))
        sn=mat('#F1F7FA',.85,bump=('noise',6,.3));s.snow=grp('snowf',lambda:box((60,60,.2),sn,loc=(0,0,-.1),bev=0))
        def drift():
            bm=bmesh.new();n=90;r=random.Random(2);f=lambda i:8*(2*i/n-1);h=lambda x,y:.20*math.sin(x*1.1+.6)*math.cos(y*.9)+.10*math.sin(x*2.3-y*1.7)
            g=[[bm.verts.new((f(i),f(j),h(f(i),f(j)))) for i in range(n+1)] for j in range(n+1)];[bm.faces.new((a[i],a[i+1],b[i+1],b[i])) for a,b in zip(g,g[1:]) for i in range(n)];return frombm(bm,sn)
        s.dr=grp('drift',drift);s.fl=grp('flakes',lambda:[ball(1,mat('#FFFFFF',.9,emit=.5),8) for _ in range(170)])
        # горы Аляски
        def mount():
            bm=bmesh.new();n=120;f=lambda i:-60+i;rows=[]
            for j in range(40):
                y=24+j*1.2;rows.append([bm.verts.new((f(i),y,max(-.5,(13*math.exp(-((j-17)/8)**2))*(.55+.45*noise.noise(V((i*.085,j*.10,1)))*1.9+.20*noise.noise(V((i*.3,j*.3,5)))))-.4)) for i in range(n+1)])
            [bm.faces.new((a[i],a[i+1],b[i+1],b[i])) for a,b in zip(rows,rows[1:]) for i in range(n)];o=frombm(bm,mat('#7C9ABA',.9,bump=('noise',1.2,.6),var=.35),smooth=False);return o
        grp('mount',mount);s.cab=0
        # озеро в разрезе
        def lake():
            box((40,30,.3),mat('#3E4A3A',.95,bump=('noise',3,1.),var=.25),loc=(0,6,-.15),bev=0);r=random.Random(8);[ball((q,q*.8,q*.6),mat('#56624E',.9,bump=('noise',6,.6)),16,loc=(r.uniform(-3.5,3.5),r.uniform(1.1,7),.05)) for q in[r.uniform(.10,.5) for _ in range(26)]]
            box((40,30,.25),mat('#E6F5FB',.3,emit=.8),loc=(0,6,4.6),bev=0);box((60,.1,20),mat('#2C7F9C',.9,emit=.35),loc=(0,11,0),bev=0);[tube([(x,y,0),(x+.15,y,.7),(x-.1,y,1.4),(x+.12,y,2.1+r.random())],.045,mat('#4E8A4A',.7),par=None,rad=[1,1.2,1,.2]) for x,y in[(r.uniform(-3.5,3.5),r.uniform(1.6,5)) for _ in range(22)]]
        grp('lake',lake);s.lb=grp('lake',lambda:[ball(1,mat('#DFF6FF',.05,alpha=.5,emit=.5),12) for _ in range(22)])
        # клетки
        cm=mat('#F2A7B4',.25,alpha=.34,emit=.18);cb=mat('#E88FA6',.35,alpha=.9);nu=mat('#8A4A9A',.4,emit=.12)
        s.CP=[(-.62,.0,.62),(.58,.1,.78),(-.02,.25,-.12),(-.86,.3,-.55),(.84,.15,-.38),(.10,.0,-1.05),(-.05,.35,1.35),(-.95,.4,1.55),(.98,.4,1.75),(-.80,.3,-1.65),(.95,.3,-1.50)]
        s.cel=grp('cell',lambda:[(lambda e:(ball((.44,.40,.44),cm,40,shape=lambda p,k=i:(p.x*(1+.06*math.sin(3*p.z+k)),p.y,p.z*(1+.06*math.sin(3*p.x+2*k))),par=e),ball((.13,.13,.13),nu,24,par=e,loc=(.06*math.sin(i),.0,.05)),e)[-1])(empty()) for i in range(len(s.CP))])
        s.spk=grp('spike',lambda:[cyl(.055,.62,ice,.004,seg=6,bev=.003) for _ in range(90)]);s.cgl=grp('cgl',lambda:[ball(1,gold,12) for _ in range(260)])
        # сахар
        sg=mat('#FFFDF4',.55,bump=('noise',60,.9),emit=.25);s.sc=grp('cubes',lambda:[box((.20,.20,.20),sg,bev=.018) for _ in range(14)])
        s.hand=grp('hand',lambda:(Hand('#D9956F',-1),tube([(0,0,0)]*4,.055,mat('#3F7F8C',.85,bump=('wave',40,.4,'X')))))
        # весна
        def spring():
            r=random.Random(21);gs=mat('#6FA84A',.7,var=.15);p=tube([(0,0,0),(.01,0,.12),(.05,0,.24)],.011,gs,rad=[1,.8,.15]);p.location=(0,0,-50)
            for i in range(520):
                a=r.uniform(0,6.28);q=.62+5.2*math.sqrt(r.random());d=dup(p,None,(q*math.cos(a),q*math.sin(a),0),(r.gauss(0,.15),r.gauss(0,.15),r.random()*6.28),(r.uniform(.7,1.6),)*3);s.gr.append(d)
            for i in range(26):
                a=r.uniform(0,6.28);q=r.uniform(.9,3.6);e=empty(None,(q*math.cos(a),q*math.sin(a),0));h=r.uniform(.28,.45);capsule((0,0,0),(0,0,h),.010,gs,par=e);c=mat(('#F4F0FA','#B58AD8','#FFE27A')[i%3],.5);[ball((.040,.022,.010),c,12,par=e,loc=(.045*math.cos(b),.045*math.sin(b),h+.008),rot=(0,-.4,b)) for b in[2*pi*k/6 for k in range(6)]];ball((.022,.022,.016),mat('#E8B83A',.6),12,par=e,loc=(0,0,h+.014));s.gr.append(e)
        s.gr=[];grp('spring',spring);s.pud=grp('puddle',lambda:cyl(1.5,.03,mat('#7FC6E0',.04,.2),loc=(.5,-3.3,.005),seg=80,bev=.01))
        s.ic=grp('block',lambda:ball((.62,.95,.50),mat('#CFEFFB',.06,alpha=.20,emit=.08),48,shape=lambda p:(math.copysign(abs(p.x)**.75,p.x),math.copysign(abs(p.y)**.75,p.y),p.z),loc=(0,.10,.16)))
        s.tng=grp('tng',lambda:tube([(0,0,0)]*4,.020,mat('#E27A8C',.3,sss=.1)))
        # рубильник «ЗИМА»
        def sw():
            e=empty(None,(0,0,0));box((.72,.16,1.05),mat('#E9ECEA',.35),par=e,loc=(0,0,.62),bev=.05);box((.34,.06,.50),mat('#2C363A',.5),par=e,loc=(0,-.075,.52),bev=.02);text('ЗИМА',.17,mat('#2C5E7A',.5),font=FT,par=e,loc=(0,-.086,1.0),rot=(YH,0,0));l=empty(e,(0,-.09,.52));box((.17,.20,.13),mat('#F8F8F4',.3),par=l,loc=(0,-.07,0),bev=.03);capsule((0,0,-.3),(0,0,.1),.06,mat('#6E4C34',.8),par=e);return e,l
        s.sw=grp('switch',sw)
        # индикатор «вода → лёд»
        s.bar=grp('bar',lambda:(box((.16,.05,1.5),mat('#1E3A44',.5),bev=.04),box((.11,.03,1.0),mat('#DDF4FF',.2,emit=1.2),bev=.0)))
    def frosty(s,k):
        """k 0..1 — сколько инея на спине; кожа сереет и голубеет"""
        rp=[n for n in s.F.m.node_tree.nodes if n.type=='VALTORGB'][0].color_ramp.elements
        if not hasattr(s,'c0'):s.c0=[tuple(e.color) for e in rp]
        for e,c in zip(rp,s.c0):q=lin('#8FA8B4');e.color=tuple(c[i]*(1-.55*k)+q[i]*.55*k*(.8 if e is rp[0] else 1.1) for i in range(3))+(1,)
        for i,(o,m) in enumerate(zip(s.fst,s.fm0)):
            if i==0:continue
            q=clamp((k*1.15-(i/len(s.fst))*1.0)*8);o.matrix_basis=m@M.Scale(max(.001,q),4)
    def iceg(s,k,cap=1):
        for o,p in s.cr:
            if p is None:continue
            c,n,l,r=p;q=clamp((k-r)*5) if k<1 else 1;q*=cap;ln=l*(.55+.9*max(0,k-.5));o.matrix_basis=T_(c+n*.05*ln*q)@n.to_track_quat('Z','Y').to_matrix().to_4x4()@M.Diagonal((q*1.25+.001,q*1.25+.001,ln*q+.001,1))
    def snowfall(s,t,c=(0,0,1),sz=(3,3,2.6),r0=.012):
        for i,o in enumerate(s.fl):r=random.Random(i);x,y,z0=r.uniform(-1,1)*sz[0],r.uniform(-1,1)*sz[1],r.random();z=(z0-t*.16*(.7+.6*r.random()))%1;o.location=(c[0]+x+.12*math.sin(t*1.3+i),c[1]+y,c[2]-sz[2]/2+sz[2]*z);o.scale=(r0*r.uniform(.6,1.4),)*3
    def cover(s,k,wht=False):
        """листья ложатся на лягушку: k 0..1"""
        for i,(o,(x,y,rz,a,b)) in enumerate(zip(s.cov,s.cvp)):
            q=E(k*2.2-i*.075);h=.50*math.exp(-(x/.30)**2*.6-((y-.05)/.45)**2)+.03+.006*i;o.location=(x+.5*(1-q)*math.sin(i*2.1),y+.4*(1-q),h+1.1*(1-q));o.rotation_euler=(a-(y-.05)*1.0+2*(1-q),b+x*1.7,rz+(1-q)*2);o.scale=(.72,)*3
    def heart(s,t,beats,amp=1):
        """beats — времена ударов"""
        q=0
        for b in beats:
            d=t-b
            if 0<=d<.5:q=max(q,math.exp(-d*9)*math.sin(min(1,d/.07)*pi/2)+.45*math.exp(-abs(d-.17)*26)*(d>.1))
        k=1+.42*q*amp;s.h.scale=(k,k,1+.30*q*amp);return q
    def flow(s,t,k=1,spd=.5,n=150):
        """частицы сахара по сосудам"""
        for i,o in enumerate(s.gl):
            p=s.vp[i%5];j=(i*.618+t*spd*(.7+.5*((i*.37)%1)))%1;f=j*(len(p)-1);a=min(int(f),len(p)-2);c=V(p[a]).lerp(V(p[a+1]),f-a)+V((math.sin(i*3.1),math.cos(i*1.7),math.sin(i*2.3)))*.016;v=clamp((k-(i/150)*.9)*6);o.location=s.X.body.matrix_world@c;o.scale=(.0125*v+.0001,)*3
    def xmood(s,warm=0):
        s.mood(mix_hex('#123B4C','#5A2F58',warm),.75,(0,0,1),0,key=(-1.2,-1.8,2.2),ke=42,rim=(1.4,1.5,1.5),re=55,rc='#9FE0FF' if warm<.5 else '#FFD9A0',tgt=(0,0,.25))
    def winter(s,se=1.5,tgt=(0,0,.3),ke=18):s.mood('#B9CEDB',.85,(-.6,-.5,.45),se,'#DCEBFF',(.9,-1.8,1.6),ke,'#FFFFFF',None,0,tgt=tgt)
    def autumn(s,tgt=(0,0,.3),ke=20):s.mood('#C4CDC8',.85,(-.6,-.5,.55),1.7,'#FFE7C4',(.9,-1.8,1.6),ke,'#FFF1DC',None,0,tgt=tgt)
    def springl(s,tgt=(0,0,.3),ke=22):s.mood('#BFE2EE',.70,(-.5,-.55,.7),2.6,'#FFF0CC',(.9,-1.8,1.6),ke,'#FFF6E0',None,0,tgt=tgt)
    def frame(s,sh,t,d,cam):
        u=t/d;bl=lambda *a:blinks(t,*a);F,X=s.F,s.X;s.bar[0].location=(0,0,-50);s.bar[1].location=(0,0,-50);s.snow.location=(0,0,-.1);s.pud.location=(.5,-3.3,.005)
        for o in s.lit:pass
        FR=('soil','leavesW','F','frost','flakes','treesW')
        if sh in('f01','f03','f16'):
            vis(*FR);s.winter();F.pose(Rz(-.55),blink=.0,curl=1);s.frosty(1);s.snowfall(t+2,(0,-.3,.9),(1.6,1.6,1.8),.010);e=V((-.28,-.27,.43))
            if sh=='f01':aim(cam,mix((-.9,-3.0,1.35),(-.55,-1.75,.75),E(u)),mix((0,0,.28),(-.05,-.1,.27),E(u)),lens=36)
            elif sh=='f03':aim(cam,mix(e+V((-.62,-.98,.16)),e+V((-.42,-.66,.10)),E(u)),e+V((.03,.0,-.03)),lens=38)
            else:aim(cam,mix((.55,-1.6,.55),(.1,-1.5,.50),E(u)),(-.08,-.1,.30),roll=.05,lens=36)
        elif sh in('f02','f11','f12','f13','f09','f18','f23','f24','f25'):
            vis('X',*(['ice'] if sh in('f02','f09','f12','f13','f23','f24') else []),*(['sug'] if sh=='f18' else []),*(['bar'] if sh=='f13' else []));wm=E((t-.1)/1.7)*.5 if sh=='f24' else .6 if sh=='f25' else 0;s.xmood(wm);X.pose(M.Identity(4),curl=1);c=X.body.matrix_world@V((0,-.07,.27));s.lv.scale=(1,)*3
            bt={'f11':(.05,.55,1.25),'f24':(.12,.94,1.72),'f25':[.10+.42*i for i in range(8)],'f18':(.2,1.3,2.5,3.8),'f09':(.1,.8,1.5)}.get(sh,());s.heart(t,bt,1.0 if sh!='f25' else .9)
            if sh=='f02':s.iceg(1);aim(cam,mix((.9,-1.5,1.0),(.45,-.95,.70),E(u)),c,lens=36)
            elif sh=='f09':s.iceg(E(u*1.1)*.75);aim(cam,mix((-1.0,-1.9,1.25),(-.6,-1.5,1.0),E(u)),(0,-.02,.20),lens=36)
            elif sh=='f11':aim(cam,mix((.5,-1.25,.80),(.25,-.85,.55),E(u)),c,lens=36)
            elif sh=='f12':s.iceg(E(u*1.3));aim(cam,mix((.25,-.85,.55),(.15,-.72,.50),E(u)),c,lens=36)
            elif sh=='f13':
                k=E((t-.3)/2.3);s.iceg(.15+.85*k);a=-.8+.55*u;aim(cam,(1.95*math.sin(a),-1.95*math.cos(a),1.15),(0,0,.24),lens=36);rt=cam.rotation_euler.to_matrix();pc=V(cam.location)+rt@V((0,0,-1.7))+rt@V((.0,-.38,0));q=rt.to_4x4();h=.96*.65*k+.01;h*=.72;s.bar[0].matrix_basis=T_(pc)@q@M.Rotation(YH,4,'Z')@M.Rotation(YH,4,'X')@M.Diagonal((.42,.4,.53,1));s.bar[1].matrix_basis=T_(pc+rt@V((-.36+h*.5,0,.05)))@q@M.Rotation(YH,4,'Z')@M.Rotation(YH,4,'X')@M.Diagonal((.42,.4,h,1))
            elif sh=='f18':
                k=E((t-1.5)/1.6);g=1+.10*max(0,math.sin(t*7))*(t>1.1);s.lv.scale=(g,)*3;s.flow(t,k);aim(cam,mix(mix((.7,-1.3,1.15),(.4,-1.1,1.0),E(t/1.4)),(-.7,-1.9,1.35),E((t-1.5)/1.8)),mix((0,.1,.22),(0,-.05,.20),E((t-1.5)/1.8)),lens=36)
            elif sh=='f23':s.iceg(.45);aim(cam,mix((.5,-1.3,.75),(.3,-.85,.55),E(u)),c,lens=36)
            elif sh=='f24':s.iceg(.45*(1-E(u*1.2)));aim(cam,mix((.3,-.85,.55),(.10,-.66,.45),E(u)),c,lens=36)
            else:aim(cam,mix((.2,-.8,.5),(.8,-2.0,1.25),E(u)),mix(c,V((0,0,.25)),E(u)),lens=36)
        elif sh=='f04':
            vis('mount','snowf','treesW','flakes');s.mood('#B5CCDC',.65,(-.7,-.4,.35),1.8,'#FFE3CC',None,0);s.snowfall(t,(0,-1,3.2),(4,4,6.5),.022);aim(cam,mix((1.5,-9,4.6),(-.5,-5.5,2.6),E(u)),mix((0,12,4.4),(0,12,3.4),E(u)),lens=30)
        elif sh=='f05':
            vis('lake','G');s.mood('#2F7C96',.85,(-.3,-.4,1),1.1,'#BFEFFF',(0,-2,3),60,'#BFEFFF',None,0,tgt=(0,1,.3))
            for i,(g,(x,y,r_)) in enumerate(zip(s.G,((-.62,-.1,.35),(.55,.55,-.45),(-.15,1.7,.1)))):g.pose(T_((x,y,0))@Rz(r_),curl=.7,blink=max(.45,blinks(t,.5+.5*i)),throat=.5+.5*math.sin(t*3+i))
            for i,o in enumerate(s.lb):r=random.Random(i);z=(r.random()+t*.16)%1;o.location=(r.uniform(-1.6,1.6)+.05*math.sin(t*3+i),r.uniform(-.6,2.5),.2+4.2*z);o.scale=(.022*r.uniform(.5,1.6),)*3
            aim(cam,mix((.3,-3.0,2.9),(.0,-3.2,1.25),E(u*1.15)),mix((0,1.5,2.5),(0,.4,.55),E(u*1.15)),lens=32)
        elif sh in('f06','f07','f08','f10'):
            vis('soil','leaves','F',*(['cover'] if sh!='f08' else []),*(['frost'] if sh!='f06' else []),*(['flakes'] if sh!='f10' else []),'treesA')
            if sh=='f06':
                s.autumn();q=min(1,t/1.15);hp=(q*2)%1 if q<1 else 0;z=.16*4*hp*(1-hp);y=mix(.95,0,(math.floor(q*2)+E(hp))/2 if q<1 else 1);c=E((t-1.15)/.35);s.frosty(0);F.pose(T_((0,y,z))@Rz(.35),curl=c,jump=.45*4*hp*(1-hp),blink=mix(0,.55,E((t-1.7)/.5)) if t>1.2 else 0,throat=.5+.5*math.sin(t*14));s.cover(E((t-1.2)/1.5));s.snowfall(t,(0,0,1),(2,2,2.6),.010);aim(cam,mix((1.2,-2.5,1.25),(.75,-2.1,.95),E(u)),mix((0,.3,.28),(0,0,.28),E(u)),lens=35)
            elif sh=='f07':
                k=E((t-.2)/1.2);s.mood(mix_hex('#C4CDC8','#A9C6DA',k),.85,(-.6,-.5,.5),1.5,mix_hex('#FFE7C4','#CFE4FF',k),(.9,-1.8,1.6),18,'#FFFFFF',None,0,tgt=(0,0,.3));F.pose(Rz(.35),curl=1,blink=.55+.45*bl(.8),throat=.3);s.cover(1);s.frosty(.35*k);s.snowfall(t*1.5,(0,0,1),(2,2,2.6),.016);aim(cam,mix((.6,-2.3,1.2),(.45,-1.7,.75),E(u)),(0,-.1,.26),lens=35)
            elif sh=='f08':
                k=E((t-.2)/1.2);s.winter(1.2);F.pose(Rz(.35),curl=.6,blink=.5,wig=.10*max(0,1-t/1.0)*abs(math.sin(t*16)));s.frosty(.10+.45*k);h=F.fl[0][2][1].location.copy();s.snowfall(t,(0,-.5,.5),(1,1,1.4),.006)
                for i,o in enumerate(s.fst[1:130]):
                    r=random.Random(i);a=r.uniform(-.2,3.3);q=r.random();T=F.fl[0];p0=V(T[0].data.splines[0].points[1].co[:3]).lerp(h,q) if i%2 else V(T[2][i%4].location);o.parent=None;o.matrix_basis=T_(p0+V((math.cos(a)*.035,-abs(math.sin(a))*.02,.032*math.sin(a)+.01)))@M.Rotation(r.random()*6,4,'X')@Rz(r.random()*6)@M.Scale(.9*clamp((k*1.4-(1-q))*4)+.001,4)
                aim(cam,mix(h+V((-.25,-.85,.40)),h+V((-.12,-.55,.24)),E(u)),h+V((.03,.05,.02)),lens=38)
            else:
                s.winter(1.3);b=math.sin(t*6)*max(0,1-t/.75);F.pose(Rz(.95),curl=1,blink=.75,throat=.9*max(0,b));s.cover(1);s.frosty(.7);aim(cam,mix((-.55,-1.7,.55),(-.30,-1.35,.42),E(u)),(.20,-.25,.26),lens=36)
            if sh!='f08':
                for i,o in enumerate(s.fst[1:],1):
                    if o.parent is None:o.parent=F.body
        elif sh=='f14':
            vis(*FR,'hand');s.winter(1.4);F.pose(Rz(-.55),curl=1);s.frosty(1);s.snowfall(t,(0,0,1),(1.6,1.6,1.8),.009);H_,arm=s.hand;k=0
            for b in(.55,1.0,1.45):k=max(k,1-abs(t-b)/.14)
            k=E(k);tp=V((.02,.02,.405+.15*(1-k)));H_.pose(curl=1.35,index=.75,thumb=.9,spread=0);dn=V((-.45,.10,-1)).normalized();w=tp-dn*.30+V((.05,-.02,.03));m=H_.place(w,dn,(-.9,.1,.45));H_.e.matrix_basis=m@M.Scale(2.1,4);b0=w-dn*.02;settube(arm,[b0,b0+V((.18,-.02,.16)),b0+V((.55,-.05,.42)),b0+V((1.2,-.1,.95))],[1.5,1.8,2.1,2.3]);j=.004*math.sin(t*90)*max(0,k);aim(cam,mix((-.7,-2.1,1.15),(-.5,-1.8,.95),E(u))+V((0,0,j)),(.08,0,.45),lens=36)
        elif sh in('f15','f19','f20'):
            vis('cell','spike',*(['cgl'] if sh!='f15' else []));s.mood('#5A2A3A' if sh=='f15' else '#4A2F4A',1.0,(0,0,1),0,key=(-1.5,-2.5,2),ke=80,rim=(1.5,1.5,1),re=40,tgt=(0,0,0));K=E((t-.25)/1.2) if sh=='f15' else 0
            for i,(e,p) in enumerate(zip(s.cel,s.CP)):
                q=1-.42*E((K-.45)*2.2) if sh=='f15' else 1;w=.03*math.sin(t*2+i);e.location=(p[0]+.02*math.sin(t*1.1+i),p[1],p[2]+w*.6);e.scale=((1+w)*(1+.1*(1-q)),1,(1-w)*q);e.rotation_euler=(0,.2*(1-q)*(-1)**i,0)
            for i,o in enumerate(s.spk):
                r=random.Random(i);c=V(s.CP[i%len(s.CP)]);a=r.uniform(0,6.28);dr=V((math.cos(a),r.uniform(-.5,.1),math.sin(a))).normalized()
                if sh=='f15':k=clamp((K-.5*r.random())*2.5);o.matrix_basis=T_(c+dr*mix(.85,.47,k))@(-dr).to_track_quat('Z','Y').to_matrix().to_4x4()@M.Scale(max(.001,k)*1.1,4)
                else:
                    k=(0 if sh=='f19' else E((t-.1-.9*r.random())/.8));tn=V((-dr.z,r.uniform(-.3,.3),dr.x));o.matrix_basis=T_(c+dr*.535+V((0,-.1,0)))@tn.to_track_quat('Z','Y').to_matrix().to_4x4()@M.Diagonal((k*.8+.001,k*.8+.001,k*.62+.001,1))
            if sh!='f15':
                for i,o in enumerate(s.cgl):
                    r=random.Random(i);e=s.cel[i%len(s.CP)];a,b=r.uniform(0,6.28),r.uniform(-1.4,1.4);q=.33*r.random()**.5;c=e.location+V((q*math.cos(a)*math.cos(b),q*math.sin(a)*math.cos(b)*.9-.02,q*math.sin(b)));st=e.location+V((math.cos(a)*1.2,-.5,math.sin(a)*1.2));k=E((t-.1-1.3*r.random())/.7) if sh=='f19' else 1;o.location=st.lerp(c,k)+V((.012*math.sin(t*3+i),0,.012*math.cos(t*2.6+i)));o.scale=(.027*(k>0)+.0001,)*3
            aim(cam,mix((.35,-3.9,.3),(0,-3.0 if sh!='f20' else -3.3,.1),E(u)),(0,0,.05),roll=.05*math.sin(t),lens=36)
        elif sh=='f17':
            vis(*FR,'cubes');s.winter(1.5);F.pose(T_((-.42,.10,0))@Rz(-.10),curl=1);s.frosty(1);s.snowfall(t,(0,0,1),(1.6,1.6,1.8),.008);pos=[(x,y,0) for x in(-.23,0,.23) for y in(0,.22)]+[(x,.11,1) for x in(-.12,.12)]+[(0,.11,2)]+[(-.48,.05,0),(.50,-.05,0),(.42,.28,0),(-.44,.30,0),(.12,-.30,0)]
            for i,(o,(x,y,l)) in enumerate(zip(s.sc,pos)):q=E((t-.05-.045*i)/.28);o.location=(.47+.8*x,-.42+.8*y,.09+.164*l+1.3*(1-q));o.rotation_euler=((1-q)*3,0,.15*math.sin(i*2.1)+(1-q)*2);o.scale=(.8,)*3 if q>0 else (.001,)*3
            aim(cam,mix((.6,-2.9,1.25),(.3,-2.45,.95),E(u)),(-.03,-.2,.30),lens=34)
        elif sh=='f21':
            vis('snowf','drift','F','frost','leavesW','soil','flakes','treesW');n=(t*1.35)%1;day=.5+.5*math.cos(2*pi*t*1.35);s.mood(mix_hex('#20344E','#B9CEDB',day),.35+.25*day,(math.cos(2*pi*n),-.5,.5),.3+1.5*day,mix_hex('#8FB4E8','#FFF0DC',day),(.9,-1.8,1.6),6+12*day,'#FFFFFF',None,0,tgt=(0,0,.3));F.pose(Rz(-.55),curl=1);s.frosty(1);s.dr.location=(0,0,mix(-.30,.34,E(u)));s.snow.location=(0,0,-.3);s.snowfall(t*3,(0,-.5,1),(1.8,1.8,2.2),.016);aim(cam,mix((-.9,-2.7,1.5),(-.2,-3.0,1.7),E(u)),(0,0,.35),lens=35)
        elif sh=='f22':
            k=E((t-.15)/1.4);vis('soil','leaves','F','frost','spring','treesS','drift','block','puddle');s.springl();F.pose(Rz(-.35),curl=1);s.frosty(1-k);s.dr.location=(0,0,mix(.05,-.45,k));s.ic.scale=(mix(1,.55,k),mix(1,.6,k),mix(1,.12,k));s.pud.location=(.5,-3.3,mix(-.2,.005,k))
            for i,o in enumerate(s.gr):
                if 'z' not in o:o['z']=o.scale[0]
                q=o['z']*clamp(k*1.7-(i%17)/25);o.scale=(q+.001,)*3
            aim(cam,mix((.9,-2.8,1.5),(.4,-2.3,1.0),E(u)),(0,0,.28),lens=35)
        elif sh in('f26','f27','f30'):
            vis('soil','leaves','F','spring','treesS','puddle',*(['F2'] if sh=='f27' else []));s.springl();s.frosty(0)
            for o in s.gr:
                if 'z' not in o:o['z']=o.scale[0]
                o.scale=(o['z'],)*3
            if sh=='f26':q=E(t/.9);b=max(0,math.sin((t-.15)*5.2));w=E((t-1.35)/.2);F.pose(Rz(-.25),curl=1-.75*E((t-.2)/.8),blink=max(1-E((t-.25)/.35),bl(1.1)),throat=1.3*b,breath=b,wig=w*(.55+.45*math.sin(t*13)),look=(.10*math.sin(t*2),0));aim(cam,mix((.35,-1.75,.70),(-.25,-1.65,.62),E(u)),(-.06,-.15,.27),lens=36)
            elif sh=='f27':
                q=clamp((t-.18)/.55);z=.75*4*q*(1-q);y=mix(0,-1.55,q);s2=clamp((t-.95)/.45);z2=.5*4*s2*(1-s2);y=y-.85*s2;jm=max(4*q*(1-q),4*s2*(1-s2));F.pose(T_((mix(0,-.10,q),y,z+z2))@Rz(.05),curl=.35*(t<.18),jump=jm,throat=.4,tilt=.25*(q>.6)*(q<1));s.F2.pose(T_((-1.0,-3.4,0))@Rz(2.41),blink=bl(.5,1.35),throat=.5+.5*math.sin(t*16));aim(cam,mix((2.8,-3.1,1.0),(3.0,-4.7,1.15),E(u)),mix((.0,-.75,.42),(-.45,-2.75,.36),E(u)),lens=34)
            else:F.pose(Rz(-.12),curl=.15,blink=0,throat=.5+.5*math.sin(t*12),look=(0,0),tilt=-.04);w=max(0,1-abs(t-.75)/.18);e=F.eyes[0];e[1].rotation_euler=(-mix(.75,-.42,w),0,0);e[2].rotation_euler=(mix(.62,.36,w),0,0);aim(cam,mix((.12,-2.0,.72),(.04,-1.65,.62),E(u)),(0,-.1,.33),lens=36)
        elif sh in('f28','f29'):
            k=0 if sh=='f28' else E((t-.95)/.12)
            if sh=='f28':vis(*FR);s.winter();F.pose(Rz(.45),curl=1,blink=0);s.frosty(1);s.snowfall(t*2,(0,-.3,.9),(1.6,1.6,1.8),.014);aim(cam,mix((.9,-2.2,1.0),(.3,-2.2,.85),E(u)),(0,0,.28),lens=36)
            else:
                on=k>.5;vis('soil','F','switch','tng',*(['leaves','spring','treesS'] if on else ['leavesW','frost','flakes','treesW']))
                if on:
                    s.springl()
                    for o in s.gr:
                        if 'z' not in o:o['z']=o.scale[0]
                        o.scale=(o['z'],)*3
                else:s.winter()
                s.frosty(1-k);s.snowfall(t*2,(0,-.3,.9),(1.6,1.6,1.8),.014);j=E((t-.55)/.35)*(1-E((t-1.1)/.3));e,l=s.sw;e.matrix_basis=T_((.62,-.05,0))@Rz(-.30);l.rotation_euler=(mix(.45,-.45,k),0,0);F.pose(T_((-.22,.05,0))@Rz(.55),curl=1-.7*E((t-.4)/.3) if t>.4 else 1,blink=bl(1.5),wig=0);j=E((t-.80)/.14)*(1-E((t-1.0)/.18));m0=F.body.matrix_world@V((0,-.57,.325));m1=m0.lerp(e.matrix_basis@V((0,-.27,.56)),j);settube(s.tng,[m0+V((-.03,.05,0)),m0,m0.lerp(m1,.5)+V((0,-.02,.05*j)),m1],[1,1,.8,1.5]);s.tng.hide_render=j<.02
                aim(cam,mix((.25,-3.0,1.15),(.2,-2.6,1.0),E(u)),(.14,0,.52),lens=35)
def mix_hex(a,b,t):
    t=clamp(t);return '#'+''.join('%02X'%int(round(int(a[i:i+2],16)*(1-t)+int(b[i:i+2],16)*t)) for i in(1,3,5))
if __name__=='__main__':main(World,S,world='#B9CEDB',strength=.55)
