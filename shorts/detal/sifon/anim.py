# Анимация ролика 2 (сифон): python3 anim.py <папка> <часть> <всего> full | <k кадров на план> | @f1,f2 [hd]
import sys,os,math,random,json; H_=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H_]; sys.path.append(H_+'/../plenka')
import kit; from kit import *; from timing import o,FPS,N
C.update(pipe=(.62,.62,.58),gas=(.22,.62,.04),tile=(.10,.36,.40),sew=(.09,.05,.02),muck=(.16,.10,.03),old=(.10,.20,.34))
now=0
def at(a,b=None,d=None): a=o(a); b=o(b) if b is not None else a+d; x=max(0,min(1,(now-a)/(b-a))); return x*x*(3-2*x)
def lin(a,d): return max(0,min(1,(now-o(a))/d))
def sec(a): return now-o(a)
def mx(a,b,k): return tuple(x+(y-x)*k for x,y in zip(a,b)) if hasattr(a,'__len__') else a+(b-a)*k
def bounce(x): return 0 if x>=1 else (1-(x/.6)**2 if x<.6 else .1*math.sin((x-.6)/.4*math.pi))
def bl(): p=(now+.7)%3.1; return max(0,1-abs(p-.1)/.1)
def lab(t,c,p): LABELS.append((t,c,p))
CY,YE,WH,GR='#7fd4ff','#ffc233','#ffffff','#a6e04a'
W_=lambda: mat('water',.1,0,emit=.55)
G_=lambda a=.6: mat('gas',.9,0,alpha=a,emit=.45)
# ---- труба: линия в плоскости XZ ----
def build_path(bend,end=-1.0):
    P=[]; X=-.35
    def ln(a,b): n=max(2,int(math.dist(a,b)/.06)); P.extend([mx(a,b,i/n) for i in range(n)])
    def arc(cx,cz,r,a0,a1): n=14; P.extend([(cx+r*math.cos(mx(a0,a1,i/n)),cz+r*math.sin(mx(a0,a1,i/n))) for i in range(n)])
    if bend: ln((X,1.3),(X,.78)); arc(-.08,.78,.27,math.pi,2*math.pi); ln((.19,.78),(.19,.98)); arc(.39,.98,.2,math.pi,0); ln((.59,.98),(.59,end))
    else: ln((X,1.3),(X,end))
    P.append((P[-1][0],end)); return P
B,S=build_path(True),build_path(False); BOT=min(range(45),key=lambda i:B[i][1]); FULL=1.07
def trap(level):
    """номера точек, залитых водой в изгибе"""
    i=BOT; j=BOT
    while i>0 and B[i-1][1]<level: i-=1
    while j<len(B)-1 and B[j+1][1]<level and B[j+1][0]<.4: j+=1
    return (i,j) if B[BOT][1]<level else None
Y=-1.0
def run(P,x,i,j,r,m,dy):
    if j-i<1: return
    tube([(x+P[k][0],Y+dy,P[k][1]) for k in range(i,j+1)],r,m)
def pipe(x,P,cut=1,level=None,flow=None,wm=None):
    """белая труба с прорезью; level — вода в изгибе; flow=(i,j) — бегущая вода"""
    run(P,x,0,len(P)-1,.135,mat('pipe',.3,.03),0)
    for z in(1.24,): tor((x+P[0][0],Y,z),.13,.035,'grey')
    if cut>.05: run(P,x,0,len(P)-1,.1*cut,mat('dark',.9,0),-.05)
    wm=wm or W_()
    if level and cut>.3:
        t=trap(level)
        if t: run(P,x,t[0],t[1],.082*cut,wm,-.09)
    if flow: run(P,x,max(0,int(flow[0])),min(len(P)-1,int(flow[1])),.08,W_(),-.088)
def gas_in(x,P,stop,n=10,v=.28,frm=None,amt=1,grow=None):
    """пузыри газа ползут из канализации вверх до точки stop"""
    e=len(P)-1 if frm is None else frm
    for i in range(n):
        u=(i/n+now*v)%1; k=e+(stop-e)*u; a=int(k); b=min(len(P)-1,a+1); p=mx(P[a],P[b],k-a); s=.052*min(1,u*10)*(min(1,(1-u)*7) if stop>0 else 1)*amt*random.uniform(.8,1.2)
        if s>.008 and (grow is None or u<grow): sph((x+p[0]+.02*math.sin(now*4+i*2),Y-.17,p[1]),s,G_(1),seg=14)
