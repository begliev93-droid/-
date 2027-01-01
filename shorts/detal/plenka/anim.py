# Анимация: python3 anim.py <папка> <часть> <всего частей> [шаг]  — кадр = заново собранная сцена в момент now
import sys,os,math,random,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import kit; from kit import *; from timing import o,FPS,N
from shots import site
now=0
def at(a,b=None,d=None):
    """0→1 плавно между моментами записи a и b (или за d секунд)"""
    a=o(a); b=o(b) if b is not None else a+d; x=max(0,min(1,(now-a)/(b-a))); return x*x*(3-2*x)
def lin(a,d): return max(0,min(1,(now-o(a))/d))
def sec(a): return now-o(a)
def mx(a,b,k): return tuple(x+(y-x)*k for x,y in zip(a,b)) if hasattr(a,'__len__') else a+(b-a)*k
def bounce(x): # падение с лёгким отскоком: 1→0
    return 0 if x>=1 else (1-(x/.6)**2 if x<.6 else .1*math.sin((x-.6)/.4*math.pi))
def bl(): p=(now+.7)%3.1; return max(0,1-abs(p-.1)/.1)
br=lambda a=.01,s=1.9: a*math.sin(now*s)
def lab(t,c,p): LABELS.append((t,c,p))
CY,YE,WH='#7fd4ff','#ffc233','#ffffff'
drops=mat
# ---- разрез с двумя гаражами ----
def pair(film=1,wl=-1.75,wr=-1.75,box_y=0,gz=0,wetbox=False,sun=None,cam=(0,-12.5,3.1),tgt=(0,0,.28),lens=51,labels=True,carton_on=True,amb=.75):
    w,d=2.0,2.0
    for x,fl in((-1.1,1),(1.1,0)):
        L=wl if fl else wr; slab(x,w,d,0,.62,wet=min(L,-.9) if fl else L); ground(x,w,d,-.62,.6,1.5,wet=L)
        if fl and film>.01:
            box((x-(w+.07)*(1-film)/2,0,-.62),((w+.07)*film,d+.07,.05),mat('film',.2,0,emit=.9),.01)
            if film>.9: sheet((x,-d/2-.05,-.72),w+.06,.02,kit.film(.85),.0,f=lambda X,Y,z:(X,-.02+.02*math.sin(X*9+now*1.5)+(-Y)*2,Y*9*(film-.9)*10),n=30)
        garage(x,w,d,gz)
        if carton_on: carton((x,.1,box_y),wet=(wetbox and not fl))
    box((0,8,0),(30,.2,30),'teal'); setup(cam,tgt,lens,ld=sun or (-4,-6,8),amb=amb)
    if labels: lab('С ПЛЁНКОЙ',CY,(-1.1,-1,2.95)); lab('БЕЗ НЕЁ',YE,(1.1,-1,2.95))
def day(k): a=k*2*math.pi; return (-7*math.cos(a),-6,3+5*abs(math.sin(a)))
def warrow(x,z0,z1):
    if z1-z0>.28: arrow((x,-1.12,z0),(x,-1.12,z1),.055,mat('water',.2,0,emit=.8))
# ---- планы ----
def a1():
    k=at(-.2,4.7); yr=-1.35+2.2*k; R=.24-.07*k; site()
    for s in(-1,1): box((s*1.75,.6,.14),(.12,6.5,.3),'brown')
    sheet((0,-1.0,.05),3.1,3.8,film(.72),.035,f=lambda x,y,z:(x,min(y,yr+1),z)); cyl((0,yr,R+.05),R,3.15,mat('film',.25,0,emit=.1),(0,math.pi/2,0),.03); cyl((0,yr,R+.05),.06,3.3,'card',(0,math.pi/2,0))
    q=now*7; f=lambda p:(.16*math.sin(p)*(k<.99),max(0,.1*math.cos(p))*(k<.99))
    worker((.03*math.sin(q),yr+.9,0),((-.45,-.78,.5+.03*math.sin(q)),(.45,-.78,.5-.03*math.sin(q))),(.15*math.sin(now),-.7),'smile',lean=.85,feet=(f(q),f(q+math.pi)),blink=bl()); setup(mx((1.5,-5.9,3.4),(1.9,-6.2,4.2),k),mx((0,-.3,.8),(0,.5,.95),k),40)
