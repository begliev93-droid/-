"""k3 — 3D-движок канала «Странная деталь» (Blender bpy, Cycles). Единицы — метры, персонаж смотрит в −Y."""
import bpy,bmesh,math,random
from mathutils import Vector as V,Matrix as M,Euler,noise
from mathutils.bvhtree import BVHTree
pi=math.pi
def lin(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def reset(w=720,h=1280,samples=24,world='#0D272D',strength=.5):
    bpy.ops.wm.read_factory_settings(use_empty=True);s=bpy.context.scene
    s.render.engine='CYCLES';c=s.cycles;c.samples=samples;c.use_denoising=True;c.use_adaptive_sampling=True;c.adaptive_threshold=.03
    c.max_bounces=5;c.diffuse_bounces=2;c.glossy_bounces=3;c.transmission_bounces=3;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=4;c.use_light_tree=False;c.max_bounces=4;c.diffuse_bounces=1;c.transparent_max_bounces=4
    s.render.use_persistent_data=True;s.render.resolution_x=w;s.render.resolution_y=h;s.render.fps=24
    s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=95
    s.view_settings.view_transform='AgX';s.view_settings.exposure=.18
    try:s.view_settings.look='AgX - Medium High Contrast'
    except Exception:pass
    wd=bpy.data.worlds.new('w');s.world=wd;wd.use_nodes=True;b=wd.node_tree.nodes['Background'];b.inputs[0].default_value=lin(world);b.inputs[1].default_value=strength
    MATS.clear();return s
MATS={}
def mat(col,rough=.6,metal=0,emit=0,bump=None,sss=0,alpha=1,var=0):
    k=(col,rough,metal,emit,bump,sss,alpha,var)
    if k in MATS:return MATS[k]
    m=bpy.data.materials.new(col);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n['Principled BSDF']
    p.inputs['Base Color'].default_value=lin(col);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;p.inputs['Alpha'].default_value=alpha
    if sss:p.inputs['Subsurface Weight'].default_value=sss;p.inputs['Subsurface Radius'].default_value=(.02,.008,.004);p.inputs['Subsurface Scale'].default_value=1
    if emit:p.inputs['Emission Color'].default_value=lin(col);p.inputs['Emission Strength'].default_value=emit
    if bump or var:
        t=n.new('ShaderNodeTexCoord')
        if bump and bump[0]=='wave':
            x=n.new('ShaderNodeTexWave');x.inputs['Scale'].default_value=bump[1];x.inputs['Distortion'].default_value=1.2;x.bands_direction=bump[3] if len(bump)>3 else 'X'
        else:
            x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=bump[1] if bump else 6
        l.new(t.outputs['Object'],x.inputs['Vector']);fac=x.outputs['Fac']
        if bump:
            b=n.new('ShaderNodeBump');b.inputs['Strength'].default_value=bump[2];b.inputs['Distance'].default_value=.01;l.new(fac,b.inputs['Height']);l.new(b.outputs[0],p.inputs['Normal'])
        if var:
            r=n.new('ShaderNodeValToRGB');c=lin(col);r.color_ramp.elements[0].color=tuple(v*(1-var) for v in c[:3])+(1,);r.color_ramp.elements[1].color=tuple(min(1,v*(1+var)) for v in c[:3])+(1,)
            r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.7;l.new(fac,r.inputs[0]);l.new(r.outputs[0],p.inputs['Base Color'])
    MATS[k]=m;return m
def link(o,par=None,loc=None,rot=None,scale=None):
    if o.name not in bpy.context.scene.collection.objects:bpy.context.scene.collection.objects.link(o)
    if par:o.parent=par
    if loc is not None:o.location=loc
    if rot is not None:o.rotation_euler=rot
    if scale is not None:o.scale=scale if hasattr(scale,'__len__') else (scale,)*3
    return o
def empty(par=None,loc=(0,0,0),rot=(0,0,0)):return link(bpy.data.objects.new('e',None),par,loc,rot)
def frombm(bm,m,smooth=True,sub=0,**k):
    me=bpy.data.meshes.new('m');bm.normal_update();bm.to_mesh(me);bm.free()
    if smooth:
        for p in me.polygons:p.use_smooth=True
    if m:me.materials.append(m)
    o=bpy.data.objects.new('o',me);link(o,**k)
    if sub:
        d=o.modifiers.new('s','SUBSURF');d.levels=d.render_levels=sub
    return o
def ball(r,m,seg=32,shape=None,**k):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2+4,radius=1)
    r=V(r) if hasattr(r,'__len__') else V((r,)*3)
    for v in bm.verts:
        p=v.co.copy()
        if shape:p=V(shape(p))
        v.co=V((p.x*r.x,p.y*r.y,p.z*r.z))
    return frombm(bm,m,**k)