def cloud(c,k,R=.75,n=16,up=.9,y=-1.1):
    """облачко газа над раковиной"""
    for i in range(n):
        u=(i/n+now*.16)%1; a=random.random()*6.28; r=R*(.15+.85*u)*random.uniform(.5,1); s=(.07+.15*u)*min(1,u*6,(1-u)*4)*k
        if s>.01: sph((c[0]+r*math.cos(a)*.8+.05*math.sin(now*1.3+i),y+.12*math.sin(a),c[2]+up*u+.04*math.sin(now*2+i*1.7)),s,G_(.42),seg=16)
# ---- раковина и ванная ----
def tap(x,z,y=-.4,on=0,y2=-1.0,end=None):
    g=mat('grey',.2,.02); tube([(x,y+.1,z),(x,y-.1,z+.16),(x,(y+y2)/2,z+.2),(x,y2,z+.12),(x,y2,z+.02)],.05,g); cyl((x+.2,y,z+.05),.05,.16,'red'); box((x+.2,y,z+.15),(.2,.06,.05),'red',.02,(0,0,(1.2 if on>0 else 0)))
    if on>0: e=end if end is not None else z-.42; h=(z-e)*on; cyl((x+.006*math.sin(now*30),y2,z-h/2),.045,h,W_(),bev=.01)
def sink(x,z=1.3,y=Y,wat=0):
    m=mat('white',.2,0); cyl((x,y,z+.15),.24,.3,m,bev=.03,r2=.52); tor((x,y,z+.3),.5,.045,m); cyl((x,y,z+.3),.45,.02,mat((.45,.46,.45),.4,0),bev=0)
    if wat>0: cyl((x,y,z+.312),.45*min(1,wat),.02,W_(),bev=0)
    else: cyl((x,y,z+.313),.09,.02,'dark',bev=0)
def room(x,w=2.2,shell=True,h=2.9):
    h=h if shell else 7
    """ванная: плитка, зеркало, пол"""
    yb=-.3; box((x,yb+.06,h/2),(w,.12,h),mat('wall',.5,.05))
    t=mat('tile',.3,.03); n=int(w/.44)
    for i in range(n):
        for j in range(3): box((x-w/2+(i+.5)*w/n,yb-.01,.24+j*.44),(w/n-.03,.04,.41),t,.01)
    if shell:
        for s in(-1,1): box((x+s*(w/2-.03),-.6,h/2),(.07,.72,h),'cream')
        box((x,-.6,h+.03),(w+.02,.76,.1),'cream')
    box((x-.35,yb-.04,2.3),(.74,.05,.8),'cream',.03); box((x-.35,yb-.07,2.3),(.62,.03,.68),mat((.25,.5,.55),.06,0),.02)
    box((x+.55,yb-.12,1.75),(.6,.26,.05),'brown'); cyl((x+.45,yb-.14,1.87),.07,.19,'yellow'); cyl((x+.69,yb-.14,1.89),.06,.22,'orange')
def under(x,w,seed=0):
    """пол, земля и общая канализация"""
    box((x,0,-.17),(w,1.9,.34),mat('conc',.85,.25,22),.02); box((x,0,-.68),(w,1.88,.68),mat('soil',.85,.25,9),.02); box((x,0,-2.1),(w,1.88,.4),mat('soil',.85,.25,9),.02)
    box((x,.1,-1.5),(w,1.7,.96),mat('sew',.9,.2,8),.0)
    for z in(-1.02,-1.93): box((x,-.93,z),(w,.1,.09),mat('pipe',.4,.05),.02)
    for i in range(int(w*6)): sph((x-w/2+(i+.5)/6,-.9,-1.72+.03*math.sin(now*2.5+i*1.1)),(.14,.14,.1),mat('muck',.25,.05),seg=14)
    box((x,-.86,-1.82),(w,.12,.2),mat('muck',.25,.05),.01)
def sewer_gas(x,w,n=14,k=1):
    for i in range(n):
        u=(random.random()+now*.13)%1; X=x-w/2+.15+(w-.3)*random.random(); sph((X+.06*math.sin(now+i),-1.0,-1.62+.55*u),.06*min(1,u*8,(1-u)*6)*random.uniform(.6,1.3)*k,G_(1),seg=12)
