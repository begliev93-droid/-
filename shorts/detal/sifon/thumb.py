# Превью 9:16: python3 thumb.py <A|B|C> <png> <WxH> <spp>; подписи — thumb.py text <папка png> <выход>
import sys,os; H_=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H_]; sys.path.append(H_+'/../plenka')
def scene(v):
    import anim as a; from anim import reset,box,sph,mat,cyl,tor,tube,worker,setup,mx
    reset(); a.now=60.3; wall=lambda: box((0,3,2),(18,.2,14),'wall'); floor=lambda: box((0,0,-.1),(14,14,.2),mat('conc',.8,.25,22))
    if v=='A':  # слева изгиб с водой держит газ, справа прямая труба — газ вышел
        box((0,3,0),(18,.2,16),'wall'); box((0,0,-.7),(14,14,.2),mat('conc',.8,.25,22)); a.B[:]=a.build_path(True,-.62); a.S[:]=a.build_path(False,-.62)
        for x,P in((-.95,a.B),(1.2,a.S)):
            a.sink(x-.1 if P is a.S else x-.35); X=x if P is a.B else x+.25; a.pipe(X,P,1,a.FULL if P is a.B else None); t=a.trap(a.FULL); a.gas_in(X,P,t[1]+2 if P is a.B else 0,7,.25)
        a.cloud((1.1,0,1.62),1,.75,24,1.5,-.95); worker((.38,.75,-.6),((-.5,-.5,1.1),(.12,-.6,1.83)),(.8,-.3),'wow',head_tilt=.08); setup((-.02,-7.6,1.7),(-.02,0,1.3),39,key=1100,fill=420)
    if v=='B':  # бригадир держит большую изогнутую трубу с водой
        wall(); floor(); a.Y=-.95; P=a.build_path(True,.35); s=1.25; f=lambda p,y:((p[0]-.12)*s,y,(p[1]-.8)*s+1.15); worker((0,0,0),((-.82,-.55,1.25),(.84,-.5,1.1)),(-.1,-.5),'wow',head_tilt=-.07)
        P=P[4:]; t=[i for i,p in enumerate(P) if p[1]<1.0 and p[0]<.3]
        tube([f(p,-.74) for p in P],.19,mat('pipe',.3,.03)); tube([f(p,-.82) for p in P],.142,mat('dark',.9,0)); tube([f(P[i],-.88) for i in t],.115,a.W_()); setup((.5,-4.9,1.95),(.05,-.1,1.9),38,key=1000,fill=420)
    if v=='C':  # из раковины идёт газ, бригадир зажал нос
        a.counter(); a.now=47.2; a.cloud((-.45,0,1.15),1,.7,34,1.75,-.8); worker((.42,.35,0),((-.5,-.55,1.2),(.12,-.62,1.84)),(-.5,-.6),'wow',lean=-.1,head_tilt=.14); setup((.3,-5.5,2.35),(0,-.2,1.95),40,key=1000,fill=420)
TXT=dict(A=[('ЗАЧЕМ','#ffffff',160),('ИЗГИБ?','#ffc233',200)],B=[('ТРУБА','#ffffff',165),('КРИВАЯ?','#ffc233',185)],C=[('ЗАПАХ ИЗ','#ffffff',150),('РАКОВИНЫ?','#ffc233',138)])
if sys.argv[1]=='text':
    from PIL import Image,ImageDraw; from caption import text
    a,b=sys.argv[2:4]; os.makedirs(b,exist_ok=True); ims=[]
    for v in 'ABC':
        im=Image.open(f'{a}/{v}.png').convert('RGB').resize((1080,1920),Image.LANCZOS); d=ImageDraw.Draw(im); y=300
        for i,(t,c,s) in enumerate(TXT[v]): text(d,540,y,[(t,c)],s,20); y+=int(TXT[v][1][2]*1.16)
        im.save(f'{b}/sifon_{v}.jpg',quality=93); ims.append(im.resize((540,960)))
    g=Image.new('RGB',(1640,960),'#10202a'); [g.paste(m,(i*550,0)) for i,m in enumerate(ims)]; g.save(f'{b}/vse.jpg',quality=90)
else:
    import kit; scene(sys.argv[1]); w,h=map(int,sys.argv[3].split('x')); kit.render(sys.argv[2],w,h,int(sys.argv[4]))