def box(s,m,bev=.01,seg=3,**k):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:v.co=V((v.co.x*s[0],v.co.y*s[1],v.co.z*s[2]))
    o=frombm(bm,m,smooth=False,**k)
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=min(bev,min(s)*.49);d.segments=seg
        for p in o.data.polygons:p.use_smooth=True
        w=o.modifiers.new('n','WEIGHTED_NORMAL')
    return o
def cyl(r,h,m,r2=None,seg=40,bev=.004,**k):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h)
    o=frombm(bm,m,**k);d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=2;d.limit_method='ANGLE';o.modifiers.new('n','WEIGHTED_NORMAL');return o
def torus(R,r,m,seg=64,**k):
    bm=bmesh.new();vs=[[bm.verts.new(((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b))) for b in [2*pi*j/14 for j in range(14)]] for a in [2*pi*i/seg for i in range(seg)]]
    for i in range(seg):
        for j in range(14):bm.faces.new((vs[i][j],vs[(i+1)%seg][j],vs[(i+1)%seg][(j+1)%14],vs[i][(j+1)%14]))
    return frombm(bm,m,**k)
def loft(rings,m,seg=32,sub=1,cap=True,fn=None,**k):
    """rings: (z,rx,ry,cx,cy)"""
    bm=bmesh.new();L=[]
    for g in rings:
        z,rx,ry=g[:3];cx,cy=(g[3],g[4]) if len(g)>3 else (0,0);r=[]
        for i in range(seg):
            a=2*pi*i/seg;c,s=math.cos(a),math.sin(a);e=.86
            p=V((cx+rx*math.copysign(abs(c)**e,c),cy+ry*math.copysign(abs(s)**e,s),z))
            r.append(bm.verts.new(fn(p) if fn else p))
        L.append(r)
    for a,b in zip(L,L[1:]):
        for i in range(seg):bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i]))
    if cap:bm.faces.new(L[0][::-1]);bm.faces.new(L[-1])
    return frombm(bm,m,sub=sub,**k)
def capsule(a,b,r,m,r2=None,**k):
    a,b=V(a),V(b);d=b-a;h=d.length;r2=r if r2 is None else r2;n=7;R=[]
    for i in range(n):t=-pi/2+pi/2*i/(n-1);R.append((r*math.sin(t),max(1e-4,r*math.cos(t))))
    for i in range(n):t=pi/2*i/(n-1);R.append((h+r2*math.sin(t),max(1e-4,r2*math.cos(t))))
    bm=bmesh.new();q=d.to_track_quat('Z','Y') if h>1e-6 else V((0,0,1)).to_track_quat('Z','Y');S=16;L=[[bm.verts.new(a+q@V((rr*math.cos(2*pi*j/S),rr*math.sin(2*pi*j/S),z))) for j in range(S)] for z,rr in R]
    for x,y in zip(L,L[1:]):
        for i in range(S):bm.faces.new((x[i],x[(i+1)%S],y[(i+1)%S],y[i]))
    return frombm(bm,m,**k)
def tube(pts,r,m,rad=None,nurbs=True,res=10,**k):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=5;c.use_fill_caps=True;c.resolution_u=res
    s=c.splines.new('NURBS' if nurbs else 'POLY');s.points.add(len(pts)-1);s.order_u=3;s.use_endpoint_u=True;s.use_smooth=True
    if m:c.materials.append(m)
    o=bpy.data.objects.new('t',c);link(o,**k);settube(o,pts,rad);return o