def duo(lv=FULL,on=0,flL=None,flR=None,gas=0,gr=1,cl=0,cam=(0,-13,2.6),tgt=(0,-.6,.42),lens=51,labels=True,dz=0,amb=.75,wat=0):
    for x,P,l in((-1.15,B,lv),(1.15,S,None)):
        room(x+0); sink(x-.35,wat=wat); tap(x-.35,1.95,on=on); pipe(x,P,1,l,flL if P is B else flR)
        if P is S and not on and not gas and 0<sec(29.6)<2.2:
            for i in range(3): u=(i/3+now*.9)%1; drop((x-.35,Y-.17,1.1-2*u),.045*min(1,u*8,(1-u)*6))
    under(0,4.5); sewer_gas(0,4.4) if gas else None
    if gas:
        t=trap(lv); gas_in(-1.15,B,(t[1]+2) if t else 0,10,.25,amt=gas); gas_in(1.15,S,0,10,.3,amt=gas,grow=gr)
        if cl>0: cloud((.8,0,1.65),cl)
    box((0,6,0),(30,.2,30),'teal'); setup(cam,tgt,lens,amb=amb,key=950)
    if labels: lab('С ИЗГИБОМ',CY,(-1.15,-1,3.3)); lab('ПРЯМАЯ',YE,(1.15,-1,3.3))
B3=build_path(True,.5)
def near(lv,x=0,path=B,flow=None,on=0,gas=0,stop=None,cam=(.1,-5.2,1.3),tgt=(.05,-1,.92),lens=50,wm=None,wat=0,frm=None,key=850,ld=(-4,-6,8),cl=0,n=10,v=.25):
    """один изгиб крупно"""
    room(x,5,False); box((x,0,-.17),(6,1.9,.34),mat('conc',.85,.25,22),.02); box((x,0,-.9),(6,1.88,1.1),mat('soil',.85,.25,9)); sink(x-.35,wat=wat); tap(x-.35,1.95,on=on); pipe(x,path,1,lv,flow,wm)
    if gas: t=trap(lv) if lv else None; gas_in(x,B,stop if stop is not None else ((t[1]+2) if t else 0),n,v,frm,gas)
    if cl>0: cloud((x-.35,0,1.65),cl)
    setup(cam,tgt,lens,key=key,ld=ld)
# ---- планы ----
def a1(): # бригадир под раковиной ведёт рукой по изгибу
    k=at(0,5.2); room(0,7,False); box((0,0,-.1),(9,8,.2),mat('conc',.8,.25,22)); sink(-.35); tap(-.35,1.95); pipe(0,B,at(5.2,d=.7),FULL)
    u=at(2.1,4.9); i=int(mx(BOT+22,6,1-abs(1-2*u))) ; p=B[min(len(B)-1,int(mx(4,44,u)))]
    worker((1.5,-1.15,0),((min(-.45,p[0]-1.5+.28),-.32,max(.72,p[1]+.05)),(.5,-.5,.75)),(-.85,-.35),'smile',lean=.15,crouch=.28,blink=bl()); c=at(4.7,6.4)
    setup(mx(mx((1.1,-7.6,2.2),(.9,-7.0,1.9),k),(.1,-4.6,1.25),c),mx((.62,-1,1.25),(.05,-1,.9),c),mx(42,48,c),key=900)
def hpipe(P,c,s,m,rz=0):
    tube([(c[0]+(a+(-.08 if len(P)>20 and P is B2 else .35))*s,c[1],c[2]+(b-.85)*s) for a,b in P],.13*s*1.15,m)
B2=[p for p in build_path(True,.35)]; S2=[p for p in build_path(False,.35)]
def a2(): # в одной руке прямая, в другой гнутая
    box((0,3,2),(16,.2,10),'wall'); box((0,0,-.1),(14,14,.2),mat('conc',.8,.25,22)); l=1-at(11.3,11.9); b=.04*math.sin(now*2.4)
    hl=(-.72,-.5,1.35+.18*l+b); hr=(.72,-.5,1.35+.18*(1-l)-b); m='calm' if l>.5 else 'wow'; worker((0,0,0),(hl,hr),(-.7 if l>.5 else .7,.05),m,blink=bl(),head_tilt=.05*math.sin(now*1.5))
    P=mat('pipe',.3,.03); hpipe(S2,(-.84,-.72,hl[2]),.95,P); hpipe(B2,(.98,-.72,hr[2]),.95,P); setup(mx((-.5,-6.6,2.0),(.4,-6.1,1.9),at(7.9,13.4)),(.2,0,1.5),42)