def a1b():
    site(); k=at(4.7,8.6); up=at(5.9,6.5); s=math.sin(sec(4.7)*3.2)*(1-up)
    for q in(-1,1): box((q*1.75,.6,.14),(.12,6.5,.3),'brown')
    sheet((0,-1.0,.05),3.1,3.8,film(.72),.035,f=lambda x,y,z:(x,y,z))
    worker((0,.9,0),((-.35+.25*s,-.72,.42+.5*up),(.35+.25*s,-.72,.42+.5*up)),(.2*s*(1-up),-.8+.85*up),'smile',lean=1.0-.75*up,crouch=.18*(1-up),blink=bl()); setup(mx((.9,-4.2,1.7),(.5,-3.5,1.75),k),mx((0,.5,.9),(0,.6,1.45),up),40)
def a2():
    site(); k=at(8.6,11.9); lift=.1*math.sin(sec(8.6)*2.3); 
    worker((0,0,0),((-.6,-.62,1.42+lift),(.6,-.62,1.42-lift)),(.5*math.sin(sec(8.6)*2.3),-.25),'calm',blink=bl(),head_tilt=.06*math.sin(now*2))
    def f(x,y,z): u=.5-y; w_=u*u*(.5+.3*math.sin(now*3+x*2)); return x,-w_*.9+.05*math.sin(x*7+now*4)*u,y*(1-.25*u)+.45*.0-lift*x*1.6
    sheet((0,-.86,1.02),1.35,1.0,film(.45),.0,f=f); setup(mx((-.6,-5,1.9),(.5,-4.4,1.7),k),(0,0,1.35),48)
def a2b():
    k=max(0,min(1,sec(11.6)/3.4))**.6; R=.25+1.75*k
    box((0,0,-.4),(5,6,.8),mat('sand',.95,.5,30))
    for s in(-1,1): box((s*1.75,0,.2),(.12,6,.55),'brown')
    box((0,2.9,.2),(3.6,.12,.55),'brown'); sheet((0,0,.04),3.35,5.8,film(.8),.035)
    def f(x,y,z): r=math.hypot(x,(y-.5)*.85)*(1+.05*math.sin(math.atan2(y-.5,x)*5)); q=max(0,1-(r/R)**4); return x,y,.02+z*min(1,q*3)+q**.6*.42*min(1,R) if q>0 else -.1
    m=mat('conc2',.45,.5,14); sheet((0,.6,0),3.3,4.6,m,.07,2.6,f,130)
    box((0,2.75,2.5),(.85,2.9,.1),'orange',.03,(-.62,0,0)); [box((s*.42,2.75,2.62),(.08,2.9,.32),'orange',.03,(-.62,0,0)) for s in(-1,1)]
    path=[(0,3.4,3.1),(0,2.7,2.65),(0,2.2,2.25),(0,1.75,1.9),(0,1.45,1.55),(0,1.25,1.2),(0,1.15,.85),(0,1.1,.5),(0,1.1,.25)]
    tube([(x+.025*math.sin(i*2-now*9),y,z) for i,(x,y,z) in enumerate(path)],[(.28-.008*i)+.03*math.sin(i*2.1-now*11) for i in range(8)]+[.38],m)
    for i in range(10):
        u=((i/10+now*.9)%1)*6+1.5; j=int(u); p=V(path[j]).lerp(V(path[j+1]),u-j); a=random.random()*6.28; sph((p.x+.24*math.cos(a),p.y-.24*abs(math.sin(a)),p.z),.045,'grey',seg=12)
    for _ in range(26):
        a=random.random()*6.28; r=random.uniform(.2,1.3); q=random.uniform(.03,.07); c=random.choice(['grey','conc'])
        if r<R*.72: sph((r*math.cos(a),.9+r*math.sin(a)*.9,.45-.08*r),q,c,seg=12)
    box((0,7,2),(16,.2,8),'wall'); setup(mx((1.5,-5.6,4.9),(1.2,-5.0,4.6),k),(0,.7,.55),42)
def a3():
    k=at(14,19.9); pair(film=0,gz=2.6*bounce(lin(13.9,.9)),box_y=1.6*bounce(lin(15.0,.8)) if sec(15.0)>0 else 9,carton_on=sec(15)>0,cam=mx((0,-13.4,3.6),(0,-12.2,2.8),k),labels=False)
def a3b():
    f=at(20.1,d=1.0); k=at(19.9,21.7); pair(film=f,cam=mx((-.6,-7.8,1.5),(-.9,-7,1.1),k),tgt=(-1.1,-.6,-.25),lens=50,labels=False)