def settube(o,pts,rad=None):
    for i,(p,q) in enumerate(zip(o.data.splines[0].points,pts)):
        p.co=(*q,1);p.radius=rad[i] if rad else 1
def text(s,size,m,font=None,**k):
    c=bpy.data.curves.new('x','FONT');c.body=s;c.size=size;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.002
    if font:c.font=bpy.data.fonts.load(font)
    c.materials.append(m);return link(bpy.data.objects.new('x',c),**k)
def light(kind,loc,target,energy,col='#ffffff',size=.5,**k):
    d=bpy.data.lights.new('l',kind);d.energy=energy;d.color=lin(col)[:3]
    if kind=='AREA':d.size=size
    elif kind=='SUN':d.angle=size
    else:d.shadow_soft_size=size
    if kind=='SPOT':d.spot_size=k.get('spot',1.2);d.spot_blend=.6
    o=link(bpy.data.objects.new('l',d),loc=loc);o.rotation_euler=(V(target)-V(loc)).to_track_quat('-Z','Y').to_euler();return o
def camera(lens=50):
    d=bpy.data.cameras.new('cam');d.lens=lens;d.sensor_fit='VERTICAL';d.sensor_height=36;o=link(bpy.data.objects.new('cam',d));bpy.context.scene.camera=o;d.clip_start=.01;return o
def aim(c,loc,tgt,roll=0,lens=None,dof=None,fstop=2.8):
    c.location=loc;c.rotation_euler=((V(tgt)-V(loc)).to_track_quat('-Z','Y')@Euler((0,0,roll)).to_quaternion()).to_euler()
    if lens:c.data.lens=lens
    if dof is not None:c.data.dof.use_dof=True;c.data.dof.focus_distance=(V(dof)-V(loc)).length if hasattr(dof,'__len__') else dof;c.data.dof.aperture_fstop=fstop
def clamp(x,a=0,b=1):return max(a,min(b,x))
def ease(x):x=clamp(x);return x*x*(3-2*x)
def mix(a,b,t):
    if hasattr(a,'__len__'):return tuple(p+(q-p)*t for p,q in zip(a,b))
    return a+(b-a)*t
def kf(t,*ks):
    """ks: (t,value),… плавная интерполяция"""
    if t<=ks[0][0]:return ks[0][1]
    for (a,x),(b,y) in zip(ks,ks[1:]):
        if t<=b:return mix(x,y,ease((t-a)/(b-a)))
    return ks[-1][1]
def wob(t,s=0,f=1.):return .5*math.sin(t*1.7*f+s*2.1)+.3*math.sin(t*2.9*f+s*4.7)+.2*math.sin(t*4.3*f+s)
# ---------- персонаж
SK={'light':'#E9A987','warm':'#D9956F','pale':'#EDB698'}
def iris_mat(col):
    k=('iris',col)
    if k in MATS:return MATS[k]
    m=bpy.data.materials.new('eye');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n['Principled BSDF'];p.inputs['Roughness'].default_value=.08
    t=n.new('ShaderNodeTexCoord');nz=n.new('ShaderNodeVectorMath');nz.operation='NORMALIZE';d=n.new('ShaderNodeVectorMath');d.operation='DOT_PRODUCT';d.inputs[1].default_value=(0,-1,0)
    r=n.new('ShaderNodeValToRGB');e=r.color_ramp;e.interpolation='LINEAR'
    e.elements[0].position=.0;e.elements[0].color=(.86,.85,.82,1);e.elements[1].position=1;e.elements[1].color=(.004,.004,.005,1)
    dk=tuple(v*.25 for v in lin(col)[:3])+(1,)
    for pos,c in ((.842,(.86,.85,.82,1)),(.856,dk),(.89,lin(col)),(.948,lin(col)),(.957,(.004,.004,.005,1))):e.elements.new(pos).color=c
    l.new(t.outputs['Object'],nz.inputs[0]);l.new(nz.outputs[0],d.inputs[0]);l.new(d.outputs['Value'],r.inputs[0]);l.new(r.outputs[0],p.inputs['Base Color']);MATS[k]=m;return m
