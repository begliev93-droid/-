# Добавки к base.py для роликов 6+: группы, тела вращения, контуры, тактильная плитка, другие люди
from base import *; import base
def grp(fn,loc=(0,0,0),rot=(0,0,0),s=1):
    """всё, что построит fn(), двигается и вращается как одно целое"""
    b=set(bpy.data.objects); fn(); e=bpy.data.objects.new('g',None); bpy.context.collection.objects.link(e)
    for o in set(bpy.data.objects)-b-{e}:
        if o.parent is None: o.parent=e
    e.location=loc; e.rotation_euler=rot; e.scale=(s,)*3; return e
def lathe(P,m,a0=0,a1=360,n=48,smooth=True):
    """тело вращения вокруг Z; P=[(r,z)…]; часть круга a0…a1 (градусы) — для разреза"""
    full=a1-a0>=360; k=n if full else n+1; vs=[(r*math.cos(t),r*math.sin(t),z) for r,z in P for t in [math.radians(a0+(a1-a0)*i/n) for i in range(k)]]
    fs=[(j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i) for j in range(len(P)-1) for i in range(n)]; o=mesh(vs,fs,m,smooth)
    if smooth: o.data.set_sharp_from_angle(angle=.6)
    return o
NC=96
def con(kind,r,rot=0):
    """контур: o круг, s квадрат (r — половина стороны), t треугольник постоянной ширины 2r; число 0…1 — переход круг→квадрат"""
    P=[]
    for i in range(NC):
        u=2*math.pi*i/NC; t=u-rot; c,s=math.cos(t),math.sin(t)
        if kind=='t':
            w=2*r; h=w/math.sqrt(3); best=9
            for a in(90,210,330): # пересечение трёх кругов радиуса w вокруг вершин
                x,y=h*math.cos(math.radians(a)),h*math.sin(math.radians(a)); b=c*x+s*y; best=min(best,b+math.sqrt(max(0,b*b-(h*h-w*w))))
            k=best
        else: q=dict(o=0,s=1).get(kind,kind); k=r*mx(1,1/max(abs(c),abs(s)),q)
        P.append((k*math.cos(u),k*math.sin(u)))
    return P
def strip(A,za,B,zb,m,half=False):
    n=len(A); r=range(n//2) if half else range(n); return mesh([(x,y,za) for x,y in A]+[(x,y,zb) for x,y in B],[(i,(i+1)%n,(i+1)%n+n,i+n) for i in r],m)
def slabc(P,z0,z1,m,bev=.012):
    n=len(P); o=mesh([(x,y,z0) for x,y in P]+[(x,y,z1) for x,y in P],[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],m)
    if bev: d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=2; d.limit_method='ANGLE'
    return o
def rim(kind,a,b,z,h,m,rot=0,half=False):
    """плоский выступающий ободок между контурами a и b"""
    A,B=con(kind,a,rot),con(kind,b,rot); strip(A,z,A,z+h,m,half); strip(A,z+h,B,z+h,m,half); strip(B,z+h,B,z,m,half)
def domes(x0,x1,y0,y1,z,step,r,h,m):
    """ряды бугорков одной сеткой"""
    vs=[];fs=[]; nx,ny=max(1,round((x1-x0)/step)),max(1,round((y1-y0)/step)); S=12; L=((1,0),(.92,.5),(.72,.85),(.4,1))
    for i in range(nx):
        for j in range(ny):
            cx,cy=x0+(i+.5)*(x1-x0)/nx,y0+(j+.5)*(y1-y0)/ny; b=len(vs); vs+=[(cx+r*k*math.cos(2*math.pi*a/S),cy+r*k*math.sin(2*math.pi*a/S),z+h*q) for k,q in L for a in range(S)]
            fs+=[(b+l*S+a,b+l*S+(a+1)%S,b+(l+1)*S+(a+1)%S,b+(l+1)*S+a) for l in range(len(L)-1) for a in range(S)]+[tuple(b+(len(L)-1)*S+a for a in range(S))]
    return mesh(vs,fs,m,True)
def bars(x0,x1,y0,y1,z,step,w,h,m,along='y'):
    """длинные полосы вдоль оси"""
    vs=[];fs=[]; a0,a1=(x0,x1) if along=='y' else (y0,y1); n=max(1,round((a1-a0)/step)); u0,u1=(y0,y1) if along=='y' else (x0,x1); g=step*.18
    for i in range(n):
        c=a0+(i+.5)*(a1-a0)/n; b=len(vs); Q=[(c-w/2,0),(c-w*.36,h*.8),(c-w*.2,h),(c+w*.2,h),(c+w*.36,h*.8),(c+w/2,0)]
        for u in(u0+g,u1-g): vs+=[((q,u,z+k) if along=='y' else (u,q,z+k)) for q,k in Q]
        fs+=[(b+j,b+j+1,b+j+7,b+j+6) for j in range(5)]+[tuple(b+j for j in range(6)),tuple(b+6+j for j in range(6))]
    return mesh(vs,fs,m)
def person(hair=(.10,.07,.05),glasses=False,mustache=False,skinless=False,**a):
    """другой человек: без каски, с волосами; glasses — тёмные очки"""
    b=set(bpy.data.objects); worker(**a); new=set(bpy.data.objects)-b; E=next(o for o in new if o.type=='EMPTY')
    for o in list(new):
        if o.parent!=E or not o.data or not o.data.materials: continue
        n=o.data.materials[0].name
        if n.startswith('orange') or (n.startswith('brown') and not mustache and o.location.z<0): bpy.data.objects.remove(o)
    b=set(bpy.data.objects); h=mat(hair,.8,.4,18); sph((0,.05,.17),(.385,.365,.30),h); sph((0,.14,.0),(.37,.27,.3),h); [sph((s*.16,-.2,.34),(.2,.13,.1),h) for s in(-1,1)]
    if glasses:
        k=mat('dark',.12,0); [sph((s*.145,-.355,.055),(.125,.035,.095),k) for s in(-1,1)]; tube([(-.37,-.05,.08),(-.27,-.3,.08),(0,-.385,.08),(.27,-.3,.08),(.37,-.05,.08)],.016,k)
    for o in set(bpy.data.objects)-b: o.parent=E
    return E
def ball_(c,r,m,**k): return sph(c,r,m,**k)
def ringmark(l,R,m='yellow',rot=(math.pi/2,0,0),t=.03): tor(l,R+.03*math.sin(nw()*6),t,mat(m,.4,0,emit=.9),rot)
