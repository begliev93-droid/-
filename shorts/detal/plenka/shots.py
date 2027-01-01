import sys,os,math,random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
S={}
def shot(f): S[int(f.__name__[1:])]=f
def site(z=0):  # фон стройки
    box((0,0,z-.1),(30,30,.2),mat('sand',.95,.5,30)); 
    box((0,6,1.5+z),(16,.2,5),'wall')
    for x in range(-7,8): box((x,5.88,1.5+z),(.06,.06,5),'teal')
    for i in range(3): box((-2.6+i*.05,5,z+.2+i*.32),(1.5,.8,.28),'cream',.1)
@shot
def s1():  # раскатывает плёнку
    site(); R=.17
    for s in(-1,1): box((s*1.75,.6,.14),(.12,6.5,.3),'brown')
    sheet((0,-1.0,.05),3.1,3.6,film(.72),.035); cyl((0,.85,R+.05),R,3.15,mat('film',.25,0,emit=.1),(0,math.pi/2,0),.03); cyl((0,.85,R+.05),.06,3.3,'card',(0,math.pi/2,0))
    worker((0,1.75,0),((-.45,-.78,.47),(.45,-.78,.47)),(0,-.7),'smile',lean=.85); setup((1.9,-6.2,4.2),(0,.5,.95),40)
@shot
def s2():  # бетон накрывает плёнку
    box((0,0,-.4),(5,6,.8),mat('sand',.95,.5,30)); 
    for s in(-1,1): box((s*1.75,0,.2),(.12,6,.55),'brown')
    box((0,2.9,.2),(3.6,.12,.55),'brown'); sheet((0,0,.04),3.35,5.8,film(.8),.035)
    def f(x,y,z): r=math.hypot(x*1.0,(y-.5)*.85); k=max(0,1-(r/1.75)**4); return x,y,.02+z+k**.6*.42 if k>0 else -.1
    o=sheet((0,.6,0),3.3,4.6,mat('conc2',.45,.5,14),.07,2.6,f,130)
    box((.0,2.75,2.5),(.85,2.9,.1),'orange',.03,(-.62,0,0)); [box((s*.42,2.75,2.62),(.08,2.9,.32),'orange',.03,(-.62,0,0)) for s in(-1,1)]
    tube([(0,3.4,3.1),(0,2.2,2.25),(0,1.45,1.6),(0,1.15,.9),(0,1.1,.35)],[.28,.27,.24,.25,.4],mat('conc2',.45,.5,14))
    for _ in range(26): a=random.random()*6.28; r=random.uniform(.2,1.2); sph((r*math.cos(a),1+r*math.sin(a)*.9,.46-.1*r),random.uniform(.03,.07),random.choice(['grey','conc']),seg=12)
    box((0,7,2),(16,.2,8),'wall'); setup((1.5,-5.6,4.9),(0,.7,.55),42)
def pair(t='fresh',cam=None):
    w,d=2.0,2.0
    for x,fl in((-1.1,1),(1.1,0)):
        old=t=='old'; slab(x,w,d,0,.62,wet=(.05 if (old and not fl) else None)); ground(x,w,d,-.62,.6,1.5,wet=(-.3 if old and not fl else -.95 if old else None))
        if fl:
            box((x,0,-.62),(w+.07,d+.07,.05),mat('film',.2,0,emit=.9),.01); sheet((x,-d/2-.05,-.72),w+.06,.02,film(.85),.0,f=lambda X,Y,z:(X,-.02+.02*math.sin(X*9)+(-Y)*2,Y*9),n=30)
        garage(x,w,d,0); 
    box((0,8,0),(30,.2,30),'teal')