class Hand:
    def __init__(s,skin,side):
        s.e=empty();s.side=side;m=mat(skin,.5,sss=.15);k=1.12;s.f=[]
        ball((.040*k,.0185*k,.047*k),m,24,shape=lambda p:(p.x*(1.0 if p.z<0 else .86),p.y,p.z),par=s.e,loc=(0,0,-.046*k))
        ball((.029*k,.020*k,.03*k),m,16,par=s.e,loc=(0,0,-.012))
        for i,(x,ln,r) in enumerate(((-.030,.062,.0098),(-.0105,.070,.0105),(.0105,.066,.0102),(.030,.052,.0090))):
            j=empty(s.e,(x*k*side,0,(-.082+abs(x)*.16)*k));seg=[]
            par=j;L=[ln*.46*k,ln*.32*k,ln*.26*k]
            for q,h in enumerate(L):
                capsule((0,0,0),(0,0,-h),r*k*(1-.07*q),m,r*k*(1-.07*(q+1)),par=par);seg.append(par)
                if q<2:par=empty(par,(0,0,-h))
            s.f.append((seg,x))
        a=empty(s.e,(-.034*k*side,.006,-.03*k));b=empty(a,(0,0,-.036*k))
        capsule((0,0,0),(0,0,-.036*k),.0128*k,m,.0112*k,par=a);capsule((0,0,0),(0,0,-.030*k),.0112*k,m,.0095*k,par=b);s.t=(a,b)
    def pose(s,curl=.3,spread=.1,thumb=.4,index=None):
        for i,(seg,x) in enumerate(s.f):
            c=(index if (i==0 and index is not None) else curl)+(.06*i if curl<1 else 0)
            for q,e in enumerate(seg):e.rotation_euler=(c*(.9,1.1,.8)[q],-(x/.03)*spread*s.side if q==0 else 0,0)
        s.t[0].rotation_euler=(.35+.5*thumb,(.75-.5*thumb)*s.side,0);s.t[1].rotation_euler=(.7*thumb,0,0)
    def place(s,pos,d,palm):
        """d — куда смотрят пальцы, palm — куда смотрит ладонь"""
        z=-V(d).normalized();y=V(palm);y=(y-z*y.dot(z)).normalized();x=y.cross(z)
        # ладонь — локальная +Y… кривизна пальцев (−X-поворот) уводит их в +Y
        m=M((x,y,z)).transposed().to_4x4();m.translation=V(pos);s.e.matrix_basis=m;return m
