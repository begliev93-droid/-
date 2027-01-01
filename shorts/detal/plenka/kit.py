# Набор для 3D-сцен (Blender bpy): материалы, примитивы, строитель, разрез пола
import bpy,math,random
from mathutils import Vector as V
C=dict(teal=(.03,.17,.2),wall=(.07,.27,.3),cream=(.8,.7,.52),sand=(.78,.5,.2),soil=(.14,.06,.03),conc=(.36,.37,.37),conc2=(.24,.25,.26),
 film=(.02,.42,.85),water=(.01,.2,.9),orange=(.9,.2,.02),yellow=(.95,.5,.03),skin=(.78,.42,.25),brown=(.2,.075,.03),denim=(.04,.13,.28),
 white=(.85,.82,.75),dark=(.02,.02,.025),card=(.5,.27,.11),red=(.75,.05,.03),green=(.1,.3,.06),grey=(.45,.46,.47),pink=(.6,.18,.12),tea=(.3,.07,.01))
M={}
THREADS=1
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); M.clear(); random.seed(7); LABELS.clear()
def mat(n,rough=.75,bump=.12,scale=9,alpha=1,emit=0,var=.12):
    k=(n,rough,bump,scale,alpha,emit,var)
    if k in M: return M[k]
    m=bpy.data.materials.new(str(n)); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; c=C[n] if isinstance(n,str) else n
    b.inputs['Roughness'].default_value=rough; b.inputs['Alpha'].default_value=alpha; b.inputs['Base Color'].default_value=(*c,1)
    if emit: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emit
    if bump:
        g=t.nodes.new('ShaderNodeTexCoord'); N=t.nodes.new('ShaderNodeTexNoise'); N.inputs['Scale'].default_value=scale; N.inputs['Detail'].default_value=4
        t.links.new(g.outputs['Object'],N.inputs['Vector']); B=t.nodes.new('ShaderNodeBump'); B.inputs['Strength'].default_value=bump; B.inputs['Distance'].default_value=.05
        t.links.new(N.outputs[0],B.inputs['Height']); t.links.new(B.outputs[0],b.inputs['Normal'])
        r=t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.7
        r.color_ramp.elements[0].color=(*[x*(1-var*2) for x in c],1); r.color_ramp.elements[1].color=(*[min(1,x*(1+var)) for x in c],1)
        t.links.new(N.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],b.inputs['Base Color'])
    M[k]=m; return m