@shot
def s3(): pair(); carton((-1.1,.1,0)); carton((1.1,.1,0)); setup((0,-12.5,3.1),(0,0,.28),51)
def duo(fl,x,wd=2.0,drops=True):
    slab(x,wd,1.6,1.9,1.9,'conc2',60); ground(x,wd,1.6,0,1.2,.7,wet=(None if fl else -.35),water=False)
    if not fl: box((x,-.02,.2),(wd+.012,1.6,.4),mat((.5,.5,.47),.95,.9,30,var=.5),.02)
    if fl: box((x,-.02,0),(wd+.07,1.68,.07),mat('film',.2,0,emit=.9),.02)
    for i in range(9):
        px=x-.75+(i%3)*.75+random.uniform(-.1,.1); 
        if fl: pz=.2+(i//3)*.55+random.uniform(-.06,.1); sph((px,-.84,pz),.085,mat('water',.1,0,emit=.55))
        else: drop((px,-.86,[-.75,-.2,.45][i//3]+random.uniform(-.1,.1)),.085)
@shot
def s4():  # свежий бетон: вода уходит / остаётся
    duo(1,-1.08); duo(0,1.08); arrow((1.08,-1.0,1.5),(1.08,-1.0,.75),.06,mat('yellow',.4,0,emit=.4)); box((0,6,0),(30,.2,30),'teal'); setup((0,-10,2.6),(0,0,.25),46)
@shot
def s5():  # поры бетона вблизи
    box((0,.5,0),(5,1,8),wetmat('conc',.9,.15,8)); 
    for _ in range(46):
        r=random.uniform(.12,.42); x,z=random.uniform(-2.2,2.2),random.uniform(-3.8,3.8); sph((x,.04,z),(r*1.3,.12,r),random.choice(['grey','conc2',(.5,.44,.36),(.3,.27,.25)]),(0,random.random()*3,0))
    for x0,top in((-1.25,.9),(-.45,1.7),(.35,.5),(1.15,1.35)):
        ps=[(x0+.28*math.sin(z*1.3+x0*5),-.1,z) for z in [-4,-3,-2,-1,0,1,2,3,4]]; tube(ps,.13,mat('dark',.9,0)); q=[(a,-.17,c) for a,_,c in ps if c<top]+[(x0+.28*math.sin(top*1.3+x0*5),-.17,top)]; tube(q,.1,mat('water',.1,0,emit=.7)); arrow((q[-1][0],-.3,top+.25),(q[-1][0],-.3,top+.85),.05,mat('yellow',.4,0,emit=.5))
    setup((.9,-7.5,.3),(0,0,.1),42)
@shot
def s6():  # чай поднимается по сахару
    box((0,0,-.15),(20,20,.3),'brown'); box((0,7,3),(20,.2,14),'wall'); cyl((0,0,.05),1.75,.1,mat('white',.25,0),bev=.05); tor((0,0,.12),1.7,.07,mat('white',.25,0)); cyl((0,0,.13),1.55,.05,mat('tea',.06,0),bev=.01)
    def cube(l,w,rot): o=box(l,(1.15,1.15,1.15),wetmat('white',w,.07,34,(.36,.11,.02)),.08,rot); return o
    cube((0,0,.72),.95,(0,0,.5)); tube([(-.1,-.9,1.95),(-.1,-.9,1.96)],.001,'dark')
    arrow((-1.15,-.5,.35),(-1.15,-.5,1.35),.07,mat('yellow',.4,0,emit=.4)); setup((.6,-6.5,3.6),(0,0,.75),42)
@shot
def s7():  # мокрая коробка
    box((0,0,-.1),(14,14,.2),mat('conc',.8,.25,22)); box((0,3,2.5),(14,.2,6),'wall'); box((1.9,2.5,1.5),(1.3,.6,.08),'brown'); box((1.9,2.5,2.3),(1.3,.6,.08),'brown'); [cyl((1.6+i*.35,2.45,1.7),.13,.3,c) for i,c in enumerate(['red','yellow','cream'])]
    sheet((0,-.75,.012),2.3,1.5,mat((.035,.07,.11),.08,0),.0,f=lambda x,y,z:(x*(1+.12*math.sin(y*6)),y*(1+.15*math.sin(x*5)),.0 if (x/1.05)**2+(y/.68)**2<1 else -.1))
    worker((0,0,0),((-.47,-.62,1.28),(.47,-.62,1.28)),(0,-.9),'wow'); 
    box((0,-.72,1.27),(.86,.55,.5),wetmat('card',1.2,.05,wet=(.05,.02,.01)),.02); box((0,-.72,1.27),(.13,.56,.51),'cream',.01)
    for i,(x,z) in enumerate([(-.3,.86),(-.05,.55),(.22,.8),(.33,.4),(-.2,.3)]): drop((x,-.95,z),.05)
    setup((.9,-6.2,2.2),(0,0,1.28),46)
@shot
def s8():  # через год: вода снизу
    pair('old'); carton((-1.1,.1,0)); carton((1.1,.1,0),wet=True)
    for x in(-1.7,-1.1,-.5): arrow((x,-1.12,-1.75),(x,-1.12,-.85),.055,mat('water',.2,0,emit=.8))
    for x in(.5,1.1,1.7): arrow((x,-1.12,-1.75),(x,-1.12,-.1),.055,mat('water',.2,0,emit=.8))
    for x in(.45,.8,1.35,1.7): sph((x,-.75,.02),(.13,.1,.03),mat('water',.05,0,emit=.3))
    setup((0,-12.5,3.1),(0,0,.28),51)
@shot
def s9():  # нахлёст и скотч
    box((0,0,-.2),(12,12,.4),mat('sand',.95,.5,30)); sheet((-1.5,0,.03),3.6,7,film(.7),.03); sheet((1.5,0,.07),3.6,7,film(.7),.03)
    box((-.31,-.9,.135),(.34,4.4,.02),mat('yellow',.35,.05),.005); tor((-.31,1.45,.5),.33,.09,mat('yellow',.35,.05),(0,math.pi/2,0)).scale=(1,1,1.7)
    worker((.1,2.55,0),((-.42,-.95,.85),(.35,-.9,.42)),(-.2,-.8),'calm',lean=.8)
    for x in(-.3,.3): arrow((0,-2.2,.45),(x,-2.2,.45),.001,'yellow')
    setup((1.3,-5.4,4.4),(0,.6,.75),42)
@shot
def s10():  # тест: квадрат плёнки на полу
    box((0,0,-.2),(14,14,.4),wetmat('conc',-9)); box((0,4.5,2.5),(14,.2,7),'wall'); box((0,4.35,.2),(14,.1,.45),'cream')
    o=box((0,0,.004),(2.3,2.3,.01),mat((.1,.13,.16),.6,.3,8)); sheet((0,0,.03),2.4,2.4,film(.38),.03)
    for s in(-1,1): box((s*1.2,0,.05),(.24,2.65,.02),mat('yellow',.35,.05),.005); box((0,s*1.2,.056),(2.65,.24,.02),mat('yellow',.35,.05),.005)
    for _ in range(75): r=random.uniform(.025,.075); sph((random.uniform(-1,1),random.uniform(-1,1),.065),(r,r,r*.6),mat((.45,.75,1),.03,0,emit=.25),seg=16)
    worker((0,2.5,0),((-.33,-.62,1.0),(.33,-.62,1.0)),(0,-.9),'wow',lean=.35); setup((1.2,-5.3,4.1),(0,.9,.72),39)
@shot
def s11():  # финал: плёнка в руках
    site(); worker((0,0,0),((-.6,-.62,1.4),(.6,-.62,1.4)),(0,0),'smile'); 
    sheet((0,-.86,1.1),1.35,.9,film(.45),.0,f=lambda x,y,z:(x,.05*math.sin(x*7)+.03*math.sin(y*6+x*3),y-.02*math.cos(x*9)))
    setup((.5,-5.2,1.9),(0,0,1.35),50)
if __name__=='__main__':
    out=sys.argv[1]; os.makedirs(out,exist_ok=True)
    for a in sys.argv[2].split(','): reset(); S[int(a)](); render(f'{out}/k{int(a):02}.png',*([int(x) for x in sys.argv[3].split('x')] if len(sys.argv)>3 else (360,640)),spp=int(sys.argv[4]) if len(sys.argv)>4 else 12)