class Person:
    def __init__(s,skin='light',hair='#2B1B14',eye='#4A7A5C',cloth='#33536B',sleeve=None,face=(1,1,1),jaw=.3,nose=1,style='short',beard=None,glasses=False,cap=None,mask=None,short_sleeve=False,pants='#2F3B45',knit=True,width=1.,brow=1.,h=1.,gown=None,steth=False,age=0):
        S=mat(SK.get(skin,skin),.5,sss=.18);s.S=S;s.skin=SK.get(skin,skin);s.reach=1;s.root=empty();s.tor=empty(s.root,(0,0,.82));s.h=h;s.w=width
        s.chest=s.tor;s.neck=empty(s.tor,(0,.0,.50));s.head=empty(s.neck,(0,-.012,.19));H=s.head
        cl=mat(cloth,.85,bump=('wave',55,.35,'X') if knit else ('noise',14,.25));s.cl=cl;w=width
        loft([(-.06,.135*w,.10*w),(-.02,.15*w,.112*w),(.10,.152*w,.112*w),(.24,.168*w,.12*w),(.36,.182*w,.116),(.435,.168*w,.10),(.485,.095,.078),(.51,.066,.064)],cl,par=s.tor)
        if gown:
            g=mat(gown,.8,bump=('noise',9,.35));s.gown=loft([(-.42,.19*w,.155*w),(-.2,.18*w,.15*w),(.0,.168*w,.132*w),(.12,.163*w,.126*w),(.26,.178*w,.131*w),(.38,.19*w,.125),(.44,.172*w,.106),(.475,.105,.086)],g,par=s.tor,cap=False)
        capsule((0,0,.47),(0,-.004,.60),.056,S,.052,par=s.tor);torus(.062,.013,cl,par=s.tor,loc=(0,0,.508))
        fx,fy,fz=face
        def shp(p):
            x,y,z=p;zz=-z if z<0 else 0
            x*=1-jaw*zz**1.6*(.9);y*=1-.10*zz
            if y<0:y*=.95;y+=.05*max(0,1-((abs(x)-.38)/.24)**2)*max(0,1-((z-.10)/.26)**2)   # глазницы
            if z<-.55 and y<0:y-=.06*(-z-.55)*2
            x+=math.copysign(.05,x)*max(0,1-((z+.18)/.25)**2)*max(0,-y) if abs(x)>.3 else 0   # скулы
            return x,y,z
        s.R=R=V((.142*fx,.152*fy,.182*fz));s.shp=shp
        hd=ball(R,S,56,shape=shp,par=H)
        s.bvh=BVHTree.FromPolygons([v.co.copy() for v in hd.data.vertices],[tuple(p.vertices) for p in hd.data.polygons])
        for sd in (-1,1):
            ball((.018,.030,.040),S,20,par=H,loc=(sd*.140*fx,.012,-.002),rot=(0,sd*-.12,sd*.45));ball((.008,.016,.024),mat('#C77F62',.6),12,par=H,loc=(sd*.153*fx,.004,-.002),rot=(0,0,sd*.45))
        n=nose;ny=s.fy(0,-.02)
        capsule((0,ny+.010,.030),(0,ny-.012*n,-.026),.0125,S,.0195*n**.5,par=H)
        for sd in (-1,1):ball((.0115,.013,.0105),S,14,par=H,loc=(sd*.0155*n**.5,ny-.002,-.031))
        s.eyes=[];ex=.054*fx;ez=.022;er=.0335
        for sd in (-1,1):
            ey=s.fy(sd*ex,ez)+.0175;e=ball(er,iris_mat(eye),36,par=H,loc=(sd*ex,ey,ez))
            def half(up):
                bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=32,v_segments=24,radius=er*1.075)
                bmesh.ops.delete(bm,geom=[v for v in bm.verts if (v.co.z<-.0005 if up else v.co.z>.0005)],context='VERTS')
                o=frombm(bm,S,par=H,loc=(sd*ex,ey,ez));d=o.modifiers.new('s','SOLIDIFY');d.thickness=.0026;d.offset=1;return o
            up,lo=half(1),half(0)
            ls=tube([(math.sin(a)*er*1.11,-math.cos(a)*er*1.11,.0012) for a in [(-1.25+.25*i) for i in range(11)]],.0017,mat('#2A1712',.7),par=up)
            br=empty(H,(sd*ex*1.03,s.fy(sd*ex,ez+.052)-.004,ez+.054));wd=.030*fx
            pts=[(-sd*wd,-.004,-.002),(-sd*wd*.4,-.007,.005),(sd*wd*.4,-.002,.006),(sd*wd*1.1,.012,-.003)]
            tube(pts,.0072*brow,mat(hair,.9,bump=('noise',120,.6)),rad=[.9,1.15,1.,.35],par=br)
            s.eyes.append((e,up,lo,br,sd,br.location.copy()))
        s.mouth=tube([(0,0,0)]*7,.0042,mat('#7E3B30',.6),par=H);s.lip=tube([(0,0,0)]*5,.0062,mat('#CC7E68',.5),par=H)
        s.mo=ball((.022,.006,.012),mat('#3A1012',.6),20,par=H);s.masked=0
        if style!='bald' and not cap:s.shell(hair,style)
        elif cap:
            s.shell(hair,'under');th=lambda y:.36+.12*max(0,-y)-.44*ease((y-.0)/.7);s.cover(cap,lambda x,y,z:z>th(y),.019,thr=th)
        if beard:s.cover(beard,lambda x,y,z:y<.42 and z<-.05-.42*max(0,-y)*(abs(x)<.62)+.0 and z<.0 and not(abs(x)<.30 and y<-.5 and z>-.60 and z<-.34),.013,bump=('noise',60,1.),rough=.95,smooth=9)
        s.maskE=None
        if mask:
            s.maskE=s.cover(mask,lambda x,y,z:y<-.02 and z<.0+.12*max(0,1-(abs(x)/.42)**2) and z>-.93,.010,smooth=5,bulge=.036)
            for sd in (-1,1):tube([(sd*.118,-.085,-.012),(sd*.150,-.03,.012),(sd*.150,.04,.03)],.0035,mat(mask,.8),par=H)
        if glasses:
            g=mat('#20262B',.35);
            for sd in (-1,1):
                gy=s.fy(sd*ex,ez)-.034;torus(.043,.0035,g,par=H,loc=(sd*ex,gy,ez),rot=(pi/2,0,sd*.10));tube([(sd*(ex+.043),gy+.004,ez+.004),(sd*.150*fx,-.05,ez+.008),(sd*.150*fx,.02,ez+.004)],.003,g,par=H)
            tube([(-.013,s.fy(0,ez)-.030,ez+.006),(0,s.fy(0,ez)-.034,ez+.011),(.013,s.fy(0,ez)-.030,ez+.006)],.003,g,par=H)
        am=mat(gown,.8,bump=('noise',9,.35)) if gown else cl
        s.arm=[];s.hand=[]
        for i,sd in enumerate((-1,1)):
            if short_sleeve:
                a=tube([(0,0,0)]*6,.046,S);b=tube([(0,0,0)]*4,.064,am);s.arm.append((a,b,None))
            else:
                a=tube([(0,0,0)]*6,.060,am);c=torus(.040,.011,am);s.arm.append((a,None,c))
            s.hand.append(Hand(s.skin,sd))
        s.leg=[(tube([(0,0,0)]*5,.080,mat(pants,.85,bump=('noise',20,.2))),ball((.058,.125,.05),mat('#33251D',.6),24,shape=lambda p:(p.x,p.y,max(p.z,-.55)))) for _ in (0,1)]
        if steth:
            k=mat('#23282C',.4);tube([(-.075,-.05,.49),(-.10,-.13,.38),(-.045,-.150,.24),(0,-.148,.19)],.0065,k,par=s.tor);tube([(.075,-.05,.49),(.10,-.13,.38),(.045,-.150,.24),(0,-.148,.19)],.0065,k,par=s.tor)
            tube([(0,-.148,.19),(.01,-.152,.10),(.05,-.146,.06)],.0065,k,par=s.tor);cyl(.021,.012,mat('#B9C2C6',.25,1),par=s.tor,loc=(.055,-.146,.05),rot=(pi/2,0,0))
        s.face()
    def fy(s,x,z):
        h=s.bvh.ray_cast(V((x,-1,z)),V((0,1,0)));return h[0].y if h[0] else -.1
    def cover(s,col,keep,off,edge=0,bulge=0,thr=None,bump=('noise',22,.25),rough=.85,smooth=3):
        bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=72,v_segments=48,radius=1)
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if not keep(*v.co)],context='VERTS')
        if thr:
            for v in bm.verts:
                if any(e.is_boundary for e in v.link_edges):
                    z=thr(v.co.y);h=math.hypot(v.co.x,v.co.y) or 1;k=math.sqrt(max(0,1-z*z))/h;v.co=V((v.co.x*k,v.co.y*k,z))
        for v in bm.verts:q=v.co.copy();p=V(s.shp(q));b=bulge*math.exp(-(q.x/.24)**2-((q.z+.06)/.24)**2);v.co=V((p.x*(s.R.x+off),p.y*(s.R.y+off)-b,p.z*(s.R.z+off)))
        o=frombm(bm,mat(col,rough,bump=bump),par=s.head)
        d=o.modifiers.new('m','SMOOTH');d.iterations=smooth;d.factor=.5
        d=o.modifiers.new('s','SOLIDIFY');d.thickness=.008;d.offset=0;d=o.modifiers.new('u','SUBSURF');d.levels=d.render_levels=1;return o
    def shell(s,col,style):
        f=(lambda x,y,z:(z>.52+.12*math.cos(x*5) if y<-.35 else z>.30 if y<-.05 else z>-.02 if y<.25 else z>-.42)) if style!='under' else (lambda x,y,z:y>.05 and z>-.40 and z<.3)
        s.cover(col,f,.016 if style!='under' else .008,bump=('wave',38,.8,'X'),rough=.75)
        if style=='short':
            for i in range(9):
                a=-.9+i*.225;x=math.sin(a)*.115;z=.128+.030*math.cos(a);y=s.fy(x*.9,.10)-.004
                capsule((x+.03,y+.050,z+.018),(x-.012,y-.002,z-.024+.006*math.sin(i*2.3)),.019,mat(col,.75,bump=('wave',38,.8,'X')),.010,par=s.head)
        if style=='side':
            for i in range(8):
                a=i/7;capsule((.075-.02*a,-.10+.11*a,.140+.022*math.sin(a*3)),(-.085-.03*a,-.118+.12*a,.118+.02*math.sin(a*3)),.022,mat(col,.75,bump=('wave',30,.8,'X')),.014,par=s.head)
    def face(s,blink=0,up=0,brow=0,frown=0,smile=.2,open=0,width=1,sad=0,gaze=None,look=(0,0)):
        """blink 0..1, up — шире глаза, brow — подъём, frown — к переносице вниз, sad — домиком"""
        for e,u,l,b,sd,bl in s.eyes:
            a=mix(math.radians(33+13*up),math.radians(-27),blink);u.rotation_euler=(-a,0,sd*.05);l.rotation_euler=(mix(math.radians(33+5*up-8*max(0,smile)),math.radians(29),blink),0,0)
            if gaze is not None:
                d=(s.Mh.inverted()@V(gaze))-e.location;yaw=clamp(math.atan2(d.x,-d.y),-.62,.62);pit=clamp(math.atan2(d.z,math.hypot(d.x,d.y)),-.45,.45)
            else:yaw,pit=look
            e.rotation_euler=(-pit,0,yaw)
            b.location=bl+V((-sd*.005*frown,0,.013*brow-.011*frown-.012*max(0,blink-.5)));b.rotation_euler=(0,sd*(.36*sad-.33*frown),0)
        hide=s.masked>.5;s.mouth.hide_render=hide or open>.12;s.lip.hide_render=hide;s.mo.hide_render=hide or open<=.12
        w=.034*width*(1+.18*smile);z0=-.086*s.R.z/.182;P=[]
        for i in range(7):
            q=-1+i/3;x=w*q;z=z0+.013*smile*q*q-.004*smile;P.append((x,s.fy(x,z)-.0005,z))
        settube(s.mouth,P,[.35,.8,1,1,1,.8,.35]);zz=z0-.0135-.017*open
        settube(s.lip,[(w*.62*q,s.fy(w*.62*q,zz)+.0022,zz+.003*q*q) for q in (-1,-.5,0,.5,1)],[.3,.9,1.05,.9,.3])
        s.mo.location=(0,s.fy(0,z0)+.0015,z0-.004-.008*open);s.mo.scale=(.75+.35*width*(1-.4*open)+.2*max(0,smile),1,.35+1.25*open)
    def pose(s,root=(0,0,0),yaw=0,lean=0,side=0,twist=0,hip=.82,head=(0,0,0),L=None,R=None,elbow=(None,None),feet=None,breath=0,legs=True):
        """L/R — руки персонажа (левая у него — +X): (pos,dir,palm,dict(pose)). head=(наклон вниз,поворот,завал)"""
        Mr=M.Translation(root)@M.Rotation(yaw,4,'Z')@M.Scale(s.h,4);s.root.matrix_basis=Mr
        T=M.Translation((0,0,hip))@Euler((lean,side,twist)).to_matrix().to_4x4();s.tor.matrix_basis=T
        N=M.Translation((0,0,.50+.004*breath))@Euler((head[0],head[2],head[1])).to_matrix().to_4x4();s.neck.matrix_basis=N
        s.Mt=Mr@T;s.Mh=s.Mt@N@M.Translation((0,-.012,.19))
        for i,(sd,h) in enumerate(((-1,R),(1,L))):
            Sh=s.Mt@V((sd*.150*s.w,0,.395+.004*breath))
            if h is None:
                d=s.Mt.to_3x3();h=(Sh+d@V((sd*.075,-.05,-.47)),d@V((-sd*.05,-.12,-1)),d@V((-sd,.1,0)),dict(curl=.35))
            P=V(h[0]);k=s.h;u,f=.275*k*s.reach,.255*k*s.reach;D=P-Sh;ln=D.length
            if ln>(u+f)*.985:P=Sh+D*((u+f)*.985/ln);D=P-Sh;ln=D.length
            pole=V(elbow[1-i]) if elbow[1-i] is not None else s.Mt.to_3x3()@V((sd*.8,.45,-1))
            a=(u*u-f*f+ln*ln)/(2*ln);hh=math.sqrt(max(0,u*u-a*a));n=D/ln;q=(pole-n*pole.dot(n)).normalized();E=Sh+n*a+q*hh
            A,B,C=s.arm[i];pts=[Sh-(E-Sh)*.12,Sh.lerp(E,.55),E+q*.012,E.lerp(P,.5),P]
            pts[0]=Sh+s.Mt.to_3x3()@V((-sd*.055,0,.012));pts.insert(1,Sh+(E-Sh)*.10+s.Mt.to_3x3()@V((sd*.012,0,.018)));settube(A,pts,[1.0*k,1.16*k,1.06*k,.95*k,.88*k,.74*k])
            if B:settube(B,[pts[0],pts[1],Sh.lerp(E,.45),Sh.lerp(E,.74)],[1*k,1.12*k,1*k,1.02*k])
            if C:C.matrix_basis=M.Translation(P)@(P-E).to_track_quat('Z','Y').to_matrix().to_4x4()@M.Scale(k,4)
            hm=s.hand[i];hm.pose(**(h[3] if len(h)>3 else {}));hm.place(P+(V(h[1]).normalized())*.004,h[1],h[2]);hm.e.matrix_basis=hm.e.matrix_basis@M.Scale(k,4)
        for i,sd in enumerate((-1,1)):
            t,sh=s.leg[i];t.hide_render=sh.hide_render=not legs
            if not legs:continue
            Hp=s.Mt@V((sd*.075*s.w,0,-.03));F=V(feet[i]) if feet else Mr@V((sd*.095,0,.05));Kn=Hp.lerp(F,.5)+Mr.to_3x3()@V((0,-.03,0))
            settube(t,[Hp,Hp.lerp(Kn,.6),Kn,Kn.lerp(F,.6),F],[1.05,1,.86,.78,.72]);sh.matrix_basis=M.Translation(F+Mr.to_3x3()@V((0,-.05,.005)))@M.Rotation(yaw,4,'Z')
