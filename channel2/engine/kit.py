"""kit — общее для роликов 10+: группы, настроение света, звёзды, Земля, запуск рендера."""
import sys,os,time
from k3 import *
import k3
FT=os.path.dirname(os.path.abspath(__file__))+'/fonts/RubikBlack.ttf'
FPS=24;OR='#FF4A1C';G={};PEO={};YH=pi/2
_mx=k3.mix
def mix(a,b,t):
    r=_mx(a,b,t);return r if isinstance(r,(int,float)) else V(r)
Rz=lambda a:M.Rotation(a,4,'Z')
T_=M.Translation
def grp(name,f):
    a=set(bpy.data.objects);r=f();G[name]=G.get(name,[])+[o for o in bpy.data.objects if o not in a];return r
def vis(*on):
    for k,L in G.items():
        for o in L:o.hide_render=k not in on
    for k,P in PEO.items():P.on=k in on
def people(**k):
    PEO.update(k)
    for P in k.values():P.face=(lambda P,f0:lambda **q:f0(**q) if P.on else None)(P,P.face);P.on=True;P.pose()
def PP(P,root,yaw=0,L=None,R=None,elbow=(None,None),**k):
    if not P.on:return
    m=T_(root)@Rz(yaw);r=m.to_3x3();f=lambda h:None if h is None else (m@V(h[0]),r@V(h[1]),r@V(h[2]),h[3])
    P.pose(root,yaw=yaw,L=f(L),R=f(R),elbow=tuple(None if e is None else r@V(e) for e in elbow),**k)
def walkfeet(root,yaw,ph,st=.2,z=.05):
    m=T_(root)@Rz(yaw);return [m@V((sd*.10,-st*math.sin(ph+a),z+.08*max(0,math.cos(ph+a)))) for sd,a in((-1,pi),(1,0))]
def dup(o,par=None,loc=(0,0,0),rot=(0,0,0),sc=(1,1,1)):
    c=o.copy();c.parent=None;c.matrix_parent_inverse=M.Identity(4);link(c,par,loc,rot,sc);return c
def hm(P,i):return P.hand[i].e.matrix_basis
def blinks(t,*a):return max([0]+[max(0,1-abs(t-x)/.10) for x in a])
def remesh(parts,m,vox=.01,smooth=8):
    """склеить набор шаров/капсул в одно гладкое тело"""
    bpy.context.view_layer.update();bm=bmesh.new()
    for o in parts:
        q=bmesh.new();q.from_mesh(o.data);q.transform(o.matrix_basis);me=bpy.data.meshes.new('t');q.to_mesh(me);q.free();bm.from_mesh(me);bpy.data.objects.remove(o)
    o=frombm(bm,m);d=o.modifiers.new('r','REMESH');d.mode='VOXEL';d.voxel_size=vox;d.use_smooth_shade=True;d=o.modifiers.new('s','SMOOTH');d.iterations=smooth;d.factor=.5
    dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
    if not me.materials:me.materials.append(m)
    return o
def paint(o,m):
    for c in [o]+list(o.children_recursive):
        if c.type in('MESH','CURVE') and c.data.materials:c.data.materials[0]=m
def stars(R,n=420,lo=-1):
    bm=bmesh.new()
    for _ in range(n):
        a=R.uniform(0,2*pi);z=R.uniform(lo,1);r=math.sqrt(1-z*z);bmesh.ops.create_icosphere(bm,subdivisions=1,radius=R.uniform(.10,.30),matrix=T_((150*r*math.cos(a),150*r*math.sin(a),150*z)))
    return frombm(bm,mat('#FFFFFF',.5,emit=2.2))