def wetmat(base,z,soft=.12,scale=22,wet=(.02,.075,.16),inv=False):
    """Материал, который темнеет от воды ниже высоты z (мировая ось Z)"""
    m=mat(base,.85,.25,scale).copy(); t=m.node_tree; b=t.nodes['Principled BSDF']; col=b.inputs['Base Color'].links[0].from_socket
    g=t.nodes.new('ShaderNodeNewGeometry'); s=t.nodes.new('ShaderNodeSeparateXYZ'); n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=2.4
    t.links.new(g.outputs['Position'],s.inputs[0]); t.links.new(g.outputs['Position'],n.inputs['Vector'])
    a=t.nodes.new('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=.55; a.inputs[2].default_value=-.27; t.links.new(n.outputs[0],a.inputs[0])
    d=t.nodes.new('ShaderNodeMath'); t.links.new(a.outputs[0],d.inputs[0]); t.links.new(s.outputs[2],d.inputs[1])
    r=t.nodes.new('ShaderNodeMapRange'); r.inputs[1].default_value=z-soft; r.inputs[2].default_value=z+soft; r.inputs[3].default_value=0 if inv else 1; r.inputs[4].default_value=1 if inv else 0; t.links.new(d.outputs[0],r.inputs[0])
    x=t.nodes.new('ShaderNodeMix'); x.data_type='RGBA'; t.links.new(r.outputs[0],x.inputs[0]); t.links.new(col,x.inputs[6]); x.inputs[7].default_value=(*wet,1); t.links.new(x.outputs[2],b.inputs['Base Color'])
    return m
def fin(o,m,smooth=True):
    o.data.materials.clear(); o.data.materials.append(mat(m) if isinstance(m,(str,tuple)) else m)
    if smooth and o.type=='MESH':
        for p in o.data.polygons: p.use_smooth=True
    return o
def box(l,s,m,bev=.03,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=l,rotation=rot); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev: d=o.modifiers.new('b','BEVEL'); d.width=min(bev,min(s)*.45); d.segments=3
    return fin(o,m,False)
def sph(l,s,m,rot=(0,0,0),seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,location=l,rotation=rot); o=bpy.context.object; o.scale=s if hasattr(s,'__len__') else (s,)*3; return fin(o,m)
def cyl(l,r,h,m,rot=(0,0,0),bev=.02,r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=r if r2 is None else r2,depth=h,location=l,rotation=rot); o=bpy.context.object
    if bev: d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=3; d.limit_method='ANGLE'
    fin(o,m); o.data.set_sharp_from_angle(angle=.7); return o
def tor(l,R,r,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=l,rotation=rot,major_segments=64); return fin(bpy.context.object,m)
def tube(ps,r,m,cyc=False):
    """Гладкая трубка через точки; r — число или список радиусов"""
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=1; c.bevel_resolution=6; c.resolution_u=10; s=c.splines.new('BEZIER'); s.bezier_points.add(len(ps)-1); s.use_cyclic_u=cyc
    R=r if hasattr(r,'__len__') else [r]*len(ps)
    O=V(ps[0])
    for p,q,w in zip(s.bezier_points,ps,R): p.co=V(q)-O; p.handle_left_type=p.handle_right_type='AUTO'; p.radius=w
    o=bpy.data.objects.new('c',c); o.location=O; bpy.context.collection.objects.link(o); c.materials.append(mat(m) if isinstance(m,(str,tuple)) else m)
    if not cyc: sph(ps[0],R[0],m,seg=20); sph(ps[-1],R[-1],m,seg=20)
    return o
def drop(l,s=.1,up=False):
    """Капля: шар + конус, остриё против движения"""
    w=mat('water',.1,0,emit=.55); sph(l,s,w,seg=24); d=-1 if up else 1
    cyl((l[0],l[1],l[2]+d*s*1.12),s*.86,s*1.5,w,(math.pi if up else 0,0,0),0,.0)
def arrow(a,b,r,m):
    a,b=V(a),V(b); d=(b-a).normalized(); e=b-d*r*3.4; q=d.to_track_quat('Z','Y').to_euler()
    cyl((a+e)/2,r,(e-a).length,m,q,.01); cyl((e+b)/2,r*2.3,(b-e).length,m,q,.01,0)
def sheet(l,sx,sy,m,amp=.03,nz=1.4,f=None,n=90):
    """Волнистое полотно плёнки; f(x,y)->z добавка"""
    from mathutils import noise
    vs=[];fs=[]
    for j in range(n+1):
        for i in range(n+1):
            x=(i/n-.5)*sx; y=(j/n-.5)*sy; p=V((x+l[0],y+l[1],3.3)); z=amp*(noise.noise(p*nz)+.8*(1-abs(noise.noise(p*nz*1.7)))**6)
            q=(x,y,z); q=f(x,y,z) if f else q; vs.append((q[0]+l[0],q[1]+l[1],q[2]+l[2]))
    for j in range(n):
        for i in range(n): a=j*(n+1)+i; fs.append((a,a+1,a+n+2,a+n+1))
    me=bpy.data.meshes.new('s'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('s',me); bpy.context.collection.objects.link(o); return fin(o,m)
film=lambda a=.62: mat('film',.16,0,alpha=a,emit=.12)
def area(l,t,e,s,c=(1,1,1)):
    d=bpy.data.lights.new('a','AREA'); d.energy=e; d.size=s; d.color=c; o=bpy.data.objects.new('a',d); o.location=l; o.rotation_euler=(V(t)-V(l)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o)
LABELS=[]
def project(p):
    s=bpy.context.scene; o=s.camera; bpy.context.view_layer.update(); q=o.matrix_world.inverted()@V(p); k=o.data.lens/36; return .5+k*q.x/-q.z*16/9,.5-k*q.y/-q.z
def setup(cam,tgt,lens=45,bg=(.05,.2,.24),amb=.75,key=900,fill=250,ld=(-4,-6,8),dof=None):
    s=bpy.context.scene; w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; n=w.node_tree.nodes['Background']; n.inputs[0].default_value=(*bg,1); n.inputs[1].default_value=amb
    T=V(tgt); area(T+V(ld),T,key,2.5,(1,.86,.7)); area(T+V((6,-5,3)),T,fill,5,(.55,.8,1)); area(T+V((2,6,6)),T,key*.5,3,(1,.75,.5))
    d=bpy.data.cameras.new('c'); d.lens=lens; d.sensor_fit='VERTICAL'; d.sensor_height=36; o=bpy.data.objects.new('c',d); o.location=cam; o.rotation_euler=(T-V(cam)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); s.camera=o
    if dof: d.dof.use_dof=True; d.dof.focus_distance=(T-V(cam)).length; d.dof.aperture_fstop=dof
def render(path,w=540,h=960,spp=24):
    s=bpy.context.scene; r=s.render; r.engine='CYCLES'; r.resolution_x=w; r.resolution_y=h; c=s.cycles; c.samples=spp; c.use_denoising=True; c.max_bounces=c.diffuse_bounces=c.glossy_bounces=2; c.denoising_quality='BALANCED'; c.adaptive_threshold=.1; c.adaptive_min_samples=0; c.use_light_tree=False; c.caustics_reflective=c.caustics_refractive=False; c.transparent_max_bounces=6; c.use_adaptive_sampling=True
    s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'; s.view_settings.exposure=.35; c.seed=3; s.render.image_settings.compression=15; r.filepath=path; r.threads_mode='FIXED'; r.threads=THREADS; bpy.ops.render.render(write_still=True)
# ---------- разрез пола ----------
def slab(x,w,d,top,h,m='conc',pebbles=38,wet=None):
    """Бетон с камешками на срезе; верх на top, передний срез y=-d/2"""
    box((x,0,top-h/2),(w,d,h),wetmat(m,wet) if wet is not None else mat(m,.85,.25,22),.02)
    for _ in range(pebbles):
        r=random.uniform(.035,.085); sph((x+random.uniform(-w/2+.1,w/2-.1),-d/2+r*.25,random.uniform(top-h+.08,top-.08)),(r*1.25,r*.5,r),random.choice(['grey','conc2',(.5,.44,.36),(.3,.27,.25)]),(0,random.random()*3,0),16)
def ground(x,w,d,top,hs=.7,hg=1.5,wet=None,water=True):
    box((x,0,top-hs/2),(w,d,hs),wetmat('sand',wet,scale=60) if wet is not None else mat('sand',.95,.5,60),.02)
    zg=top-hs; box((x,0,zg-hg/2),(w,d,hg),wetmat('soil',zg-hg*.45,scale=9,wet=(.005,.05,.13)),.02)
    for _ in range(14):
        r=random.uniform(.06,.14); sph((x+random.uniform(-w/2+.15,w/2-.15),-d/2+.01,zg-random.uniform(.12,hg-.1)),(r*1.4,r*.4,r),random.choice([(.25,.17,.11),(.3,.24,.19)]),(0,random.random()*3,0),16)
    if water: box((x,0,zg-hg+.13),(w+.015,d+.015,.26),mat('water',.15,0,emit=.25),.02)
def garage(x,w,d,z,wall='wall',h=2):
    """Гараж без передней стены"""
    t=.12; box((x,d/2-t/2,z+h/2),(w,t,h),wall); [box((x+s*(w/2-t/2),0,z+h/2),(t,d,h),wall) for s in(-1,1)]
    for s in(-1,1): box((x+s*w*.25,-.05,z+h+.27),(w*.58,d+.3,.11),'orange',.03,(0,s*.42,0))
    box((x,-.1,z+h+.1),(w*.62,d*.9,.22),wall); box((x,-.1,z+h+.24),(w*.34,d*.9,.2),wall); box((x,d/2-.14,z+h*.67),(.62,.05,.5),'cream',.02); box((x,d/2-.17,z+h*.67),(.5,.04,.38),'teal',.01)
def carton(l,s=.6,m=None,wet=False,rot=0,open_=False):
    x,y,z=l; box((x,y,z+s*.4),(s,s*.8,s*.8),wetmat('card',z+s*.3,.05,wet=(.08,.035,.015)) if wet else mat('card'),.02,(0,0,rot)); box((x,y,z+s*.4),(s*.16,s*.815,s*.815),'cream',.01,(0,0,rot))
# ---------- строитель ----------
def ik(a,b,l1,l2,pole):
    a,b=V(a),V(b); d=b-a; L=min(d.length,(l1+l2)*.995); d.normalize(); x=(l1*l1-l2*l2+L*L)/(2*L); h=math.sqrt(max(0,l1*l1-x*x)); p=V(pole)-d*V(pole).dot(d); p.normalize(); return a+d*x+p*h,a+d*L
def worker(o=(0,0,0),hands=((-.5,-.7,1.2),(.5,-.7,1.2)),look=(0,0),mood='calm',shirt='yellow',lean=0,head_tilt=0,legs=True,crouch=0,feet=((0,0),(0,0)),blink=0):
    """Бригадир: каска, усы, комбинезон, перчатки. Лицом к −Y. look: сдвиг зрачков"""
    O=V(o); hip=O+V((0,crouch*.5,.95-crouch)); ch=hip+V((0,-math.sin(lean)*.75,math.cos(lean)*.75)); 
    mix=lambda k:hip.lerp(ch,k)
    tube([mix(-.05),mix(.4),mix(.85)],[.37,.42,.37],shirt); tube([mix(-.12),mix(.18),mix(.5)],[.385,.435,.425],'denim')
    for s in(-1,1):
        a=mix(.45)+V((s*.2,-.39,0)); b=mix(.98)+V((s*.24,-.24,.04)); e=mix(1.08)+V((s*.24,.05,.05)); tube([a,(a+b)/2+V((0,-.05,0)),b,e],.055,'denim'); sph(a+V((0,-.06,0)),(.05,.03,.05),'cream',seg=16)
    box(mix(.3)+V((0,-.44,0)),(.3,.05,.2),'denim',.03)
    if legs:
        for s,ft in zip((-1,1),feet): f=O+V((s*.2,ft[0],.12+ft[1])); tube([hip+V((s*.17,0,-.05)),hip.lerp(f,.5)+V((s*.02,-.04-crouch*.9,0)),f],[.2,.17,.16],'denim'); sph(f+V((0,-.1,-.01)),(.17,.28,.12),'brown')
    for s,h in zip((-1,1),hands):
        sh=mix(.86)+V((s*.34,0,0)); H=O+V(h); e,H=ik(sh,H,.43,.43,(s*.8,.3,-1)); tube([sh,sh.lerp(e,.55),e],[.165,.15,.13],shirt); tube([e,e.lerp(H,.5),H],[.121,.112,.1],'skin' if False else shirt)
        d=(H-e).normalized(); q=d.to_track_quat('Z','Y').to_euler(); tor(H+d*.0,.105,.035,'cream',q); sph(H+d*.11,(.12,.1,.13),'cream',q)
        side=V((-s,0,.25)).normalized()
        for k in range(4): z=H+d*.19+V((0,0,.085-.055*k)); tube([z,z+d*.06+side*.02,z+d*.09+side*.06],[.042,.04,.034],'cream')
        tube([H+d*.08+side*.08,H+d*.13+side*.14],[.045,.038],'cream')
    # голова
    hc=ch+V((0,-.06-lean*.1,.52)); tube([ch+V((0,0,.05)),hc-V((0,0,.2))],.15,'skin'); tor(ch+V((0,-.01,.1)),.17,.05,shirt)
    before=set(bpy.data.objects); S=V((.36,.34,.41)); sk=mat('skin',.6,.05,7,var=.05)
    sph((0,0,0),S,sk); sph((0,-.03,-.16),(.3,.31,.25),sk)
    for s in(-1,1):
        sph((s*.36,.02,-.02),(.06,.09,.11),sk); ec=V((s*.135,-.285,.06)); sph(ec,(.095,.075,.105),mat('white',.25,0)); g=ec+V((look[0]*.05,-.062,look[1]*.05)); sph(g,(.046,.022,.05),mat((.06,.2,.11),.2,0)); sph(g+V((0,-.012,0)),(.025,.018,.028),mat('dark',.1,0)); sph(g+V((.015,-.03,.02)),.008,mat('white',.1,0,emit=1),seg=10)
        up={'calm':(.0,.0),'wow':(.05,.02),'sad':(.02,.05),'smile':(.03,.0)}[mood]
        tube([(s*.055,-.35,.165+up[0]*.6+up[1]),(s*.14,-.35,.19+up[0]*.6),(s*.225,-.305,.165+up[0]*.6-up[1])],[.022,.032,.02],'brown')
        sph(ec+V((0,-.004-.012*blink,(.058 if mood!='wow' else .085)*(1-blink))),(.103,.08+.012*blink,.055+.055*blink),sk)
        tube([(s*.02,-.375,-.125),(s*.1,-.37,-.145),(s*.2,-.315,-.185 if mood!='smile' else -.15)],[.05,.055,.02],'brown')
    sph((0,-.37,-.035),(.075,.085,.08),mat((.8,.36,.22),.55,.05,7))
    if mood=='wow': sph((0,-.325,-.235),(.055,.03,.06),mat((.15,.02,.02),.5,0))
    else: k=-.02 if mood=='sad' else .03; tube([(-.08,-.318,-.22+k*.5),(0,-.335,-.235-k*.2),(.08,-.318,-.22+k*.5)],.014,mat('pink',.5,0))
    # каска
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=(0,.02,.2)); hm=bpy.context.object; hm.scale=(.42,.44,.38)
    import bmesh; bm=bmesh.new(); bm.from_mesh(hm.data); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<.12],context='VERTS'); bm.to_mesh(hm.data); bm.free(); hm.modifiers.new('s','SOLIDIFY').thickness=.06; fin(hm,mat('orange',.35,.04))
    tor((0,.02,.245),.415,.028,mat('orange',.35,.04)).scale=(1,1.04,1); sph((0,-.37,.245),(.27,.2,.03),mat('orange',.35,.04))
    tube([(0,-.36,.4),(0,-.15,.57),(0,.1,.6),(0,.35,.45)],.045,mat('orange',.35,.04))
    bpy.ops.object.empty_add(location=(0,0,0)); E=bpy.context.object
    for x in set(bpy.data.objects)-before-{E}: x.parent=E
    E.location=hc; E.rotation_euler=(lean*.35-look[1]*(.16 if look[1]<0 else .42),head_tilt,look[0]*.45)