def a3():
    k=at(13.5,20); duo(cam=mx((0,-13.8,3.4),(0,-12.5,2.6),k))
def a3b(): duo(cam=mx((-1.2,-7.4,1.5),(-1.1,-6.8,1.3),at(20,21.9)),tgt=(-1.1,-1,.95),lens=48,labels=False)
def a3c(): duo(cam=mx((1.1,-7.4,1.5),(1.0,-6.8,1.3),at(21.8,23.9)),tgt=(1.0,-1,.95),lens=48,labels=False)
def a4(): # открыли кран, потом закрыли
    on=at(24.3,d=.35)*(1-at(28.5,d=.3)); f=lin(24.9,1.3); e=lin(28.9,1.2); nb,ns=len(B)-1,len(S)-1
    fl=lambda n: (n*e,n*f) if f>0 and e<1 and sec(24.9)>0 else None
    duo(on=on,flL=fl(nb),flR=fl(ns),cam=mx((0,-13,2.6),(0,-12.2,2.3),at(23.9,29.6)),wat=(1 if sec(24.5)>0 and e<.5 else 0),labels=True)
def a4b(): duo(cam=mx((1.0,-7.2,1.5),(.9,-6.3,1.1),at(29.6,31.6)),tgt=(.95,-1,.8),lens=48,labels=False)
def a4c():
    k=at(31.6,36.9); lv=FULL+.03*math.sin(sec(31.5)*9)*math.exp(-max(0,sec(31.5))*1.2); near(lv,cam=mx((.6,-5.6,1.7),(0,-4.5,1.1),k))
    if sec(34.7)>0: q=.03*math.sin(now*6); arrow((.95,-1.25,.3),(.95,-1.25,.3),.01,'dark') if 0 else None; lab('ВОДА ОСТАЛАСЬ',CY,(-.05,-1,.27))
def a5(): # канализация крупно
    k=at(37,41.5); box((0,6,0),(30,.2,30),'teal'); under(0,7); pipe(-1.15,B); pipe(1.15,S); sewer_gas(0,6,34)
    for i in range(7): x=((i*.9+now*.25)%6.2)-3.1; sph((x,-.98,-1.66+.03*math.sin(now*2.5+i)),(.09,.07,.05),random.choice(['brown','grey','card']),(0,i,0),12)
    setup(mx((-.7,-5.0,-.9),(.7,-4.5,-1.2),k),mx((-.3,-1,-1.25),(.6,-1,-1.2),k),42,key=800,ld=(-2,-6,4))
def a5b(): # по прямой трубе газ идёт в комнату
    k=at(41.5,44.5); duo(gas=1,gr=at(41.3,43.0)*1.01,cl=at(43.0,44.4),cam=mx((1.3,-7.4,-.4),(1.0,-7.8,1.9),k),tgt=mx((.9,-1,-.6),(.95,-1,1.45),k),lens=46,labels=False)
def counter(on=0,gas=0,hands_wet=0):
    box((0,2.2,2),(16,.2,10),'wall'); [box((-3.3+i*.6,2.08,.3+j*.6),(.57,.06,.57),mat('tile',.3,.03),.02) for i in range(12) for j in range(3)]
    box((0,0,-.1),(14,14,.2),mat('conc',.8,.25,22)); box((0,-.95,.42),(2.5,.8,.84),'brown',.04); [box((s*.62,-1.37,.42),(1.1,.04,.66),mat((.3,.12,.05),.6,.1),.03) for s in(-1,1)]; box((0,-.95,.88),(2.6,.95,.08),'cream',.03)
    m=mat('white',.2,0); cyl((0,-.98,1.0),.33,.2,m,bev=.03,r2=.5); tor((0,-.98,1.1),.48,.045,m); cyl((0,-.98,1.1),.44,.02,mat((.4,.45,.46),.3,0) if not on else W_(),bev=0); cyl((0,-.98,1.115),.07,.02,'dark',bev=0) if not on else None
    g=mat('grey',.2,.02); tube([(-.72,-.9,.9),(-.72,-.9,1.5),(-.6,-.92,1.72),(-.3,-.98,1.76),(-.12,-.98,1.68),(-.1,-.98,1.6)],.05,g)
    if on: cyl((-.1+.005*math.sin(now*31),-.98,1.35),.045,.5,W_(),bev=.01)
