# Общий движок роликов 3+: время, геометрия разрезов, запуск рендера. Запускать из папки ролика.
import sys,os,math,random,json; H_=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[os.getcwd()]; sys.path.append(H_+'/plenka')
import kit; from kit import *; from timing import o,FPS,N
C.update(tile=(.10,.36,.40),sky=(.16,.42,.78),cloud=(.85,.88,.92),air=(1,.45,.04),cold=(.35,.65,.95),glass=(.35,.68,.85),metal=(.5,.53,.56),seat=(.05,.13,.3),grass=(.16,.34,.06),ice=(.6,.82,.95),brick=(.5,.16,.07),plast=(.75,.62,.42),wood=(.45,.22,.08),hot=(.95,.25,.05))
now=0
def nw(): return now
def at(a,b=None,d=None): a=o(a); b=o(b) if b is not None else a+d; x=max(0,min(1,(now-a)/(b-a))); return x*x*(3-2*x)
def lin(a,d): return max(0,min(1,(now-o(a))/d))
def sec(a): return now-o(a)
def mx(a,b,k): return tuple(x+(y-x)*k for x,y in zip(a,b)) if hasattr(a,'__len__') else a+(b-a)*k
def bounce(x): return 0 if x>=1 else (1-(x/.6)**2 if x<.6 else .1*math.sin((x-.6)/.4*math.pi))
def bl(): p=(now+.7)%3.1; return max(0,1-abs(p-.1)/.1)
def lab(t,c,p): LABELS.append((t,c,p))
CY,YE,WH,GR,RE='#7fd4ff','#ffc233','#ffffff','#a6e04a','#ff7a5c'
W_=lambda: mat('water',.1,0,emit=.55)
def mesh(vs,fs,m,smooth=False):
    me=bpy.data.meshes.new('m'); me.from_pydata(vs,[],fs); me.update(); ob=bpy.data.objects.new('m',me); bpy.context.collection.objects.link(ob); return fin(ob,m,smooth)
def ext(P,y0,y1,m,bev=.012):
    """многоугольник в плоскости XZ, вытянутый по Y от y0 до y1"""
    n=len(P); ob=mesh([(x,y0,z) for x,z in P]+[(x,y1,z) for x,z in P],[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)],m)
    import bmesh; b=bmesh.new(); b.from_mesh(ob.data); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(ob.data); b.free()
    if bev: d=ob.modifiers.new('b','BEVEL'); d.width=bev; d.segments=2; d.limit_method='ANGLE'
    return ob
def rr(cx,cz,w,h,r,n=12):
    """контур прямоугольника со скруглением"""
    P=[]
    for sx,sz,a0 in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(n+1): a=math.radians(a0+90*i/n); P.append((cx+sx*(w/2-r)+r*math.cos(a),cz+sz*(h/2-r)+r*math.sin(a)))
    return P
def holed(P,cx,cz,x0,x1,z0,z1,y,m,th=.15):
    """стена-прямоугольник с отверстием по контуру P"""
    Q=[]
    for x,z in P:
        dx,dz=x-cx,z-cz; k=min((((x1 if dx>0 else x0)-cx)/dx) if abs(dx)>1e-6 else 1e9,(((z1 if dz>0 else z0)-cz)/dz) if abs(dz)>1e-6 else 1e9); Q.append((cx+dx*k,cz+dz*k))
    for X in(x0,x1):
        for Z in(z0,z1): i=min(range(len(Q)),key=lambda i:math.dist(Q[i],(X,Z))); Q[i]=(X,Z)
    n=len(P); f=lambda i:(i+1)%n; vs=[(x,y,z) for x,z in P]+[(x,y,z) for x,z in Q]+[(x,y+th,z) for x,z in P]
    return mesh(vs,[(i,f(i),f(i)+n,i+n) for i in range(n)]+[(i,i+2*n,f(i)+2*n,f(i)) for i in range(n)],m)