def a3c():
    k=at(21.7,24); q=at(22.1,23.7); x=.9+2.6*q; cyl((x,-1.5,-.62+.02),.2,1.1,mat('film',.25,0,emit=.1),(0,math.pi/2,.25),.03); cyl((x,-1.5,-.6),.05,1.3,'card',(0,math.pi/2,.25))
    pair(film=1,cam=mx((.6,-7.8,1.5),(.9,-7.2,1.2),k),tgt=(1.1,-.6,-.25),lens=50,labels=False)
W=mat
def duo(t,wide=1,weak=0,front=0,cam=None,tgt=(0,0,.25),lens=42,labels=True):
    """Свежий бетон крупно: слева вода держится на плёнке, справа уходит в песок"""
    w=mat('water',.1,0,emit=.55); rnd=[(random.uniform(-.12,.12),random.random(),random.uniform(-.06,.08)) for _ in range(24)]
    for x,fl in((-1.08,1),(1.08,0)):
        slab(x,2.0,1.6,1.9,1.9,'conc2',50); box((x,0,-.6),(2,1.6,1.2),wetmat('sand',-front,scale=60,inv=True) if (not fl and front>.01) else mat('sand',.95,.5,60),.02); box((x,0,-1.55),(2,1.6,.7),mat('soil',.85,.25,9),.02)
        for _ in range(10): r=random.uniform(.07,.14); sph((x+random.uniform(-.8,.8),-.79,-1.55+random.uniform(-.2,.2)),(r*1.4,r*.4,r),(.27,.2,.14),seg=16)
        if fl: box((x,-.02,0),(2.07,1.68,.07),mat('film',.2,0,emit=.9),.02)
        elif weak>.02:
            box((x,-.02,.2*weak),(2.012,1.6,.4*weak),mat((.5,.5,.47),.95,.9,30,var=.5),.01)
            for i in range(7):
                u=(t*.55+rnd[i][1])%1; sph((x-.8+i*.27,-.9-.1*u,.15-1.9*u*u),.04*weak,'grey',seg=10)
        for i in range(12):
            a,b,c=rnd[i+(0 if fl else 12)]; px=x-.72+(i%3)*.72+a
            if fl: z0=.3+(i//3)*.46+c; z=max(.13+.02*abs(math.sin(t*3+i)),z0-.22*t*(.6+b*.5)) if i//3<2 else z0+.04*math.sin(t*1.7+i); sph((px,-.84,z),.085+.006*math.sin(t*4+i),w)
            else:
                if t<1: z=.3+(i//3)*.46+c; sph((px,-.84,z),.085,w)
                else:
                    u=((i//3)/4+b*.2+(t-1)*.22)%1; z=1.75-2.85*u; s_=min(1,u*9,(1-u)*6)*.085
                    if s_>.01: drop((px,-.86,z),s_)
    box((0,6,0),(30,.2,30),'teal'); setup(cam or (0,-10,2.6),tgt,lens)
    if labels: lab('С ПЛЁНКОЙ',CY,(-1.08,-.8,2.25)); lab('БЕЗ НЕЁ',YE,(1.08,-.8,2.25))
def a4(): k=at(24,26.3); duo(sec(24)*.3,cam=mx((0,-10.6,2.9),(0,-9.8,2.5),k))
def a4b():
    """Цемент + вода: зёрна обрастают кристаллами и сцепляются"""
    import mathutils; g=at(28.9,32.6); G=[(-.95,0,1.25,.62),(.85,.1,1.05,.7),(-.1,.1,-.15,.74),(-1.15,.2,-1.35,.6),(1.0,0,-1.45,.66),(.2,.5,2.5,.55),(-.2,.5,-2.7,.6)]
    vs=[];fs=[]
    for x,y,z,r in G:
        sph((x,y,z),(r,r,r*.95),mat('conc',.9,.7,7)); 
        for i in range(120):
            d=V((random.gauss(0,1),random.gauss(0,1)-.4,random.gauss(0,1))).normalized(); l=random.uniform(.25,.62); c=V((x,y,z)); e=d.orthogonal().normalized()*.035; f=d.cross(e); b=len(vs); a=c+d*r*.9; vs+=[a+e,a+f,a-e,a-f,c+d*(r*.95+l*g)]; fs+=[(b,b+1,b+4),(b+1,b+2,b+4),(b+2,b+3,b+4),(b+3,b,b+4)]
    if g>.01: me=bpy.data.meshes.new('k'); me.from_pydata(vs,[],fs); ob=bpy.data.objects.new('k',me); bpy.context.collection.objects.link(ob); fin(ob,mat((.85,.66,.36),.5,0),False)
    for i in range(22):
        x,y,z,r=G[i%7]; a=random.random()*6.28; t0=random.uniform(28.2,31.3); u=max(0,min(1,sec(t0)/1.0)); D=mx(random.uniform(1.25,1.6),.3,u*u)
        if u<1: sph((x+D*math.cos(a)*r*1.3,y-.75*(1-u*.4),z+D*math.sin(a)*r*1.3+.03*math.sin(now*2+i)),.095*(1-.5*u),mat('water',.1,0,emit=.55),seg=20)
    box((0,4,0),(20,.2,20),(.03,.14,.2)); k=at(26.3,32.5); setup(mx((.9,-7.6,.9),(-.6,-6.8,.4),k),(0,0,.05),42)
def a4c(): k=at(32.5,36.2); duo(1+sec(32.5),front=.05+1.0*at(32.9,36),cam=mx((.5,-7.4,1.6),(.9,-6.6,1.1),k),tgt=(1.08,-.5,.1),lens=46,labels=False)
def a4d(): k=at(36.2,40.5); duo(4.9+sec(36.2),front=1.05,weak=at(37.9,39.2),cam=mx((1.6,-5.8,1.1),(1.1,-4.9,.7),k),tgt=(1.08,-.6,.15),lens=46,labels=False)
def a4e(): k=at(40.5,42.2); duo(sec(40.5)*1.2+.5 if 1 else 0,front=1.05,weak=1,cam=mx((-1.3,-6.2,1.1),(0,-10,2.6),at(42.2,43.5)),tgt=mx((-1.08,-.6,.3),(0,0,.25),at(42.2,43.5)),labels=sec(43.2)>0)
def a5(): k=lin(44.3,3.0); pair(sun=day(k*1.5),wr=-1.75+.35*k,cam=mx((2.2,-12.3,3.1),(1.2,-12.3,3.1),k))
def pores(t0=49.0):
    g=at(49.1,50.6); lv=-3.6+6.2*at(51.7,55.4); box((0,.5,0),(5,1,9),wetmat('conc',lv-.9,.15,8))
    for _ in range(46):
        r=random.uniform(.12,.42); x,z=random.uniform(-2.2,2.2),random.uniform(-3.8,3.8); c=random.choice(['grey','conc2',(.5,.44,.36),(.3,.27,.25)]); sph((x,.04,z),(r*1.3,.12,r),c,(0,random.random()*3,0))
    for i,(x0,sp) in enumerate(((-1.25,-.3),(-.45,.5),(.35,-.7),(1.15,.15))):
        X=lambda z:x0+.28*math.sin(z*1.3+x0*5); ps=[(X(z),-.1,z) for z in range(-4,5)]
        if g>.03: tube(ps,.13*g,mat('dark',.9,0))
        top=lv+sp
        if top>-3.5 and g>.5:
            q=[(a,-.17,c) for a,_,c in ps if c<top-.2]+[(X(top),-.17,top)]; tube(q,.1,mat('water',.1,0,emit=.7)); arrow((X(top),-.3,top+.25),(X(top),-.3,top+.85+.08*math.sin(now*6)),.05,mat('yellow',.4,0,emit=.5))
def a5b(): pores(); k=at(46.9,54.9); setup(mx((1.8,-9.0,.6),(.7,-7.0,.3),k),(0,0,.1),42)
def a6():
    box((0,0,-.15),(20,20,.3),'brown'); box((0,7,3),(20,.2,14),'wall'); cyl((0,0,.05),1.75,.1,mat('white',.25,0),bev=.05); tor((0,0,.12),1.7,.07,mat('white',.25,0)); cyl((0,0,.13),1.55,.05,mat('tea',.06,0),bev=.01)
    l=.15+1.05*at(55.1,58.4); box((0,0,.72),(1.15,1.15,1.15),wetmat('white',l,.07,34,(.36,.11,.02)),.08,(0,0,.5))
    arrow((-1.15,-.5,.3),(-1.15,-.5,max(.6,l+.25)),.07,mat('yellow',.4,0,emit=.4)); k=at(54.9,58.5); setup(mx((1.4,-6.3,3.3),(.1,-5.5,3.0),k),(0,0,.75),42)
def a7(): k=lin(58.4,1.9); pair(sun=day(k*2),wr=-1.4+1.45*k,wl=-1.4+.5*k,cam=(0,-12.3,3.1))
def room():
    box((0,0,-.1),(14,14,.2),mat('conc',.8,.25,22)); box((0,3,2.5),(14,.2,6),'wall'); box((1.9,2.5,1.5),(1.3,.6,.08),'brown'); box((1.9,2.5,2.3),(1.3,.6,.08),'brown'); [cyl((1.6+i*.35,2.45,1.7),.13,.3,c) for i,c in enumerate(['red','yellow','cream'])]
def puddle(): 
    bpy.ops.mesh.primitive_circle_add(vertices=90,radius=1,fill_type='NGON',location=(0,-.75,.006)); ob=bpy.context.object
    for v in ob.data.vertices: a=math.atan2(v.co.y,v.co.x); r=1+.1*math.sin(a*3+1)+.07*math.sin(a*5); v.co.x*=1.02*r; v.co.y*=.62*r
    fin(ob,mat((.035,.07,.11),.08,0),False)
def a7b():
    room(); puddle(); k=at(60.3,61.7); z=.27+1.0*k; m='wow' if sec(62.0)>0 else 'calm'; t=.03*math.sin(now*5)*at(62.0,62.4)
    worker((0,0,0),((-.47,-.62-.1*(1-k),z+.02+.12*(1-k)),(.47,-.62-.1*(1-k),z+.02+.12*(1-k))),(0,-.9+.35*at(62.9,63.3)),m,lean=1.1*(1-k),crouch=.24*(1-k),blink=bl(),head_tilt=t)
    y=-.72-.1*(1-k); box((0,y,z),(.86,.55,.5),wetmat('card',z-.07,.05,wet=(.05,.02,.01)),.02); box((0,y,z),(.13,.56,.51),'cream',.01)
    for i,x in enumerate((-.3,-.05,.22,.33,-.2)):
        u=(sec(61.3)*1.1+i*.23)
        if u>0: u%=1; h=z-.33; drop((x,-.93,z-.3-(h)*u*u),.045)
    setup(mx((1.2,-6.4,2.5),(.7,-5.2,2.0),at(59.8,63.8)),mx((0,0,.95),(0,0,1.3),k),46)
def a7c():
    room(); lk=at(64.6,65.1); y=.9
    for z in(3.45,): box((0,0,z),(14,6,.1),'brown'); [box((i*1.1-3.3,0,z-.14),(.16,6,.2),(.28,.11,.05)) for i in range(7)]
    for z,c in((2.75,'white'),(2.5,'red')):
        cyl((0,y,z),.085,9,mat(c,.35,.03),(0,math.pi/2,0)); [cyl((x,y,z),.12,.16,mat('grey',.3,0),(0,math.pi/2,0)) for x in(-1.0,.9)]
    worker((-.15,0,0),((-.5,-.35,.95+br()),(mx(.5,.6,lk),-.45,mx(.95,1.75,lk))),(mx(-.35,.5,lk),.9),'calm',blink=bl()); setup(mx((.2,-4.9,1.0),(.4,-4.5,1.15),at(63.9,66.2)),(0,0,1.85),36,amb=1.1); area((-1.6,-4.2,2.2),(0,0,1.8),170,1.6,(1,.88,.72)); area((2,-3,.6),(0,1,2.8),90,1.5,(1,.9,.8))
def a7d():
    k=at(66.2,67.6); pair(wr=-1.2+1.25*k,wl=-.95,wetbox=True,cam=mx((.5,-7.8,1.3),(.9,-7.2,1.0),k),tgt=(1.1,-.6,-.35),lens=46,labels=False) if 0 else None
    for x in(.5,1.1,1.7): warrow(x,-1.85,-1.85+1.75*k)
    pair(wr=-1.2+1.25*k,wl=-.95,wetbox=True,cam=mx((.5,-7.8,1.3),(.9,-7.2,1.0),k),tgt=(1.1,-.6,-.35),lens=46,labels=False)
def a8():
    u=at(69.7,71.1); z=-1.85+1.1*u+(.05*math.sin(sec(71.1)*7) if sec(71.1)>0 else 0)
    for x in(-1.7,-1.1,-.5): warrow(x,-1.85,min(z,-.74))
    for x in(.5,1.1,1.7): warrow(x,-1.85,-.1+.04*math.sin(now*5+x))
    for x in(.45,.8,1.35,1.7): sph((x,-.75,.02),(.13,.1,.03),mat('water',.05,0,emit=.3))
    c=at(69.3,70.6); pair(wr=.05,wl=-1.2+.3*u,wetbox=True,cam=mx((0,-12.5,3.1),(-.7,-7.2,1.0),c),tgt=mx((0,0,.28),(-1.1,-.6,-.35),c),lens=mx(51,48,c),labels=c<.05)
def gap_slab(p):
    slab(0,3.4,1.6,1.9,1.9,'conc',60,wet=-9); ob=[x for x in bpy.data.objects if x.type=='MESH' and abs(x.dimensions.x-3.4)<.01][0]; t=ob.data.materials[0].node_tree
    S=[n for n in t.nodes if n.type=='SEPXYZ'][0]; R=[n for n in t.nodes if n.type=='MAP_RANGE'][0]; A=[l for l in t.links if l.from_node==S][0]; to=A.to_socket; t.links.remove(A)
    m=t.nodes.new('ShaderNodeVectorMath'); m.operation='MULTIPLY'; m.inputs[1].default_value=(1.7,0,.95); g=[n for n in t.nodes if n.type=='NEW_GEOMETRY'][0]; t.links.new(g.outputs['Position'],m.inputs[0])
    L=t.nodes.new('ShaderNodeVectorMath'); L.operation='LENGTH'; t.links.new(m.outputs[0],L.inputs[0]); t.links.new(L.outputs['Value'],to); z=-.4+1.75*p; R.inputs[1].default_value=z-.15; R.inputs[2].default_value=z+.15
def a9():
    w=mat('water',.1,0,emit=.55); p=at(73.2,74.9); gap_slab(p); box((0,0,-.6),(3.4,1.6,1.2),wetmat('sand',-.25,scale=60),.02); box((0,0,-1.6),(3.4,1.6,.8),mat('soil',.85,.25,9),.02)
    for s in(-1,1): box((s*.98,-.02,0),(1.56,1.68,.08),mat('film',.2,0,emit=.9),.02)
    for i in range(16):
        x=random.uniform(-1.5,1.5); b=random.random(); c=random.random(); g=i%2==0
        if g: u=(b+now*.45)%1; x=mx(x*.45,.06*(c-.5),min(1,u*2)); drop((x,-.88,-1.5+2.5*u),.075*min(1,u*8,(1-u)*6),True)
        else: z=min(-.14,-1.3+((b+now*.3)%1)*1.9); drop((x if abs(x)>.35 else x+.6,-.88,z-.03),.07,True)
    box((0,6,0),(30,.2,30),'teal'); setup(mx((1.2,-7.4,1.5),(.3,-6.3,1.0),at(72.5,75)),(0,-.5,.1),44)
def films(x2,tape=None):
    box((0,0,-.2),(14,14,.4),mat('sand',.95,.5,30)); sheet((-1.5,0,.03),3.6,7,film(.7),.03); sheet((1.5,0,.07),3.6,7,film(.7),.03,f=lambda x,y,z:(x+x2,y,z+.06*math.exp(-((x+1.8)/.25)**2)*(x2>.02)))
def a9b():
    x2=.95*(1-at(76.8,78.1)); films(x2)
    if sec(78.0)>0: 
        k=at(78.0,d=.3); arrow((-.95,-1.4,.3),(-.95+.58*k,-1.4,.3),.05,mat('yellow',.4,0,emit=.4)) if k>.5 else 0; arrow((.95,-1.4,.3),(.95-.58*k,-1.4,.3),.05,mat('yellow',.4,0,emit=.4)) if k>.5 else 0
    setup(mx((.6,-5.6,5.2),(.2,-5.0,5.0),at(75,78.6)),(0,-.1,0),42)
def a9c():
    films(0); k=at(78.5,80.9); y=-1.0+2.2*k; L=y+1.9+.02; box((0-.31,-3.6+(y+3.6)/2 if 0 else (-1.9+y)/2,.15),(.34,L,.02),mat('yellow',.35,.05),.005); tor((-.31,y,.5),.33,.09,mat('yellow',.35,.05),(0,math.pi/2,0)).scale=(1,1,1.7)
    q=now*7; f=lambda p:(.14*math.sin(p)*(k<.99),max(0,.08*math.cos(p))*(k<.99)); worker((.1,y+1.1,0),((-.42,-.95,.85),(.35,-.9,.42)),(-.2,-.8),'calm',lean=.85,feet=(f(q),f(q+3.14)),blink=bl()); setup((1.3,-5.9,4.4),(0,.3,.75),40)
def floor():
    box((0,0,-.2),(14,14,.4),mat('conc',.85,.25,22)); box((0,4.5,2.5),(14,.2,7),'wall'); box((0,4.35,.2),(14,.1,.45),'cream')
def a10():
    floor(); d=at(82.3,83.3); worker((0,1,0),((-.55,-.66,1.4-.1*d),(.55,-.66,1.4-.1*d)),(0,-.1-.7*d),'smile',lean=.15*d,blink=bl())
    sheet((0,.14,.95-.1*d),1.25,1.0,film(.5),0,f=lambda x,y,z:(x,.04*math.sin(x*7+now*3)*(.5-y)-.05,y)); k=at(80.5,83.3); setup(mx((-.9,-4.3,2.2),(-.3,-3.9,2.1),k),(0,1,1.2),44)
def test(tape,dr,wet):
    floor(); box((0,0,.004),(2.3,2.3,.01),mat(mx((.33,.34,.34),(.1,.13,.16),wet),.6,.3,8),0); sheet((0,0,.03),2.4,2.4,film(.38),.03)
    for i,(c,s,ax) in enumerate((((-1.2,0),(.24,2.65),1),((0,1.2),(2.65,.24),0),((1.2,0),(.24,2.65),1),((0,-1.2),(2.65,.24),0))):
        k=max(0,min(1,tape*4-i))
        if k>.02:
            L=2.65*k; sg=1 if i<2 else -1; off=-sg*(2.65-L)/2; l=(c[0]+(0 if ax else off),c[1]+(off if ax else 0),.05+.003*i); box(l,(s[0],L,.02) if ax else (L,s[1],.02),mat('yellow',.35,.05),.005)
    for _ in range(75):
        r=random.uniform(.025,.075); x,y,b=random.uniform(-1,1),random.uniform(-1,1),random.random(); g=max(0,min(1,dr*2-b))
        if g>.05: sph((x,y,.065),(r*g,r*g,r*.6*g),mat((.45,.75,1),.03,0,emit=.25),seg=16)
def a10b():
    test(lin(83.5,1.9),at(86.3,87.6)*.4,at(85.6,87.2)*.5); t=at(85.2,85.7); s=math.sin(now*6)*(1-t)
    worker((0,2.5,0),((-.4+.1*s,-.7,mx(.75,1.0,t)),(.4+.1*s,-.7,mx(.75,1.0,t))),(.3*s,-.9),'calm',lean=mx(.75,.15,t),blink=bl()); setup(mx((1.5,-5.4,4.3),(1.2,-5.1,4.0),at(83.3,87)),(0,.9,.72),39,ld=day(lin(85.3,1.7)*1) if sec(85.3)>0 else (-7,-6,3))
    if sec(85.3)>0: lab('24 ЧАСА',WH,(0,2.5,2.75))
def a10c(): k=at(86.9,89.8); test(1,.2+.8*at(86.8,88.4),.5+.5*at(87.9,88.9)); setup(mx((.7,-3.2,2.9),(.2,-2.5,2.3),k),(0,-.05,0),42)
def a10d():
    test(1,1,1); u=at(89.8,90.2); worker((0,1.75,0),((-.5,-.35,.95),(mx(.45,.25,u),-.75,mx(.95,.95,u))),(mx(0,0,u),-.85+.9*at(90.6,91.0)),'wow',lean=.3,blink=bl())
    setup(mx((.8,-5.2,2.9),(.5,-4.6,2.6),at(89.8,92)),(0,.9,.85),40)
def a10e():
    k=at(90.3,91.5); w,d=2.9,2.2; z=-1.75+1.8*k; slab(0,w,d,0,.62,pebbles=50,wet=z); ground(0,w,d,-.62,.6,1.3,wet=z); m=kit.film(.45); sheet((0,0,.04),1.5,1.3,m,.02)
    for c,q in(((-.75,0),(.14,1.44)),((.75,0),(.14,1.44)),((0,.65),(1.6,.14)),((0,-.65),(1.6,.14))): box((*c,.06+(.004 if c[0] else 0)),(*q,.02),mat('yellow',.35,.05),.005)
    for _ in range(40):
        r=random.uniform(.03,.06); x,y=random.uniform(-.62,.62),random.uniform(-.52,.52); sph((x,y,.07),(r,r,r*.7),mat((.45,.75,1),.03,0,emit=.25),seg=14)
    for x in(-.9,-.3,.3,.9):
        t=-1.85+1.75*k+.04*math.sin(now*5+x)
        if t>-1.5: arrow((x,-1.22,-1.85),(x,-1.22,t),.06,mat('water',.2,0,emit=.8))
    box((0,6,0),(30,.2,30),'wall'); setup(mx((1.5,-7.4,3.0),(.6,-6.8,2.6),at(90.3,92)),(0,0,-.55),42)
def a11():
    site(); k=at(92,94.9); worker((0,0,0),((-.6,-.62,1.4+br()),(.6,-.62,1.4+br())),(0,mx(0,-.5,at(93.3,93.8))-0),'smile',blink=bl(),head_tilt=.05*math.sin(now*1.5))
    sheet((0,-.86,1.1+br()),1.35,.9,film(.45),.0,f=lambda x,y,z:(x,(.05*math.sin(x*7+now*2)+.03*math.sin(y*6+x*3-now*2.5))*(.9-y),y-.02*math.cos(x*9))); setup(mx((.9,-5.4,1.9),(.2,-4.1,1.7),k),(0,0,1.35),48)
def a11b():
    w,d=2.9,2.2; slab(0,w,d,0,.62,pebbles=50); ground(0,w,d,-.62,.5,.9,wet=-.95); g=.9+.9*max(0,math.sin(sec(95.3)*3.2)) if sec(95.3)>0 else .9
    box((0,0,-.62),(w+.07,d+.07,.06),mat('film',.2,0,emit=round(g,2)),.01); box((0,6,0),(30,.2,30),'wall'); e=at(97.2,97.7); dn=at(95.5,96.0)*(1-at(96.7,97.1))
    worker((0,0,0),((-.5,-.3,.98+br()),(mx(.5,.52,e),mx(-.3,-.5,e),mx(.98,1.55,e))),(0,-.9*dn),'smile',blink=bl(),head_tilt=.07*e,lean=.18*dn); k=at(94.9,98.3); setup(mx((-1.6,-8.2,2.6),(.6,-7.6,2.2),k),(0,0,.5),44)
SH=[(0,a1),(4.7,a1b),(8.6,a2),(11.88,a2b),(14.0,a3),(19.9,a3b),(21.72,a3c),(23.9,a4),(26.3,a4b),(32.5,a4c),(36.2,a4d),(40.5,a4e),(44.3,a5),(46.86,a5b),(54.8,a6),(58.4,a7),(59.8,a7b),(63.86,a7c),(66.22,a7d),(68.0,a8),(72.4,a9),(74.98,a9b),(78.6,a9c),(80.45,a10),(83.32,a10b),(86.98,a10c),(89.78,a10d),(90.42,a10e),(91.95,a11),(94.85,a11b)]
STARTS=[0]+[(lambda T: o(T)-.06)(T) for T,_ in SH[1:]]
def build(f):
    global now; now=f/FPS; reset(); i=max(j for j,s in enumerate(STARTS) if s<=now+1e-6); SH[i][1](); return i
def frame(f,out,w,h,spp):
    p=f'{out}/f{f:05}.png'
    if os.path.exists(p): return
    build(f); L=[(t,c,*project(q)) for t,c,q in LABELS]; json.dump(L,open(p[:-4]+'.json','w')); kit.render(out+f'/tmp_{f:05}.png',w,h,spp); os.rename(out+f'/tmp_{f:05}.png',p)
if __name__=='__main__':
    out,part,tot=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); os.makedirs(out,exist_ok=True); mode=sys.argv[4] if len(sys.argv)>4 else 'full'
    if mode=='full': fr=range(part,N,tot); a=(720,1280,4)
    elif mode[0]=='@': fr=[int(x) for x in mode[1:].split(',')][part::tot]; a=(270,480,6) if len(sys.argv)<6 else (720,1280,12)
    else: # проверка: по k кадров из каждого плана, мелко
        E=STARTS[1:]+[N/FPS]; n=int(mode); fr=[int((s+(e-s)*(j+.5)/n)*FPS) for s,e in zip(STARTS,E) for j in range(n)][part::tot]; a=(270,480,6)
    for f in fr: 
        try: frame(f,out,*a)
        except Exception as x: print('ERR',f,repr(x)); import traceback; traceback.print_exc()