def a5c(): # газ из раковины, бригадир отмахивается
    counter(); k=at(44.9,49.9); w=math.sin(now*9); cloud((-.25,0,1.15),.9*at(43.8,45.5),.8,22,1.5,-.75); m='wow' if sec(46.9)<0 else 'sad'; b=at(46.8,47.8)
    worker((.15*b,.25+.5*b,0),((-.5,-.55,1.15),(.34+.16*w,-.55,1.85)),(-.15,-.45),m,lean=-.1*b,blink=max(bl(),.35*b),head_tilt=.12*b); setup(mx((-.5,-5.6,2.2),(.3,-4.9,2.1),k),(0,-.2,1.6),42)
    if sec(46.9)>0: lab('СЕРОВОДОРОД',GR,(0,0,3.12))
def a6(): # газ упёрся в воду
    k=at(49.9,53.7); near(FULL+.012*math.sin(now*5),gas=1,cam=mx((.9,-5.9,1.2),(.25,-4.5,1.1),k),tgt=mx((.3,-1,.6),(.08,-1,.9),k))
def a6b(): # столб воды: размер
    k=at(53.8,57); near(FULL+.012*math.sin(now*5),gas=1,cam=mx((.0,-5.4,1.1),(-.1,-4.9,1.0),k),tgt=(-.14,-1,.88)); u=at(54.2,d=.4)
    if u>.1: y=mat('yellow',.4,0,emit=.5); z0,z1=.6,mx(.6,1.1,u); box((-.66,-1.2,(z0+z1)/2),(.03,.03,z1-z0),y,.005); [box((-.62,-1.2,z),(.13,.03,.03),y,.005) for z in(z0,z1)]; lab('ОКОЛО 5 СМ',YE,(-.5,-1.2,1.19)) if u>.9 else None
def a7(): # плавно: вода в изгибе колышется
    k=at(57.2,59.9); near(FULL+.02*math.sin(now*6),cam=mx((-.5,-4.5,1.5),(.3,-4.8,1.3),k))
def a7b(): # моет руки
    counter(1); w=.07*math.sin(now*9); worker((0,.1,0),((-.2+w,-.92,1.33),(.06-w,-.92,1.33)),(-.1,-.7),'smile',lean=.12,blink=bl())
    for i in range(7): u=(i/7+now*.9)%1; a=i*2.4; sph((-.1+.3*u*math.cos(a),-1.05-.1*u,1.42+.25*u-.4*u*u),.035*(1-u)+.01,mat('white',.2,0),seg=10)
    setup(mx((.6,-4.9,2.5),(.2,-4.4,2.3),at(59.9,62)),(0,-.3,1.5),42)
def a7c(): # старая вода уходит, свежая встаёт
    t=trap(FULL); f=at(62.2,64.9); n=len(B)-1; a=mx(t[0],n+4,f); on=at(61.9,d=.3)*(1-at(64.3,d=.3)); near(None,cam=mx((.5,-5.3,1.5),(0,-4.7,1.2),at(62,65.9)),on=on,wat=1 if on>.1 else 0)
    L=t[1]-t[0]; old=mat('old',.3,0,emit=.25); q=min(n,int(a+L))
    if a<n: run(B,0,int(a),q,.082,old,-.09)
    top=0 if on>.2 else min(t[0],int(mx(0,t[0],at(64.3,65))))
    if a>t[0]+1: run(B,0,top,min(t[1],int(a)) if f<1 else t[1],.08,W_(),-.088)
def a8(): # дни идут, вода испаряется
    q=lin(66.4,5.2); lv=mx(FULL,.5,q); d=1+int(29.9*q); a=q*5*2*math.pi; near(lv,ld=(-6*math.cos(a),-6,3+4*abs(math.sin(a))),key=500+500*abs(math.sin(a)),gas=1 if lv>.62 else 1,stop=(trap(lv)[1]+2) if lv>.62 else int(mx(trap(.62)[1]+2,0,at(70.9,72.3))),cam=mx((.5,-5.3,1.3),(.1,-4.8,1.15),at(65.9,72.4)),tgt=(.05,-1,.95))
    u=(now*.5)%1; 
    for i in range(3): r=(u+i/3)%1; sph((-.35+.03*math.sin(now*2+i),Y-.14,lv+.1+.35*r),.022*(1-r),mat('white',.3,0),seg=8) if lv+.1+.35*r<1.2 else None
    lab(f'ДЕНЬ {d}',WH,(.05,-1,1.62+.5))