def balls(seed,n,x0,x1,z0,z1,y,r,m,sp=.5,amp=.09,k=1):
    """частицы: дрожат около своих мест внутри прямоугольника"""
    R=random.Random(seed); c=max(1,round(math.sqrt(n*(x1-x0)/max(.01,z1-z0)))); w=math.ceil(n/c)
    for i in range(n):
        x=x0+(i%c+.5+R.uniform(-.25,.25))*(x1-x0)/c; z=z0+(i//c+.5+R.uniform(-.25,.25))*(z1-z0)/w; a,b=R.uniform(3,7)*sp*2,R.uniform(3,7)*sp*2; p,q=R.random()*6,R.random()*6
        x=max(x0+r,min(x1-r,x+amp*math.sin(now*a+p))); z=max(z0+r,min(z1-r,z+amp*math.cos(now*b+q)))
        sph((x,y+R.uniform(-.04,.04),z),r*k,m,seg=14)
def rain(seed,n,x0,x1,z0,z1,y,k=1,v=5,s=.02):
    R=random.Random(seed)
    for i in range(n):
        u=(R.random()+now*v/(z1-z0)*R.uniform(.8,1.1))%1; x=R.uniform(x0,x1); yy=y+R.uniform(-.3,.3); z=z1-(z1-z0)*u
        if i<n*k: cyl((x,yy,z),s*.6,s*9,W_(),bev=0)
def snow(seed,n,x0,x1,z0,z1,y,k=1):
    R=random.Random(seed)
    for i in range(n):
        u=(R.random()+now*R.uniform(.12,.2))%1; x=R.uniform(x0,x1)+.12*math.sin(now*1.4+i); yy=y+R.uniform(-.5,.5)
        if i<n*k: sph((x,yy,z1-(z1-z0)*u),R.uniform(.022,.04),mat('white',.6,0,emit=.3),seg=8)
def back(c='teal',y=6): box((0,y,0),(40,.2,40),c)
def floor(c='conc'): box((0,0,-.1),(16,14,.2),mat(c,.8,.25,22))
SH=[];STARTS=[]
def build(f):
    global now; now=f/FPS; reset(); i=max(j for j,s in enumerate(STARTS) if s<=now+1e-6); SH[i][1](); return i
def frame(f,out,w,h,spp):
    p=f'{out}/f{f:05}.png'
    if os.path.exists(p): return
    build(f); L=[(t,c,*project(q)) for t,c,q in LABELS]; json.dump(L,open(p[:-4]+'.json','w')); kit.render(out+f'/tmp_{f:05}.png',w,h,spp); os.rename(out+f'/tmp_{f:05}.png',p)
def main(shots):
    """python3 anim.py <папка> <часть> <всего> full | <k кадров на план> | @f1,f2 [hd] | check (только сборка сцен, без рендера)"""
    SH[:]=shots; STARTS[:]=[0]+[o(T)-.06 for T,_ in SH[1:]]
    out,part,tot=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); os.makedirs(out,exist_ok=True); mode=sys.argv[4] if len(sys.argv)>4 else 'full'; import traceback
    if mode=='check':
        for f in range(part*3,N,tot*3):
            try: build(f); [project(q) for _,_,q in LABELS]
            except Exception as x: print('ERR',f,repr(x)); traceback.print_exc()
        return
    if mode=='full': fr=range(part,N,tot); a=(720,1280,2)
    elif mode[0]=='@': fr=[int(x) for x in mode[1:].split(',')][part::tot]; a=(270,480,6) if len(sys.argv)<6 else (720,1280,4)
    else: E=STARTS[1:]+[N/FPS]; n=int(mode); fr=[int((s+(e-s)*(j+.5)/n)*FPS) for s,e in zip(STARTS,E) for j in range(n)][part::tot]; a=(270,480,6)
    for f in fr:
        try: frame(f,out,*a)
        except Exception as x: print('ERR',f,repr(x)); traceback.print_exc()
