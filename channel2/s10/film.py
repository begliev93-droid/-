"""Ролик 10 «Почему космонавт не мог вернуться в корабль» (Леонов, 1965).  python film.py still|render OUT [план…]
Космонавт в кадре всегда «стоит» в своих осях — поворачиваются корабль, Земля и камера."""
import sys,os;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+'/../engine')
from kit import *
TOTAL=63.4
B=[('g01',0),('g02',2.28),('g03',4.75),('g04',7.18),('g05',10.62),('g06',12.18),('g07',14.4),('g08',16.9),('g09',19.45),('g10',23.2),('g11',25.16),('g12',26.94),('g13',28.46),('g14',30.15),('g15',31.2),('g16',33.26),('g17',34.66),('g18',37.2),('g19',39.4),('g20',42.05),('g21',43.95),('g22',45.4),('g23',47.3),('g24',50.3),('g25',51.7),('g26',53.1),('g27',55.16),('g28',57.84),('g29',59.95),('g30',61.78)]
S=shots(B,TOTAL)
BELOW=T_((0,0,.90));ABOVE=lambda z:T_((0,0,z))@M.Rotation(pi,4,'Y')
class World(Base):
    def __init__(s):
        s.lights();R=random.Random(4);wht=mat('#ECEBE4',.8,bump=('noise',26,.5));gl=mat('#CDD2CF',.7);gr=mat('#9AA3A6',.4,.6);dk=mat('#1D262B',.5);met=mat('#B9C2C6',.3,.85);org=mat(OR,.35,emit=.35);red=mat('#9C1F2C',.6);blu=mat('#3A6EA5',.5);crm=mat('#F1EAD6',.5)
        def leo():
            P=Person(skin='warm',cloth='#ECEBE4',pants='#ECEBE4',knit=False,width=1.12,hair='#6B4A30',eye='#4C86A8',cap='#F4F1E8',nose=1.1,jaw=.10,face=(1.08,1,.98),brow=1.15)
            s.sh=empty(P.tor,(0,0,.20));loft([(-.34,.120,.100),(-.31,.160,.135),(-.20,.185,.150),(0,.190,.155),(.14,.190,.150),(.22,.165,.125),(.275,.12,.10)],wht,par=s.sh)
            torus(.135,.024,met,par=P.tor,loc=(0,0,.515))
            # шлем: белая скорлупа с вырезом + прозрачный щиток
            bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=64,v_segments=44,radius=1);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.y<-.25 and (v.co.x/.72)**2+((v.co.z-.02)/.66)**2<1 or v.co.z<-.9],context='VERTS')
            for v in bm.verts:v.co=V((v.co.x*.225,v.co.y*.235,v.co.z*.240))
            o=frombm(bm,mat('#F4F3EC',.3),par=P.head,loc=(0,.015,.0));o.modifiers.new('m','SMOOTH').iterations=4;o.modifiers.new('s','SOLIDIFY').thickness=.014
            tube([(.225*.74*math.cos(a),-.235*math.sqrt(max(.05,1-(.74*math.cos(a))**2-(.02+.68*math.sin(a))**2))+.008,.24*(.02+.68*math.sin(a))) for a in[2*pi*i/32 for i in range(33)]],.011,met,par=P.head,nurbs=False)
            s.glass=ball((.218,.232,.233),mat('#CFEAF5',.04,alpha=.07),48,par=P.head,loc=(0,.012,0))
            for i,c in enumerate('СССР'):a=(i-1.5)*.20;text(c,.050,red,font=FT,par=P.head,loc=(.215*math.sin(a),-.178*math.cos(a)-.004,.190),rot=(pi/2-.72,0,a*.8))
            b=mat('#E2E3DC',.7,bump=('noise',12,.3));s.pack=empty(P.tor,(0,0,0));box((.36,.17,.52),b,par=s.pack,loc=(0,.255,.22),bev=.05);[cyl(.055,.40,met,par=s.pack,loc=(x,.35,.22),bev=.02) for x in(-.09,.09)]
            tube([(-.15,.24,.42),(-.26,.06,.40),(-.20,-.14,.30),(-.10,-.19,.20)],.017,mat('#B9C2C6',.5),par=P.tor)
            # грудь: прибор кислорода и КЛАПАН
            s.kit=empty(s.sh,(0,-.152,0));box((.10,.03,.10),mat('#C4CBC9',.5),par=s.kit,loc=(-.075,.0,.03),bev=.012);cyl(.034,.012,crm,par=s.kit,loc=(-.075,-.02,.035),rot=(YH,0,0));box((.004,.004,.026),red,par=s.kit,loc=(-.07,-.028,.044),rot=(0,.5,0),bev=0)
            cyl(.046,.016,met,par=s.kit,loc=(.085,-.004,.03),rot=(YH,0,0));s.vk=empty(s.kit,(.085,-.022,.03));cyl(.032,.034,org,.029,par=s.vk,rot=(YH,0,0),bev=.005);[box((.010,.030,.012),org,par=s.vk,loc=(.032*math.cos(a),0,.032*math.sin(a)),rot=(0,-a,0),bev=.003) for a in[i*pi/4 for i in range(8)]]
            box((.30,.02,.035),mat('#C9CFC9',.6),par=s.sh,loc=(0,-.150,-.10),bev=.005);box((.05,.03,.045),met,par=s.sh,loc=(0,-.162,-.10),bev=.006)
            for i in(0,1):
                paint(P.hand[i].e,gl);c=P.arm[i][2];c.data.materials[0]=blu;c.scale=(1.2,)*3;P.leg[i][1].data.materials[0]=mat('#C9CDC8',.6)
            return P
        s.L=grp('L',leo)
        def eng():
            P=Person(skin='light',hair='#3A2A20',eye='#5A6E4A',cloth='#C9D3D6',style='side',knit=False,pants='#2E3840',nose=1.2,jaw=.2,width=1.04);box((.045,.012,.26),mat('#3C5A6A',.6),par=P.tor,loc=(0,-.124,.30),rot=(-.06,0,0),bev=.004);torus(.155,.010,dk,par=P.head,loc=(0,.01,.03),rot=(0,pi/2,pi/2),scale=(1.15,1,1));[cyl(.045,.03,dk,par=P.head,loc=(x,.0,-.005),rot=(0,YH,0),bev=.01) for x in(-.16,.16)];capsule((.145,-.02,-.03),(.07,-.165,-.095),.006,dk,par=P.head);ball((.014,.014,.014),dk,12,par=P.head,loc=(.066,-.17,-.098));return P
        s.C=grp('C',eng);people(L=s.L,C=s.C)
        grp('stars',lambda:stars(R));s.earth=grp('earth',lambda:ball(1,earthmat(2.2,.30),192));s.atm=grp('earth',lambda:ball(1,mat('#6FC0F0',.5,emit=.5,alpha=.16),128))
        # корабль: начало координат — край открытого люка, ось шлюза −Z
        def ship():
            e=empty();fab=mat('#D9CDA8',.75,bump=('noise',22,.5));sil=mat('#A9B7A6',.55,.25,bump=('noise',9,.5));inn=mat('#3A3F3C',.9)
            for i in range(26):a=2*pi*i/26;capsule((.475*math.cos(a),.475*math.sin(a),-.14),(.475*math.cos(a),.475*math.sin(a),-1.95),.064,fab,par=e)
            loft([(-2.0,.43,.43),(-1.,.43,.43),(-.02,.43,.43)],inn,par=e,cap=False,seg=48);torus(.455,.055,met,par=e,loc=(0,0,-.05),seg=80);torus(.395,.026,mat('#5E6E70',.4,.5),par=e,loc=(0,0,-.005),seg=80);torus(.49,.05,fab,par=e,loc=(0,0,-1.98))
            [cyl(.018,.03,met,par=e,loc=(.455*math.cos(a),.455*math.sin(a),.0),bev=.003) for a in[2*pi*(i+.5)/16 for i in range(16)]]
            ball((1.15,1.15,1.15),sil,56,par=e,loc=(0,0,-3.08));torus(1.14,.03,met,par=e,loc=(0,0,-3.08));[torus(.22,.03,met,par=e,loc=(1.02*math.cos(a),1.02*math.sin(a),-2.62),rot=(0,pi/2-.45,0) if 0 else (V((math.cos(a),math.sin(a),.45)).to_track_quat('Z','Y').to_euler())) for a in(-1.2,.6,2.6)]
            [ball((.20,.20,.06),mat('#0E2A3A',.1),24,par=e,loc=(1.04*math.cos(a),1.04*math.sin(a),-2.60),rot=V((math.cos(a),math.sin(a),.45)).to_track_quat('Z','Y').to_euler()) for a in(-1.2,.6,2.6)]
            cyl(.95,.7,mat('#8C9A92',.5,.4),1.12,par=e,loc=(0,0,-4.5),seg=48,bev=.02);cyl(1.12,.5,mat('#C4CBC6',.5,.3),1.0,par=e,loc=(0,0,-3.95),seg=48,bev=.02)
            for a in(.3,2.2,4.1):c,q=math.cos(a),math.sin(a);capsule((c*1.05,q*1.05,-3.6),(c*2.1,q*2.1,-2.7),.014,met,par=e);ball((.03,.03,.03),met,12,par=e,loc=(c*2.1,q*2.1,-2.7))
            s.lid=empty(e,(0,.47,.03));cyl(.41,.05,mat('#C4CBC6',.45,.3),par=s.lid,loc=(0,-.47,0),seg=64,bev=.015);torus(.30,.018,met,par=s.lid,loc=(0,-.47,.035));[capsule((0,-.47,.05),(.26*math.cos(a),-.47+.26*math.sin(a),.05),.014,met,par=s.lid) for a in(0,pi/2,pi,-pi/2)];box((.16,.10,.06),met,par=s.lid,loc=(0,0,0),bev=.01)
            # камера на кронштейне
            capsule((-.52,-.1,-.05),(-.75,-.15,.35),.014,met,par=e);box((.09,.13,.10),dk,par=e,loc=(-.76,-.15,.40),rot=(0,0,-.5),bev=.01);cyl(.028,.05,met,par=e,loc=(-.72,-.22,.40),rot=(YH,0,.5))
            return e
        s.ship=grp('ship',ship);s.teth=grp('teth',lambda:tube([(0,0,0)]*14,.0115,mat('#E2C98A',.6)));s.hook=grp('teth',lambda:torus(.03,.008,met))
        s.puff=grp('puff',lambda:[ball(1,mat('#F4FBFF',1,emit=.5,alpha=.12),16) for _ in range(170)])
        s.bub=grp('bub',lambda:[ball(1,mat('#8FD8FF',.3,emit=1.3,alpha=.75),14) for _ in range(70)])
        # перчатка и ботинок в разрезе
        tr=mat('#E9F2F4',.12,alpha=.30,emit=.06);sk=mat('#D9956F',.5,sss=.15)
        def glove():
            a=Hand('#D9956F',1);b=Hand('#FFFFFF',1);paint(b.e,tr);c=tube([(0,0,-.1)]*4,.040,sk);d=tube([(0,0,0)]*4,.066,tr);t=torus(.062,.012,blu);return a,b,c,d,t
        s.gv=grp('glove',glove)
        def boot():
            e=empty();ball((.085,.17,.10),tr,40,shape=lambda p:(p.x,p.y,max(p.z,-.55)),par=e,loc=(0,-.07,.055));loft([(.05,.085,.095),(.18,.082,.088),(.34,.090,.095),(.62,.11,.115)],tr,par=e,cap=False);ball((.088,.172,.022),mat('#5E6E70',.6),40,par=e,loc=(0,-.07,.0));torus(.088,.010,blu,par=e,loc=(0,0,.27));f=empty(e);k=mat('#C4BBA8',.9,bump=('noise',60,.5));ball((.048,.118,.046),k,32,shape=lambda p:(p.x*(1+.15*max(0,-p.y)),p.y,max(p.z,-.7)),par=f,loc=(0,-.055,.035));capsule((0,.015,.05),(0,.01,1.1),.042,k,.055,par=f);return e,f
        s.bt=grp('boot',boot)
        # прибор-циферблат
        def dial(nm,n,lab,red_from=None):
            def f():
                e=empty();cyl(1.0,.16,dk,par=e,rot=(YH,0,0),seg=96,bev=.03);torus(1.0,.07,met,par=e,rot=(YH,0,0),loc=(0,-.06,0),seg=96);cyl(.93,.02,crm,par=e,rot=(YH,0,0),loc=(0,-.085,0),seg=96)
                for i in range(n+1 if red_from else n):
                    a=(-2.2+4.4*i/n) if red_from else 2*pi*i/n;bad=red_from and i<=red_from;big=i%5==0;box((.05 if big else .022,.01,.16 if big else .09),red if bad else dk,par=e,loc=(.80*math.sin(a),-.10,.80*math.cos(a)),rot=(0,a,0),bev=0)
                if lab:text(lab,.15,dk,font=FT,par=e,loc=(0,-.10,-.40),rot=(YH,0,0))
                h=empty(e,(0,-.12,0));box((.045,.012,.74),red if red_from else dk,par=h,loc=(0,0,.27),bev=.005);cyl(.07,.03,dk,par=h,rot=(YH,0,0));h2=empty(e,(0,-.115,0))
                if not red_from:box((.065,.012,.50),dk,par=h2,loc=(0,0,.18),bev=.005);[text(str(k),.17,dk,font=FT,par=e,loc=(.60*math.sin(k*pi/6),-.10,.60*math.cos(k*pi/6)),rot=(YH,0,0)) for k in range(1,13)]
                return e,h,h2
            return grp(nm,f)
        s.ox=dial('ox',20,'КИСЛОРОД',5);s.ck=dial('ck',60,None)
        # комната управления
        def ctrl():
            w=mat('#5E7F86',.9);box((7,.1,3.4),w,loc=(0,2.4,1.7),bev=0);box((7,7,.1),mat('#7A6E5C',.7),loc=(0,0,-.05),bev=0);box((3.1,.06,1.7),dk,loc=(0,2.33,1.95),bev=.02);box((2.95,.03,1.55),mat('#123F4C',.4,emit=.5),loc=(0,2.30,1.95),bev=0);ln=mat('#7FE0C0',.4,emit=2);tube([(-1.45+.05*i,2.27,1.95+.5*math.sin(i*.16)) for i in range(59)],.010,ln,nurbs=False);[box((2.9,.005,.006),mat('#3F8F94',.5,emit=.6),loc=(0,2.28,1.3+.22*i),bev=0) for i in range(7)];[box((.006,.005,1.5),mat('#3F8F94',.5,emit=.6),loc=(-1.4+.28*i,2.28,1.95),bev=0) for i in range(11)]
            box((2.6,.75,.06),mat('#9A6E4A',.55,bump=('noise',14,.35)),loc=(0,-.62,.78),bev=.012);box((2.4,.6,.74),mat('#54686C',.7),loc=(0,-.60,.37),bev=.02)
            e=empty(None,(.62,-.55,.81));box((.5,.36,.34),mat('#6F8286',.5),par=e,loc=(0,0,.17),bev=.02);cyl(.12,.03,mat('#0E3A30',.2,emit=.4),par=e,loc=(-.09,-.19,.19),rot=(YH,0,0));tube([(-.19+.01*i,-.212,.19+.03*math.sin(i*.9)) for i in range(20)],.004,ln,par=e,nurbs=False);[cyl(.018,.02,(ln,crm)[i%2],par=e,loc=(.12+.05*(i%2),-.19,.10+.07*(i//2)),rot=(YH,0,0),bev=0) for i in range(6)]
            box((.34,.25,.008),mat('#F4F2EA',.8),loc=(-.10,-.72,.815),rot=(0,0,.06),bev=.002);cyl(.04,.085,crm,loc=(-.55,-.66,.855));cyl(.034,.005,mat('#5A3A22',.3),loc=(-.55,-.66,.90),bev=0)
        grp('ctrl',ctrl);s.pen=grp('ctrl',lambda:capsule((0,0,0),(0,0,.14),.005,dk));s.bulb=grp('ctrl',lambda:ball((.012,.012,.012),mat('#7FE0C0',.4,emit=4)))
    def space(s,key=(1.6,-2.6,2.6),ke=95,sun=(.9,-.55,.55),tgt=(0,0,1.1),up=True,er=60,ed=(0,26,-64),spin=0):
        s.mood('#0A1A33',.55,sun,3.0,'#FFF4E0',key,ke,'#FFFFFF',(-2.2,2.4,1.0),110,'#6FB8F0',tgt);m=T_(ed)@M.Rotation(.35+spin,4,'X')@M.Rotation(.7,4,'Z')
        s.earth.matrix_basis=m@M.Scale(er,4);s.atm.matrix_basis=T_(ed)@M.Scale(er*1.018,4)
    def puffy(s,k):
        """k: 0 обычный скафандр … 1 раздут"""
        q=1+.52*k;s.sh.scale=(q,1+.60*k,1+.10*k);s.kit.scale=(1/q,1/(1+.60*k),1/(1+.10*k))
        for i in(0,1):s.L.arm[i][0].data.bevel_depth=.066*(1+.50*k);s.L.leg[i][0].data.bevel_depth=.084*(1+.42*k);s.L.hand[i].e.matrix_basis=s.L.hand[i].e.matrix_basis
        s.pack.location=(0,.07*k,0);s.pf=k
    def float_(s,t,root=(0,0,0),yaw=0,L=None,R=None,puff=0,feet=None,**k):
        """невесомость: L/R в осях героя; при раздутом скафандре руки и ноги растопырены"""
        s.puffy(puff);b=puff;a=.03*math.sin(t*1.6);m=T_(root)@Rz(yaw);f=lambda l,r:V(l).lerp(V(r),b)
        L=L or (f((.34,-.26,1.02+a),(.60,-.14,1.22+a)),f((.4,-.6,-.4),(1,-.15,.05)),(0,0,-1),dict(curl=.35,spread=.15));R=R or (f((-.36,-.20,1.06-a),(-.60,-.14,1.20-a)),f((-.4,-.6,-.3),(-1,-.15,.03)),(0,0,-1),dict(curl=.35,spread=.15))
        ft=feet or [m@f((-.14,.14+a,.13),(-.27,.0+a,.10)),m@f((.15,.02-a,.07),(.27,-.06-a,.08))]
        d=dict(head=(.02,0,0),lean=.03*math.sin(t*1.1),side=.03*math.sin(t*.9+1),breath=math.sin(t*3));d.update(k);PP(s.L,root,yaw,L=L,R=R,feet=ft,**d)
    def rope(s,t,a,b,sag=.25,n=14):
        a,b=V(a),V(b);s.hook.location=b;settube(s.teth,[a.lerp(b,i/(n-1))+V((sag*math.sin(pi*i/(n-1))*math.sin(i*.9+t*.7),sag*.6*math.sin(pi*i/(n-1))*math.cos(i*.7+t*.6),-sag*.4*math.sin(pi*i/(n-1)))) for i in range(n)])
    def jet(s,t,o,d,k=1,ln=.75,w=.22):
        """струя воздуха из клапана"""
        o,d=V(o),V(d).normalized()
        for i,p in enumerate(s.puff):r=random.Random(i);q=(t*1.5+i/len(s.puff))%1;p.location=o+d*(ln*q)+V((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1)))*w*.5*q;z=(.010+.062*q)*math.sin(pi*min(1,q*1.05))*k*ln/.75;p.scale=(max(.001,z),)*3
    def valve(s):bpy.context.view_layer.update();return s.vk.matrix_world.translation.copy()
    def frame(s,sh,t,d,cam):
        u=t/d;L=s.L;bl=lambda *a:blinks(t,*a);SP=('stars','earth');s.vk.rotation_euler=(0,0,0);s.ship.matrix_basis=BELOW;s.lid.rotation_euler=(-2.0,0,0);E=ease
        if sh=='g01':
            vis(*SP,'L','ship','teth');s.space();s.ship.matrix_basis=T_((.75,2.6,-.1))@M.Rotation(.45,4,'Y')@M.Rotation(.5,4,'X');z=.05*math.sin(t*1.4);s.float_(t,(0,0,z),yaw=-.15+.1*u,puff=.35,L=((.50,-.25,1.28),(.8,-.4,.5),(0,-.3,-1),dict(curl=.2,spread=.2)));L.face(brow=.5,smile=.5,up=.3,blink=bl(1.2),gaze=(.3,-3,1.2));s.rope(t,(.75,2.55,.1),(.12,.30,1.0+z),.35);aim(cam,mix((.6,-4.2,2.1),(.25,-2.6,1.75),E(u)),mix((.15,0,.9),(.05,0,1.10),E(u)),roll=mix(.22,.05,E(u)),lens=32)
        elif sh in('g02','g18'):
            vis(*SP,'L','ship');s.space();j=.035*math.sin(t*9)*(1 if sh=='g02' else E((t-1.0)/.2));zz=-.02+j;s.float_(t,(0,0,zz),puff=1,L=((.50,-.16,.99-zz),(.7,-.5,-.25),(0,0,-1),dict(curl=.15,spread=.2)),R=((-.50,-.16,.99-zz),(-.7,-.5,-.25),(0,0,-1),dict(curl=.15,spread=.2)),side=.07*math.sin(t*7),head=(.28,.1*math.sin(t*4),0),feet=[(-.16,0,zz+.1),(.16,0,zz+.1)]);L.face(frown=.9,smile=-.6,open=.18,sad=.2,blink=max(.35+.3*math.sin(t*9),0),gaze=(0,-.6,.8))
            if sh=='g02':aim(cam,mix((.9,-2.5,2.15),(.45,-1.95,1.85),E(u)),(0,0,1.12),lens=33)
            else:aim(cam,mix((-1.3,-1.9,2.3),(-.8,-1.8,2.0),E(u)),(0,0,1.08),roll=-.08,lens=33)
        elif sh=='g03':
            vis(*SP,'ship');s.space(key=(3,-6,5),ke=420,tgt=(0,0,0));s.lid.rotation_euler=(0,0,0);s.ship.matrix_basis=T_((mix(-1.5,.5,u),0,1.6))@M.Rotation(1.25,4,'Y')@M.Rotation(t*.10,4,'Z');aim(cam,mix((.5,-9.5,2.2),(.2,-7.6,1.6),E(u)),(-1.2,0,.5),roll=.10,lens=32)
        elif sh=='g04':
            vis(*SP,'L','ship','teth');s.space();q=E((t-.15)/2.3);z=mix(-1.45,.38,q);o=E((t-1.5)/.8);f=lambda a,b:V(a).lerp(V(b),o);s.float_(t,(0,mix(0,-.10,q),z),puff=.15,L=(f((.22,-.16,1.42),(.52,-.16,1.35)),f((0,-.2,1),(.9,-.2,.45)),f((-1,0,0),(0,-.5,-1)),dict(curl=.3,spread=.15)),R=(f((-.22,-.16,1.42),(-.52,-.16,1.35)),f((0,-.2,1),(-.9,-.2,.45)),f((1,0,0),(0,-.5,-1)),dict(curl=.3,spread=.15)),feet=[(-.11,.05,z+.05),(.11,0,z+.05)]);L.face(brow=.9*o,up=.5,smile=.9*o,open=.2*o,blink=bl(1.0,2.8),gaze=mix((0,-3,1.0+z),(.8,-3,2.4),o));s.rope(t,(.3,.25,.75),(.15,.28,1.0+z),.16);aim(cam,mix((.7,-2.5,1.75),(.35,-3.0,1.9),E(u)),mix((0,0,1.05),(0,0,1.35),E(u)),roll=mix(-.12,.04,E(u)),lens=32)
        elif sh=='g05':
            vis(*SP,'L');s.space(ed=(0,0,-62.5),er=60,tgt=(0,0,1),key=(1.5,-1.6,3.6),spin=2.0+.02*t);s.float_(t,(0,0,0),yaw=.25*t,puff=.2,L=((.62,-.1,1.25),(1,-.1,.05),(0,0,-1),dict(curl=.15,spread=.2)),R=((-.62,-.1,1.25),(-1,-.1,.05),(0,0,-1),dict(curl=.15,spread=.2)),feet=None,head=(-.5,0,0));L.face(smile=.8,brow=.6,gaze=(0,-.6,4));aim(cam,mix((.25,-.9,3.5),(.1,-.7,4.5),E(u)),(0,0,.6),roll=.3*u,lens=34)
        elif sh=='g06':
            vis(*SP,'L','ship','teth');s.space();s.ship.matrix_basis=T_((-1.5,1.3,-.2))@M.Rotation(.5,4,'Y');z=.06*math.sin(t*1.4);s.float_(t,(1.15,-.1,z),yaw=-.5,puff=.25);L.face(brow=.3,blink=bl(1),gaze=(-1.2,-1,1));b=(1.0,.14,.98+z);s.rope(t,(-1.35,1.25,-.1),b,.30);p=mix((-.6,-1.1,.45),(.35,-2.3,1.35),E(u));aim(cam,p,mix((-.7,.8,.25),(.85,.0,1.0),E(u*1.25)),roll=.08,lens=28)
        elif sh=='g07':
            vis(*SP,'L','ship','teth','ck');s.space();s.ship.matrix_basis=T_((-1.2,3.2,-1.0))@M.Rotation(.3,4,'Y');q=E((t-.1)/.5);s.float_(t,(0,0,0),puff=.45,L=(mix((.42,-.26,1.02),(.10,-.46,1.20),q),mix((.4,-.6,-.4),(-1,-.25,.1),q),mix((0,0,-1),(0,1,.1),q),dict(curl=.5)),head=(.22*q,.12*q,0));w=hm(L,1);c=(w@M.Translation((0,-.055,.035)))
            e,h,h2=s.ck;e.matrix_basis=c@M.Scale(.052,4)@Rz(0);h.rotation_euler=(0,2*pi*(.05+.16*u),0);h2.rotation_euler=(0,1.2+.05*u,0);r=E((t-1.55)/.3);L.face(brow=.4,frown=.2*r,blink=bl(.9),gaze=c.translation if r<.5 else (-1.5,-.5,.9));s.rope(t,(-1.1,3.1,-.9),(.15,.3,1.0),.3);aim(cam,mix((.3,-1.9,1.75),(.08,-1.45,1.58),E(u)),(.02,-.1,1.30),lens=32)
        elif sh in('g08','g14'):
            vis(*SP,'L');s.space(key=(1.0,-2.4,1.7),ke=52,tgt=(0,0,1.45));s.float_(t,(0,0,0),puff=.65 if sh=='g08' else 1,head=(.05,(.25*math.sin(t*2.2) if sh=='g08' else .12*math.sin(t*6)),0));q=E((t-1.2)/.25) if sh=='g08' else 1;L.face(brow=.8*q,frown=.45*(1-q)+.3*(sh=='g14'),up=.9*q,sad=.5*q,open=.14*q,smile=-.4*q,blink=bl(.6,2.1) if sh=='g08' else bl(.3,.75),gaze=(1.2*math.sin(t*2.5),-2,1.4-.5*(1-q)));aim(cam,mix((.22,-1.25,1.58),(.05,-.92,1.55),E(u)),(0,-.05,1.50),roll=.05*math.sin(t*2),lens=34)
        elif sh=='g09':
            vis(*SP,'L');s.space();q=E((t-.9)/1.5)+.06*math.sin(t*9)*(t>1.2)*max(0,1-(t-1.2)/2.2);s.float_(t,(0,0,0),puff=q*1.7,head=(.10,.3*math.sin(t*1.8),0));L.face(brow=.9,up=.9*E((t-.9)/.5),open=.25*E((t-1)/.5),sad=.4,smile=-.3,blink=bl(.5,2.6),gaze=(.6*math.sin(t*1.8),-1,.9));aim(cam,mix((.5,-2.5,1.5),(-.3,-3.1,1.25),E(u)),(0,0,.95),roll=mix(-.1,.1,u),lens=33)
        elif sh=='g10':
            vis(*SP,'glove');s.space(key=(.5,-1.0,.7),ke=14,tgt=(0,0,0),sun=(.6,-.7,.5));a,b,c,dd,tt=s.gv;q=E((t-.35)/.9);sp=.10+.03*math.sin(t*6)
            m=M.Rotation(pi,4,'X');cu=dict(curl=.12,spread=.16,thumb=.2);b.pose(**cu);b.e.matrix_basis=T_((0,0,.02))@m@M.Scale(1.42,4);a.pose(curl=.12+.25*abs(math.sin(t*7))*q,spread=.16,thumb=.2);z=mix(.02,-.085,q);a.e.matrix_basis=T_((0,0,z))@m@M.Scale(1.06,4);settube(c,[(0,0,z+.01),(0,0,z-.06),(.0,0,z-.2),(.01,0,z-.5)],[.72,.8,1,1.1]);settube(dd,[(0,0,.03),(0,0,-.04),(0,0,-.2),(.01,0,-.5)],[.78,.95,1.05,1.2]);tt.location=(0,0,-.045);aim(cam,mix((.16,-.62,.06),(-.06,-.52,.03),E(u)),(0,0,.0),roll=.10*math.sin(t),lens=36)
        elif sh=='g11':
            vis(*SP,'boot');s.space(key=(.9,-1.5,1.1),ke=26,tgt=(0,0,.2),sun=(.6,-.7,.5));e,f=s.bt;q=E((t-.2)/.7);e.matrix_basis=Rz(.75);f.location=(0,.01,mix(.0,.20+.02*math.sin(t*8),q));f.rotation_euler=(.45*q,0,0);aim(cam,mix((.35,-1.35,.50),(.1,-1.10,.34),E(u)),(0,0,.20),roll=-.06,lens=35)
        elif sh=='g12':
            vis(*SP,'L','ship');s.space(key=(1.2,-1.6,3.6),ke=90);s.float_(t,(0,0,.38-.05*u),puff=1,head=(.45,0,0));L.face(frown=.5,sad=.5,up=.4,gaze=(0,-.3,.5));aim(cam,mix((.5,-2.7,2.9),(.15,-2.0,3.2),E(u)),(0,0,.95),roll=.06,lens=33)
        elif sh=='g13':
            vis('ox');s.mood('#1B4A58',.9,(0,0,1),0,key=(-1.5,-3.0,2.2),ke=150,rim=(2,1,1),re=40,tgt=(0,0,0));e,h,_=s.ox;e.matrix_basis=M.Identity(4);h.rotation_euler=(0,mix(.3,-1.72,E(t/1.35))+.03*math.sin(t*25),0);aim(cam,mix((.5,-4.4,.5),(.1,-3.3,.05),E(u)),(0,0,0),lens=34)
        elif sh in('g15','g16','g21','g28'):
            vis(*SP,'L',*(['puff'] if sh in('g16','g21') else []));s.space(key=(.9,-1.7,1.5),ke=34,tgt=(.1,-.3,1.05));k=1 if sh!='g28' else .4
            P0=(.60,-.14,1.22);hold=(.245,-.325 if k==1 else -.27,1.115);q={'g15':.80*E((t-.35)/.9),'g16':0,'g21':E(t/.35),'g28':0}[sh]
            tw=E((t-.45)/.55)*1.6 if sh=='g21' else .8 if sh=='g16' else 0
            kw={} if q==0 else dict(L=(mix(P0,hold,q),mix((1,-.15,.05),(-.92,.18,-.40),q),mix((0,0,-1),(.2,1,.1),q),dict(curl=mix(.35,.55,q),spread=.1,thumb=.7)),elbow=(None,(1,-.1,-.5)))
            s.float_(t,(0,0,0),puff=k,lean=0,side=0,**kw);s.vk.rotation_euler=(0,tw,0);v=s.valve();L.face(gaze=v)
            if sh in('g16','g21'):s.jet(t,v+V((.0,-.03,.02)),(-.55,-.35,.75) if sh=='g21' else (.55,-.5,.8),(1.5 if sh=='g16' else 1.5*E((t-.55)/.3)),.42,.13)
            z=.85 if sh!='g28' else .75;aim(cam,mix(v+V((.30,-z,.16)),v+V((.06,-z*.72,.06)),E(u)),v+V((.0 if sh!='g21' else .03,0,.02)),lens=36)
        elif sh=='g17':
            vis(*SP,'L','bub');s.space(key=(1.0,-2.4,1.7),ke=52,tgt=(0,0,1.45));br=.5+.5*math.sin(t*3.4);s.float_(t,(0,0,0),puff=1,head=(0,-.25,0));L.face(brow=.3,blink=bl(1.5),open=.10+.20*br,gaze=(-1,-2,1.5))
            for i,o in enumerate(s.bub):
                r=random.Random(i);q=(t*.42+i/len(s.bub))%1;a=r.uniform(-1,1);H=L.Mh;pts=[V((-.19,.06+.03*a,-.22)),V((-.200,-.05+.03*a,-.02)),V((-.10+.03*a,-.195,.10+.05*a)),V((.06*a,-.205,-.02)),V((.01*a,-.165,-.085))];k=q*(len(pts)-1);j=min(int(k),len(pts)-2);o.location=H@(pts[j].lerp(pts[j+1],k-j));z=(.0055+.004*r.random())*min(1,q*8,(1-q)*6);o.scale=(max(.0005,z),)*3
            aim(cam,mix((-.45,-1.15,1.56),(-.30,-.95,1.52),E(u)),(-.02,-.05,1.49),lens=35)
        elif sh=='g19':
            vis(*SP,'L','puff');s.space(key=(1.0,-2.4,1.7),ke=48,tgt=(0,0,1.4));q=E((t-1.2)/1.0);s.float_(t,(0,0,0),puff=mix(.5,-.1,E(u*1.3)),head=(.42*q,.15*q,.38*q),L=(mix((.34,-.3,1.05),(.44,-.22,1.30),q),mix((.3,-.6,-.4),(.5,-.5,.3),q),(0,0,-1),dict(curl=.5)),R=(mix((-.34,-.3,1.05),(-.44,-.20,1.28),q),mix((-.3,-.6,-.4),(-.5,-.5,.3),q),(0,0,-1),dict(curl=.5)));v=s.valve();s.jet(t,v,(1,-.22,-.02),1-.7*q,.8,.3);L.face(blink=max(.25+.25*math.sin(t*7)*(1-q),q),brow=.5*(1-q),sad=.6,open=.18+.05*q,smile=-.2,gaze=(.4*math.sin(t*3),-2,1.3));aim(cam,mix((.3,-1.75,1.62),(-.1,-2.1,1.5),E(u)),(0,0,1.32),roll=mix(.0,.30,E(u)),lens=33)
        elif sh=='g20':
            vis('ctrl','C');s.mood('#4E7480',.55,(0,0,1),0,key=(1.2,-2.4,2.8),ke=95,kc='#FFE6C0',rim=(-1.8,1.6,2.6),re=60,tgt=(0,0,1.1));p=V((-.10+.03*math.sin(t*2)+.05*u,-.72,.822));PP(s.C,(0,-.02,0),hip=.62,t=0,lean=.10,head=(.16-.12*E((t-1)/.3),.05*math.sin(t*1.5),0),legs=False,breath=math.sin(t*2),L=((.26,-.42,.84),(-.3,-1,0),(0,0,-1),dict(curl=.3)),R=(tuple(p+V((-.045,.06,.055))),(.55,-.62,-.5),(.5,.3,-.5),dict(curl=.9,index=.7,thumb=.8))) if 0 else PP(s.C,(0,-.02,0),hip=.62,lean=.10,head=(.16-.12*E((t-1)/.3),.05*math.sin(t*1.5),0),legs=False,breath=math.sin(t*2),L=((.26,-.42,.84),(-.3,-1,0),(0,0,-1),dict(curl=.3)),R=(tuple(p+V((-.045,.06,.055))),(.55,-.62,-.5),(.5,.3,-.5),dict(curl=.9,index=.7,thumb=.8)))
            s.pen.location=p;s.pen.rotation_euler=(-.35,-.55,0);s.C.face(smile=.45,brow=.2,blink=bl(.5,1.5),gaze=p if t<1 else (.2,-3,1.3));x=-1.45+.05*(20+10*t);s.bulb.location=(x,2.25,1.95+.5*math.sin((20+10*t)*.16));aim(cam,mix((.9,-2.7,1.65),(.5,-2.35,1.52),E(u)),(.05,.2,1.20),lens=32)
        elif sh=='g22':
            vis(*SP,'L','puff');s.space();q=E((t-.1)/1.3);h=(.245-.03*q,mix(-.325,-.245,q),1.115);s.float_(t,(0,0,0),puff=mix(1,.12,q),L=(h,(-.92,.18,-.40),(.2,1,.1),dict(curl=.55,thumb=.7)),elbow=(None,(1,-.1,-.5)),head=(.25,.1,0));s.vk.rotation_euler=(0,1.6,0);v=s.valve();s.jet(t,v,(-1,-.25,-.10),1-.5*q,.9,.3);L.face(frown=.3,brow=.3*q,smile=.3*q,open=.1,blink=bl(.5,1.4),gaze=v);aim(cam,mix((.5,-2.5,1.5),(.25,-2.1,1.5),E(u)),(0,0,1.05),roll=.06,lens=33)
        elif sh in('g23','g25'):
            vis(*SP,'L','ship');s.space(key=(1.6,-2.8,1.4),tgt=(0,0,1.4))
            if sh=='g23':
                g=E(t/.55);q=E((t-1.75)/1.2);z=mix(-.30,.28,q);H=1.72;s.ship.matrix_basis=ABOVE(H);hz=H-.02-z;f=lambda a,b:V(a).lerp(V(b),g);s.float_(t,(0,-.05*(1-q),z),puff=.12,L=(f((.34,-.30,1.25),(.40,-.10,hz)),f((.3,-.4,1),(-.25,.25,1)),f((-1,0,0),(-1,.2,-.2)),dict(curl=mix(.3,.9,g),thumb=.6)),R=(f((-.34,-.30,1.25),(-.40,-.10,hz)),f((-.3,-.4,1),(.25,.25,1)),f((1,0,0),(1,.2,-.2)),dict(curl=mix(.3,.9,g),thumb=.6)),elbow=((-1,-.3,-.4),(1,-.3,-.4)),head=(-.35*(1-q),0,0),feet=[(-.13,.16,z+.12),(.14,.05,z+.05)]);L.face(frown=.7,brow=.1,smile=.1,open=.12,blink=bl(1.2),gaze=(0,0,2.4));aim(cam,mix((.9,-2.6,.95),(.5,-2.5,1.15),E(u)),(0,0,1.22),roll=mix(-.15,.0,E(u)),lens=32)
            else:
                q=E(t/1.25);z=mix(.28,1.05,q);H=1.72;s.ship.matrix_basis=ABOVE(H);k=.10*math.sin(t*13);s.float_(t,(0,0,z),puff=.1,L=((.20,-.05,1.45),(0,0,1),(-1,0,0),dict(curl=.3)),R=((-.20,-.05,1.45),(0,0,1),(1,0,0),dict(curl=.3)),feet=[(-.11,.05+k,z+.10),(.11,.05-k,z+.10)]);L.face(frown=.5,gaze=(0,-1,3));aim(cam,mix((.5,-2.6,1.1),(-.1,-2.2,1.0),E(u)),(0,0,1.35),lens=32)
        elif sh=='g24':
            vis(*SP,'L','ship');s.space();q=.16*math.sin(t*3);s.float_(t,(0,0,.60-.28*abs(math.sin(t*2.6))*0-.25*E(u)),puff=.1,head=(.35,.30*math.sin(t*7.5)*E((t-.4)/.2),0),L=((.40,-.28,1.15),(.4,-.5,-.6),(0,0,-1),dict(curl=.3)),R=((-.40,-.28,1.15),(-.4,-.5,-.6),(0,0,-1),dict(curl=.3)),feet=[(-.12,0,.62-.25*E(u)+.05),(.12,0,.60-.25*E(u)+.05)]);L.face(smile=-.2,brow=.4,frown=.2,blink=bl(.6),gaze=(0,-.5,.7));aim(cam,mix((.9,-2.8,1.9),(.6,-2.6,1.75),E(u)),(0,0,1.15),lens=32)
        elif sh=='g26':
            vis(*SP,'ship');s.space(key=(1.6,-2.6,3.2),tgt=(0,0,.9));q=E((t-.35)/.75);w=E((t-1.15)/.5);s.lid.rotation_euler=(mix(-2.0,0,q),0,0);aim(cam,mix((.7,-2.3,2.5),(.35,-1.7,2.25),E(u)),(0,.05,.85),roll=.05,lens=33)
        elif sh=='g27':
            vis('ck');s.mood('#1B4A58',.9,(0,0,1),0,key=(-1.5,-3.0,2.2),ke=150,rim=(2,1,1),re=40,tgt=(0,0,0));e,h,h2=s.ck;e.matrix_basis=M.Identity(4);h.rotation_euler=(0,2*pi*12/60*E((t-.3)/1.7),0);h2.rotation_euler=(0,2*pi*(11.5/12)+.1*E((t-.3)/1.7),0);aim(cam,mix((.5,-4.4,.5),(.1,-3.5,.05),E(u)),(0,0,0),lens=34)
        elif sh in('g29','g30'):
            vis(*SP,'L','ship','teth');s.space(key=(1.1,-2.6,1.8),ke=75,tgt=(0,0,1.3));s.ship.matrix_basis=T_((-1.2,3.2,-.6))@M.Rotation(.3,4,'Y');s.rope(t,(-1.1,3.1,-.5),(.15,.3,1.0),.3)
            if sh=='g29':s.float_(t,(0,0,0),puff=.45,L=((.235,-.29,1.115),(-.92,.18,-.40),(.2,1,.1),dict(curl=.55,thumb=.7)),elbow=(None,(1,-.1,-.5)),head=(.02,0,.08*math.sin(t*2)));L.face(brow=.7,up=.2,smile=.35,open=.08*abs(math.sin(t*11))*(t<1.4),blink=bl(.8),gaze=cam.location)
            else:q=E(t/.35);s.float_(t,(0,0,0),puff=.3,R=(mix((-.36,-.2,1.06),(-.21,-.25,1.56),q),mix((-.4,-.6,-.3),(.75,-.1,.55),q),mix((0,0,-1),(.4,.2,-1),q),dict(curl=.05,spread=.02,thumb=.3)),elbow=((-1,-.2,-.1),None),head=(0,0,-.04));L.face(smile=1,brow=.4,blink=bl(1.0),gaze=cam.location)
            aim(cam,mix((.2,-1.75,1.55),(.05,-1.55,1.50),E(u)),(0,0,1.30),lens=33)
if __name__=='__main__':main(World,S,world='#0A1A33',strength=.55)