def a8b(): # вернулся из отпуска
    counter(); k=at(72.4,73.4); x=mx(2.2,.95,k); s=at(73.7,74.4); q=now*9; w=(k<.98); cloud((0,0,1.15),.9,1.0,20,1.5,-.95); worker((x,.35,0),((-.42,-.45-.1*s,mx(1.0,2.0,0)),(.55,-.15,.82)),(-.8,-.1),'wow' if s>.5 else 'smile',lean=.1*s,head_tilt=-.1*s,blink=bl(),feet=((.16*math.sin(q)*w,max(0,.1*math.cos(q))*w),(-.16*math.sin(q)*w,max(0,-.1*math.cos(q))*w)))
    sx=x+.75; box((sx,0.05,.38),(.55,.34,.62),'red',.06); tor((sx,.05,.74),.12,.03,'dark',(math.pi/2,0,0)); [box((sx+e*.17,.05,.38),(.05,.36,.64),'cream',.01) for e in(-1,1)]; setup(mx((.3,-5.8,2.3),(.5,-5.2,2.2),at(72.4,75.4)),(.45,-.1,1.55),40)
def a8c(): near(None,gas=1,stop=0,cl=.5,n=16,cam=mx((.5,-5.3,1.3),(.1,-4.6,1.15),at(75.4,77.7)),tgt=(.05,-1,1.0)); lab('СУХО',YE,(-.08,-1,.2))
def a9(): # открыли кран — изгиб наполнился
    on=at(77.9,d=.3)*(1-at(80.6,d=.3)); f=at(78.3,80.2); lv=mx(.5,FULL,f); k=at(77.7,81.3); t=trap(lv) or (BOT,BOT); near(lv,flow=(0,t[0]+1) if on>.3 else None,on=on,wat=1 if on>.3 else 0,gas=1,stop=t[1]+2,cam=mx((.2,-5.9,1.9),(.1,-5.4,1.5),k),tgt=(.05,-1,1.25))
def a10(): # соседний слив тянет воду
    d=at(83.0,86.6); lv=mx(FULL,.72,d)+.03*math.sin(now*16)*(sec(82.2)>0); near(None,cam=mx((.9,-7.2,1.5),(.6,-6.4,1.2),at(81.4,87.2)),tgt=(.38,-1,1.0),path=B3); t=trap(lv); run(B,0,t[0],t[1],.082,W_(),-.09)
    P=mat('pipe',.3,.03); X=1.25; tube([(X,Y,3.6),(X,Y,2),(X,Y,-1)],.24,P); tube([(X,Y-.1,3.6),(X,Y-.1,2),(X,Y-.1,-1)],.18,mat('dark',.9,0)); tube([(.59,Y,.55),(.9,Y,.42),(X-.12,Y,.3)],.135,P); tube([(.59,Y-.05,.55),(.9,Y-.05,.42),(X,Y-.07,.3)],.1,mat('dark',.9,0))
    fall=lin(83.0,.5)*(1-lin(86.8,.5))
    if fall>.02:
        z1=mx(3.6,-.9,min(1,sec(83)/.5)); w=W_(); n=12; tube([(X+.03*math.sin(i*1.7-now*22),Y-.17,mx(3.6,z1,i/n)) for i in range(n+1)],[.13+.03*math.sin(i*2.3-now*19) for i in range(n+1)],w)
        for i in range(8): u=(i/8+now*.9)%1; q=mx(t[1],len(B3)-2,u); a=int(q); p=B[a]; sph((p[0],Y-.16,p[1]),.05*min(1,(1-u)*6),w,seg=12) if p[1]>.5 else None
    if sec(82.2)>0:
        for i in range(8): u=(random.random()+now*1.5)%1; sph((-.35+random.uniform(-.05,.05),Y-.19,mx(.6,lv+.05,u)),.028*(.4+u),mat('white',.15,0,emit=.3),seg=10)
        for i in range(6): u=(random.random()+now*1.2)%1; sph((-.35+random.uniform(-.2,.2),Y-.1,1.62+.12*u),.06*math.sin(math.pi*u)+.005,mat((.5,.7,.95),.1,0,emit=.2),seg=12)