def mirror():
    """Круглое зеркало: оранжевая оправа — единственный оранжевый предмет в кадре. Лицо зеркала — локальная +Z."""
    e=empty();o=mat('#FF4A1C',.35);cyl(.128,.012,o,par=e,loc=(0,0,-.008),seg=64);cyl(.121,.004,mat('#F4F8F8',0,1),par=e,loc=(0,0,0),seg=96,bev=.0002);torus(.127,.0125,o,par=e)
    capsule((0,-.135,-.004),(0,-.30,-.004),.0135,o,.0165,par=e);return e
def place(e,pos,z,y=(0,0,1)):
    z=V(z).normalized();y=V(y);y=(y-z*y.dot(z)).normalized();x=y.cross(z);m=M((x,y,z)).transposed().to_4x4();m.translation=V(pos);e.matrix_basis=m;return m

def grip(g,ax,frm,side,curl=1.3,thumb=.95):
    """Хват ручки: g — точка на ручке, ax — ось ручки (вверх), frm — откуда тянется рука, side −1 правая / +1 левая"""
    ax=V(ax).normalized();d=V(g)-V(frm);d=(d-ax*d.dot(ax)).normalized();p=ax.cross(d)*(-side);return (V(g)-p*.028-d*.078,d,p,dict(curl=curl,thumb=thumb,spread=.0))
