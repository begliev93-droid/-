# Превью 9:16: python3 thumb.py <A|B|C> <png> <WxH> <spp>; подписи — thumb.py text <папка png> <выход>
import sys,os,math,random; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
def scene(v):
    import kit,anim; from kit import reset,slab,ground,box,sheet,worker,setup,arrow,mat,drop,sph,wetmat,tube,area
    reset(); film=kit.film
    if v=='A':  # пол в разрезе: слева сухо, справа вода дошла до ног
        for x,fl in((-.93,1),(.93,0)):
            z=-1.05 if fl else .05; slab(x,1.84,2,0,.7,pebbles=34,wet=-9 if fl else z); ground(x,1.84,2,-.7,.55,1.0,wet=z)
            if fl: box((x,0,-.7),(1.92,2.08,.09),mat('film',.2,0,emit=1.1),.02)
            for k in(-.5,0,.5): arrow((x+k,-1.14,-1.95),(x+k,-1.14,-.86 if fl else -.12),.075,mat('water',.2,0,emit=.9))
        for x,y,r in((.45,-.75,.16),(.95,-.55,.24),(1.45,-.8,.17),(1.3,-.2,.15)): sph((x,y,.015),(r*1.3,r,.035),mat('water',.05,0,emit=.35))
        worker((0,.1,0),((-.62,-.35,1.25),(.66,-.4,1.3)),(.75,-.55),'wow',lean=.12,head_tilt=.06); box((0,5,0),(30,.2,30),'wall'); setup((.5,-8.4,2.7),(0,0,1.28),39,key=1100,fill=420)
    if v=='B':  # крупно: мокрая коробка и удивлённый бригадир
        anim.room(); box((0,2.95,4),(14,.2,9),'wall'); worker((0,0,0),((-.5,-.66,1.2),(.5,-.66,1.2)),(.1,-.5),'wow',head_tilt=-.07)
        box((0,-.78,1.16),(.92,.58,.54),wetmat('card',1.2,.05,wet=(.05,.02,.01)),.02); box((0,-.78,1.16),(.14,.59,.55),'cream',.01)
        for x,z,s in((-.34,.74,.07),(-.1,.52,.08),(.16,.78,.06),(.36,.6,.08),(.03,.3,.07),(-.3,.34,.06),(.3,.24,.06)): drop((x,-1.02,z),s)
        setup((.55,-4.6,1.95),(0,-.1,1.98),38,key=1000,fill=420)
    if v=='C':  # бетон льётся прямо на плёнку
        box((0,0,-.4),(7,8,.8),mat('sand',.95,.5,30)); sheet((0,0,.04),3.6,6.5,film(.85),.05); R=1.25
        def f(x,y,z): r=math.hypot(x,(y-.5)*.85)*(1+.06*math.sin(math.atan2(y-.5,x)*5)); q=max(0,1-(r/R)**4); return x,y,.02+z*min(1,q*3)+q**.6*.5 if q>0 else -.1
        m=mat('conc2',.45,.5,14); sheet((.0,-.9,0),3.3,4,m,.07,2.6,f,130)
        P=[(.95,-.3,2.6),(.72,-.32,2.1),(.45,-.36,1.55),(.2,-.4,1.0),(.05,-.4,.35)]; tube(P,[.26,.25,.22,.24,.42],m); box((1.3,-.3,2.85),(1.3,.75,.12),'orange',.03,(0,-.6,0)); [box((1.3,-.3+s*.36,2.95),(1.3,.08,.32),'orange',.03,(0,-.6,0)) for s in(-1,1)]
        worker((-.55,1.35,0),((-.6,-.45,1.35),(.5,-.6,1.2)),(.55,-.6),'wow',lean=.2); box((0,6,2),(16,.2,10),'wall'); setup((.5,-6.3,3.5),(0,.1,1.75),39,key=1100,fill=420)
TXT=dict(A=[('ЗАЧЕМ','#ffffff',160),('ПЛЁНКА?','#ffc233',185)],B=[('ЗАБЫЛИ','#ffffff',165),('ПЛЁНКУ','#ffc233',195)],C=[('ПЛЁНКА','#ffffff',165),('ПОД БЕТОН?','#ffc233',148)])
if sys.argv[1]=='text':
    from PIL import Image,ImageDraw; from caption import text
    a,b=sys.argv[2:4]; os.makedirs(b,exist_ok=True); ims=[]
    for v in 'ABC':
        im=Image.open(f'{a}/{v}.png').convert('RGB').resize((1080,1920),Image.LANCZOS); d=ImageDraw.Draw(im); y=300
        for i,(t,c,s) in enumerate(TXT[v]): text(d,540,y,[(t,c)],s,20); y+=int(TXT[v][min(i+1,1)][2]*1.16)
        im.save(f'{b}/plenka_{v}.jpg',quality=93); ims.append(im.resize((540,960)))
    g=Image.new('RGB',(1640,960),'#10202a'); [g.paste(m,(i*550,0)) for i,m in enumerate(ims)]; g.save(f'{b}/vse.jpg',quality=90)
else:
    import kit; scene(sys.argv[1]); w,h=map(int,sys.argv[3].split('x')); kit.render(sys.argv[2],w,h,int(sys.argv[4]))