def a10b(): # сантехник с ключом
    room(0,8,False); box((0,0,-.1),(12,10,.2),mat('conc',.8,.25,22)); sink(-.35-.5); tap(-.85,1.95); pipe(-.5,B,0); w=.12*math.sin(now*3); z=1.75+w; worker((1.0,-1.2,0),((-.5,-.4,1.05),(.42,-.6,z)),(-.1,.1),'smile',blink=bl(),head_tilt=.06)
    g=mat('grey',.25,.02); c=(1.42,-1.95,z); tube([(c[0],c[1]+.03,z-.35),(c[0],c[1],z+.5)],.055,g); tor((c[0],c[1],z+.66),.15,.055,g,(math.pi/2,0,0)); box((c[0],c[1],z+.86),(.17,.2,.2),mat('wall',.5,.05),.0) if 0 else None; setup(mx((1.0,-7.6,2.1),(.8,-7.0,2.0),at(87.2,88.9)),(.5,-1,1.55),42)
def a11(): duo(gas=1,cl=1,cam=mx((0,-13.6,2.9),(0,-12.4,2.4),at(88.9,91.2)))
def a11b(): # изгиб и стакан воды
    room(0,8,False); box((0,0,-.1),(12,10,.2),mat('conc',.8,.25,22)); sink(-.85); tap(-.85,1.95); pipe(-.5,B,1,FULL+.01*math.sin(now*4)); u=at(91.0,91.7); k=at(91.1,96.5); z=mx(1.1,1.7,u); L=sec(93.9)>0; worker((1.0,-1.2,0),((-.62,-.42,1.02),(.3,-.72,z)),(.25 if not L else -.55,-.1 if not L else -.2),'smile',blink=bl(),head_tilt=.05*math.sin(now*1.4))
    c=(1.28,-2.12,z+.06); cyl(c,.13,.36,mat((.6,.8,.9),.05,0,alpha=.35),bev=.01); cyl((c[0],c[1],c[2]-.05),.115,.24,W_(),bev=.01); setup(mx((.9,-7.8,2.2),(.6,-7.0,1.95),k),(.45,-1,1.45),42)
SH=[(0,a1),(7.96,a2),(13.56,a3),(20.06,a3b),(21.82,a3c),(23.86,a4),(29.74,a4b),(31.58,a4c),(37.0,a5),(41.5,a5b),(44.86,a5c),(49.94,a6),(53.78,a6b),(57.24,a7),(59.94,a7b),(62.0,a7c),(65.9,a8),(72.44,a8b),(75.42,a8c),(77.72,a9),(81.38,a10),(87.2,a10b),(88.92,a11),(91.2,a11b)]
STARTS=[0]+[o(T)-.06 for T,_ in SH[1:]]
def build(f):
    global now; now=f/FPS; reset(); i=max(j for j,s in enumerate(STARTS) if s<=now+1e-6); SH[i][1](); return i
def frame(f,out,w,h,spp):
    p=f'{out}/f{f:05}.png'
    if os.path.exists(p): return
    build(f); L=[(t,c,*project(q)) for t,c,q in LABELS]; json.dump(L,open(p[:-4]+'.json','w')); kit.render(out+f'/tmp_{f:05}.png',w,h,spp); os.rename(out+f'/tmp_{f:05}.png',p)
if __name__=='__main__':
    out,part,tot=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); os.makedirs(out,exist_ok=True); mode=sys.argv[4] if len(sys.argv)>4 else 'full'
    if mode=='full': fr=range(part,N,tot); a=(720,1280,4)
    elif mode[0]=='@': fr=[int(x) for x in mode[1:].split(',')][part::tot]; a=(270,480,6) if len(sys.argv)<6 else (720,1280,4)
    else: E=STARTS[1:]+[N/FPS]; n=int(mode); fr=[int((s+(e-s)*(j+.5)/n)*FPS) for s,e in zip(STARTS,E) for j in range(n)][part::tot]; a=(270,480,6)
    for f in fr:
        try: frame(f,out,*a)
        except Exception as x: print('ERR',f,repr(x)); import traceback; traceback.print_exc()