def earthmat(k=1,em=.35):
    m=bpy.data.materials.new('earth');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;p=n['Principled BSDF'];p.inputs['Roughness'].default_value=.55;t=n.new('ShaderNodeTexCoord')
    def noise(sc,dt,stops,off=0,dis=0):
        x=n.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=sc*k;x.inputs['Detail'].default_value=dt;x.inputs['Distortion'].default_value=dis;mp=n.new('ShaderNodeMapping');mp.inputs['Location'].default_value=(off,off,0);l.new(t.outputs['Object'],mp.inputs['Vector']);l.new(mp.outputs['Vector'],x.inputs['Vector']);r=n.new('ShaderNodeValToRGB');l.new(x.outputs['Fac'],r.inputs['Fac']);e=r.color_ramp.elements
        e[0].position,e[0].color=stops[0][0],lin(stops[0][1]);e[1].position,e[1].color=stops[1][0],lin(stops[1][1]);return r.outputs['Color']
    a=noise(1.6,7,((.545,'#1B5FA8'),(.575,'#5F8F48')));b=noise(2.6,9,((.53,'#000000'),(.63,'#FFFFFF')),4,.9);x=n.new('ShaderNodeMix');x.data_type='RGBA';l.new(b,x.inputs[0]);l.new(a,x.inputs[6]);x.inputs[7].default_value=lin('#F4F8FA');l.new(x.outputs[2],p.inputs['Base Color']);l.new(x.outputs[2],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=em;return m
class Base:
    def lights(s):
        s.W=bpy.context.scene.world.node_tree.nodes['Background'];s.sun=light('SUN',(0,0,5),(0,0,0),3,'#FFFFFF',.05);s.key=light('AREA',(0,-3,3),(0,0,1),100,'#FFFFFF',1.4);s.rim=light('AREA',(0,3,3),(0,0,1),100,'#A7DCEA',1.2);s.key.visible_glossy=s.rim.visible_glossy=False
    def mood(s,w,ws,sun,se,sc='#FFFFFF',key=None,ke=0,kc='#FFFFFF',rim=None,re=0,rc='#A7DCEA',tgt=(0,0,1)):
        s.W.inputs[0].default_value=lin(w);s.W.inputs[1].default_value=ws;s.sun.hide_render=se<=0;s.sun.data.energy=se;s.sun.data.color=lin(sc)[:3];s.sun.rotation_euler=(-V(sun)).to_track_quat('-Z','Y').to_euler()
        for L,p,e,c in((s.key,key,ke,kc),(s.rim,rim,re,rc)):
            L.hide_render=p is None
            if p:L.location=p;L.rotation_euler=(V(tgt)-V(p)).to_track_quat('-Z','Y').to_euler();L.data.energy=e;L.data.color=lin(c)[:3]
    def stand(s,P,x=0,y=0,yaw=0,t=0,**k):
        d=dict(head=(.02,0,0),L=((.235,-.06,.80),(0,-.1,-1),(-1,0,0),dict(curl=.4)),R=((-.235,-.06,.80),(0,-.1,-1),(1,0,0),dict(curl=.4)),breath=math.sin(t*2+x));d.update(k);PP(P,(x,y,0),yaw,**d)
def shots(B,TOTAL):return [(n,b,B[i+1][1] if i+1<len(B) else TOTAL) for i,(n,b) in enumerate(B)]
def main(World,S,world='#A8D0D6',strength=.55,bounces=24):
    mode,out=sys.argv[1:3];want=sys.argv[3:] or [x[0] for x in S];os.makedirs(out,exist_ok=True);W=int(os.environ.get('W','324' if mode=='still' else '648'))
    sc=reset(W,W*16//9,int(os.environ.get('SPP','8' if mode=='still' else '6')),world=world,strength=strength);sc.cycles.use_adaptive_sampling=False;sc.cycles.transparent_max_bounces=bounces;cam=camera();cs=World();cam.data.clip_end=600
    for n,b,e in S:
        if n not in want:continue
        F=range(math.ceil(b*FPS),math.ceil(e*FPS));t0=time.time()
        if mode=='still':F=[F[int(len(F)*q)] for q in map(float,os.environ.get('Q','.6').split(','))]
        for f in F:
            p=f'{out}/{n}_{f:05d}.jpg' if mode=='still' else f'{out}/{f:05d}.jpg'
            if mode!='still' and (f%int(os.environ.get('STEP','1')) or os.path.exists(p)):continue
            [cs.frame(n,f/FPS-b,e-b,cam) for _ in (0,1)];sc.render.filepath=p+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p+'.tmp.jpg',p)
        print('SHOT',n,len(F),round(time.time()-t0,1),flush=True)
