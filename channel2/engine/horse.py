"""Конь: цельная сетка (voxel remesh) + кости (linear blend skinning в numpy). Стоит мордой в −Y, холка ≈1.5 м"""
from k3 import *
import numpy as np
HR=M.Translation((0,-1.03,1.86))@M.Rotation(.62,4,'X')
def _join(obs,voxel,it):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);bpy.ops.object.join();o=bpy.context.view_layer.objects.active
    d=o.modifiers.new('r','REMESH');d.mode='VOXEL';d.voxel_size=voxel;d.use_smooth_shade=True;d=o.modifiers.new('s','SMOOTH');d.iterations=it;d.factor=.5
    me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o);return me
class Horse:
    def __init__(s,coat='#5A3A2B',dark='#241815',blaze='#F1E6D2'):
        P=mat('#888888');A=[];H=lambda *p:HR@V(p)
        b=lambda r,l,rot=(0,0,0):A.append(ball(r,P,24,loc=l,rot=rot));c=lambda a,b_,r,r2:A.append(capsule(a,b_,r,P,r2))
        b((.26,.36,.33),(0,-.46,1.17));b((.30,.56,.32),(0,.05,1.13));b((.285,.37,.34),(0,.50,1.18));b((.11,.34,.13),(0,-.34,1.40))
        c((0,-.50,1.26),(0,-.99,1.83),.225,.118);c((0,-.44,1.42),(0,-.96,1.90),.10,.085)
        hb=lambda r,l:A.append(ball(r,P,24,loc=H(*l),rot=(.62,0,0)))
        hb((.112,.15,.13),(0,0,0));hb((.062,.15,.125),(-.045,-.07,-.075));hb((.062,.15,.125),(.045,-.07,-.075));c(H(0,-.05,.035),H(0,-.42,-.005),.098,.074);hb((.090,.105,.088),(0,-.46,-.022));hb((.056,.075,.048),(0,-.44,-.10));c(H(0,-.1,-.11),H(0,-.40,-.09),.07,.045)
        for x in(-.105,.105):hb((.050,.06,.058),(x*.74,-.105,.072))
        s.B=[('body',None,None,[((0,-.45,1.2),(0,.5,1.2),.28)])]
        nk=((0,-.46,1.28),(0,-.99,1.83));s.B+=[('neck',0,nk[0],[(nk[0],nk[1],.16)]),('head',1,tuple(HR@V((0,.03,-.02))),[(tuple(H(0,0,0)),tuple(H(0,-.45,-.02)),.10)])]
        for n,x in(('fr',-.15),('fl',.15)):
            c((x,-.48,1.10),(x,-.45,.82),.155,.095);c((x,-.45,.84),(x,-.47,.50),.092,.058);b(.066,(x,-.475,.50));c((x,-.47,.50),(x,-.465,.17),.050,.040);b(.054,(x,-.465,.165));c((x,-.465,.165),(x,-.51,.06),.046,.056)
            k=len(s.B);s.B+=[(n+'1',0,(x,-.46,1.0),[((x,-.46,.92),(x,-.47,.52),.075)]),(n+'2',k,(x,-.475,.50),[((x,-.47,.48),(x,-.465,.18),.045)]),(n+'3',k+1,(x,-.465,.165),[((x,-.47,.15),(x,-.51,.03),.05)])]
        for n,x in(('hr',-.155),('hl',.155)):
            c((x,.55,1.12),(x,.44,.84),.20,.125);c((x,.45,.86),(x,.70,.53),.115,.060);b((.06,.075,.07),(x,.705,.53));c((x,.70,.53),(x,.67,.17),.052,.042);b(.055,(x,.67,.165));c((x,.67,.165),(x,.63,.06),.047,.057)
            k=len(s.B);s.B+=[(n+'1',0,(x,.52,1.05),[((x,.47,.88),(x,.68,.56),.09)]),(n+'2',k,(x,.70,.53),[((x,.70,.5),(x,.67,.18),.046)]),(n+'3',k+1,(x,.67,.165),[((x,.665,.15),(x,.63,.03),.05)])]
        s.ix={q[0]:i for i,q in enumerate(s.B)};me=_join(A,.013,34)
        s.root=empty();s.skin=[];s.e={}
        for q in s.B:s.e[q[0]]=empty()
        # окрас: тёмные ноги, белая проточина, светлый храп
        co=np.zeros(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',co);co=co.reshape(-1,3);hi=np.array(HR.inverted());L=(co@hi[:3,:3].T)+hi[:3,3];C=np.tile(np.array(lin(coat)[:3]),(len(co),1));st=lambda x,a,b_:np.clip((x-a)/(b_-a),0,1)[:,None]
        D=np.array(lin(dark)[:3]);W=np.array(lin(blaze)[:3]);PK=np.array(lin('#B98A7C')[:3]);k=1-st(co[:,2],.38,.62);C=C*(1-k)+D*k
        k=st(-L[:,1],.33,.42)*.55*(co[:,1]<-.9)[:,None];C=C*(1-k)+D*k
        w=.030+.022*np.exp(-((L[:,1]+.05)/.08)**2);k=(1-st(np.abs(L[:,0]),w*.8,w*1.15) if 0 else 1-np.clip((np.abs(L[:,0])-w*.6)/(w*.75),0,1)[:,None])*(st(L[:,2],.02,.045))*(1-st(L[:,1],.0,.05))*(co[:,1]<-.95)[:,None];C=C*(1-k)+W*k
        at=me.color_attributes.new('Col','FLOAT_COLOR','POINT');at.data.foreach_set('color',np.hstack([C,np.ones((len(C),1))]).astype(np.float32).ravel())
        m=bpy.data.materials.new('coat');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n['Principled BSDF'];a=n.new('ShaderNodeVertexColor');a.layer_name='Col';l.new(a.outputs[0],p.inputs['Base Color']);p.inputs['Roughness'].default_value=.48;p.inputs['Sheen Weight'].default_value=.25
        me.materials.clear();me.materials.append(m);s.body=link(bpy.data.objects.new('horse',me));s._add(s.body)
        # копыта
        hf=mat('#2A2422',.35)
        for n,x,y in(('fr3',-.15,-.53),('fl3',.15,-.53),('hr3',-.155,.61),('hl3',.155,.61)):loft([(0,.072,.082,x,y-.005),(.03,.068,.078,x,y),(.085,.056,.062,x,y+.022)],hf,par=s.e[n])
        # голова: глаза, ноздри, уши, рот
        h=s.h=empty(s.e['head']);h.matrix_basis=HR;cm=mat(coat,.5);s.eyes=[];R=.060
        for sd in(-1,1):
            q=empty(h,(sd*.076,-.135,.060),(0,0,sd*.50));e=ball(R,iris_mat('#5B3A1E'),36,par=q)
            def half(up):
                bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=32,v_segments=24,radius=R*1.08);bmesh.ops.delete(bm,geom=[v for v in bm.verts if (v.co.z<-.0005 if up else v.co.z>.0005)],context='VERTS')
                o=frombm(bm,cm,par=q);d=o.modifiers.new('s','SOLIDIFY');d.thickness=.004;d.offset=1;return o
            u,lo=half(1),half(0);tube([(math.sin(a)*R*1.13,-math.cos(a)*R*1.13,.0015) for a in[(-1.3+.26*i) for i in range(11)]],.0042,mat(dark,.7),par=u);s.eyes.append((e,u,lo,sd))
            ball((.019,.010,.024),mat('#120B0A',.6),16,par=h,loc=(sd*.050,-.541,.006),rot=(.35,sd*.35,sd*.55))
        s.ears=[]
        for sd in(-1,1):
            q=empty(h,(sd*.058,.030,.105),(-.45,sd*.20,0));loft([(-.03,.030,.022),(.02,.040,.026),(.08,.036,.022),(.14,.018,.012),(.165,.005,.004)],cm,par=q);loft([(.0,.022,.012,0,-.018),(.06,.027,.012,0,-.016),(.12,.013,.007,0,-.008)],mat('#8A5F50',.8),par=q);s.ears.append((q,sd))
        s.mouth=tube([(0,0,0)]*7,.0045,mat('#1A100E',.7),par=h)
        # уздечка
        bv=BVHTree.FromPolygons([tuple(v) for v in L],[tuple(p_.vertices) for p_ in me.polygons]);lt=mat('#D8B98A',.55)
        def ring(y,z0,tilt=0,r=.010):
            pts=[]
            for i in range(25):
                a=2*pi*i/24;d=V((math.sin(a),0,math.cos(a)));o=V((0,y,z0));hh=bv.ray_cast(o+d*.3+V((0,tilt*math.cos(a),0)),-d);pts.append((hh[0] if hh[0] else o+d*.1)+d*.004)
            tube(pts,r,lt,par=h)
        ring(-.335,-.03);br=[]
        for sd in(-1,1):
            pts=[]
            for y,z in((-.335,-.035),(-.25,-.035),(-.16,-.04),(-.07,-.02),(.0,.03),(.035,.09)):
                hh=bv.ray_cast(V((sd*.4,y,z)),V((-sd,0,0)));pts.append((hh[0] if hh[0] else V((sd*.09,y,z)))+V((sd*.004,0,0)))
            tube(pts,.009,lt,par=h);ball(.016,mat('#E9D9A6',.25,1),14,par=h,loc=pts[0])
        # грива: пряди вдоль шеи, скинятся вместе с ней; чёлка
        R_=random.Random(4);A=[];mn=mat(dark,.75,bump=('wave',30,.8,'X'))
        for i in range(26):
            f=i/25;p0=V((0,-.34,1.47)).lerp(V((0,-.93,1.97)),f)+V((0,-.045*math.sin(f*pi)+.01,-.01-.035*math.sin(f*pi)));sd=-1;ln=R_.uniform(.22,.32)*(1-.25*f)
            A.append(tube([p0+V((.03,0,-.02)),p0+V((-.03,0,.035)),p0+V((-.14,.02,-.06)),p0+V((-.185,.03+R_.uniform(-.02,.03),-.06-ln*.6)),p0+V((-.18,.05+R_.uniform(-.03,.04),-.06-ln))],.030,mn,rad=[.7,1,1,.75,.12]))
        for o in A:s._add(s._mesh(o),only=('body','neck','head'))
        for i in range(5):x=-.03+.015*i;tube([(x*.6,.06,.12),(x,-.0,.155),(x*1.5,-.07,.128),(x*1.9+.004,-.155-.012*(i%3),.095)],.017,mn,rad=[.8,1,.9,.15],par=h)
        # хвост
        s.tail=[tube([(0,0,0)]*5,.045,mn) for _ in range(5)];s.tr=[(R_.uniform(-.05,.05),R_.uniform(-.05,.05),R_.uniform(.85,1.05)) for _ in range(5)]
        s.parts=[s.body]+[o for o,_,_ in s.skin[1:]]+s.tail;s.pose();s.face()
    def _mesh(s,o):
        me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o)
        for p in me.polygons:p.use_smooth=True
        return link(bpy.data.objects.new('mane',me))
    def _add(s,o,only=None):
        n=len(o.data.vertices);co=np.zeros(n*3,np.float32);o.data.vertices.foreach_get('co',co);co=co.reshape(-1,3).astype(np.float64);D=np.full((n,len(s.B)),9.)
        for i,q in enumerate(s.B):
            if only and q[0] not in only:continue
            for a,b,r in q[3]:
                a,b=np.array(a),np.array(b);d=b-a;t=np.clip(((co-a)@d)/(d@d),0,1);D[:,i]=np.linalg.norm(co-(a+t[:,None]*d),axis=1)-r
        W=np.exp(-(D-D.min(1,keepdims=True))/.035);W/=W.sum(1,keepdims=True);s.skin.append((o,np.hstack([co,np.ones((n,1))]),W))
    def pose(s,root=(0,0,0),yaw=0,neck=(0,0),head=(0,0,0),legs=None,bob=0,lean=0,tail=0,t=0,ears=(0,0)):
        """neck=(наклон вниз,поворот) head=(вниз,поворот,завал) legs={'fr':(плечо −вперёд,колено +сгиб,бабка)}"""
        Mr=M.Translation(root)@M.Rotation(yaw,4,'Z');legs=legs or {};T=[]
        for n,par,piv,_ in s.B:
            if par is None:m=Mr@M.Translation((0,0,bob))@M.Rotation(lean,4,'X')
            else:
                if n=='neck':r=Euler((neck[0],0,neck[1])).to_matrix().to_4x4()
                elif n=='head':r=Euler((head[0],head[2],head[1])).to_matrix().to_4x4()
                else:r=M.Rotation(legs.get(n[:2],(0,0,0))[int(n[2])-1],4,'X')
                m=T[par]@M.Translation(piv)@r@M.Translation(-V(piv))
            T.append(m);s.e[n].matrix_basis=m
        s.Mh=T[2]@HR;s.T=T;G=np.array([np.array(m)[:3] for m in T])
        for o,co,W in s.skin:
            v=np.einsum('ij,jkl,il->ik',W,G,co,optimize=True).astype(np.float32);o.data.vertices.foreach_set('co',v.ravel());o.data.update()
        for (q,sd),e in zip(s.ears,ears if hasattr(ears,'__len__') else (ears,)*2):q.rotation_euler=(-.45+.5*e,sd*(.20+.55*max(0,e)),sd*.35*e)
        B=T[0]
        for o,(a,b,k) in zip(s.tail,s.tr):
            w=lambda q:tail*q*q+.03*math.sin(t*1.7+q*2+a*20)*q;settube(o,[B@V((a*.3+w(f)*.5,.80+.16*math.sin(min(1,f*1.6)*pi*.5)+b*f-.05*f,1.34-.95*k*f**1.15+.05*math.sin(f*pi))) for f in(0,.18,.42,.72,1)],[.8,1.1,1.5,1.3,.15])
    def face(s,blink=0,look=(0,0),up=0,smile=.2,chew=0,half=0):
        """look=(вбок +влево коня, вверх)"""
        for e,u,l,sd in s.eyes:
            a=mix(math.radians(34+12*up),math.radians(-25),max(blink,half));u.rotation_euler=(-a,0,0);l.rotation_euler=(mix(math.radians(34+4*up),math.radians(27),blink),0,0);e.rotation_euler=(-look[1],0,clamp(look[0],-.6,.6)-0*sd)
        P=[]
        for i in range(7):
            a=-1.45+2.9*i/6;P.append((math.sin(a)*(.078+.003*abs(a)),-.468-.085*math.cos(a)+.035*(abs(a)/1.45)**2,-.066+.020*smile*(abs(a)/1.45)**2+.006*math.sin(chew)*math.cos(a)))
        settube(s.mouth,P,[.3,.9,1,1,1,.9,.3])
    def show(s,on):
        for o in s.parts:o.hide_render=not on
        for e in s.e.values():
            for c in e.children_recursive:c.hide_render=not on
