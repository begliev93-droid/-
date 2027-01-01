# Оформление канала: python3 brand.py <avatar|banner> <png> <W> <H> <spp>;  python3 brand.py text <папка png> — сборка файлов для YouTube
import sys,os,math,random; P=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,P+'/../plenka')
def scene(v):
    import kit; from kit import reset,box,worker,setup,mat,sph,slab,drop,arrow
    reset(); random.seed(5)
    if v=='avatar':
        box((0,4,1),(30,.2,30),(.02,.25,.28)); worker((0,0,0),((-.5,-.5,.9),(.5,-.5,.9)),(.25,.05),'wow',head_tilt=-.08)
        setup((.25,-5,2.4),(0,-.1,2.3),124,key=1350,fill=420,ld=(-3,-7,5))
    else:  # пол в разрезе на всю ширину, бригадир выглядывает из-за среза
        X=14; box((0,3.5,2),(40,.2,24),'wall'); slab(0,X,.9,1.6,.3,pebbles=330); box((0,-.02,1.26),(X,.96,.07),mat('film',.2,0,emit=1.1),.02)
        box((0,0,.9),(X,.9,.66),mat('sand',.95,.5,60),.02); box((0,0,-.1),(X,.9,1.34),mat('soil',.85,.25,9),.02); box((0,0,-1.1),(X,.94,.7),mat('water',.15,0,emit=.3),.02)
        for _ in range(110): r=random.uniform(.05,.14); sph((random.uniform(-6.5,6.5),-.45,random.uniform(-.65,.45)),(r*1.4,r*.4,r),random.choice([(.25,.17,.11),(.3,.24,.19)]),(0,random.random()*3,0),16)
        for i in range(17): x=-5.6+i*.7; arrow((x,-.56,-.55),(x,-.56,1.1),.06,mat('water',.2,0,emit=.9))
        worker((2.15,1.0,0),((-.52,-.95,1.68),(.52,-.95,1.68)),(-.75,-.1),'wow',lean=.16,head_tilt=-.05)
        setup((0,-13,2.55),(0,0,2.05),81,key=1000,fill=420,ld=(-5,-8,8))
if sys.argv[1]=='text':
    from PIL import Image,ImageDraw,ImageFilter; from caption import text,width
    d=sys.argv[2]; W,Y='#ffffff','#ffc233'
    a=Image.open(d+'/avatar.png').convert('RGB').resize((800,800),Image.LANCZOS); a.save(P+'/avatar_800.png')
    m=Image.new('L',(800,800),0); ImageDraw.Draw(m).ellipse((4,4,796,796),fill=255); c=a.convert('RGBA'); c.putalpha(m); c.resize((150,150),Image.LANCZOS).save(P+'/watermark_150.png')
    b=Image.open(d+'/banner.png').convert('RGB').resize((2560,1440),Image.LANCZOS); D=ImageDraw.Draw(b)
    def left(x,y,p,s,st): text(D,x+sum(width(t,s) for t,_ in p)/2,y,p,s,st)
    p=[('МЕЛОЧЬ ',W),('РЕШАЕТ',Y)]; z=172
    while sum(width(t,z) for t,_ in p)>1060: z-=1
    left(550,672,p,z,15); left(553,764,[('Зачем это там? Показываем в разрезе',W)],50,9); b.save(P+'/banner_2560x1440.jpg',quality=94)
    # как видно на устройствах
    g=Image.new('RGB',(1600,1150),'#0f0f0f'); D=ImageDraw.Draw(g)
    g.paste(b.crop((0,508,2560,931)).resize((1600,264),Image.LANCZOS),(0,0)); ph=b.crop((507,508,2053,931)).resize((700,192),Image.LANCZOS); g.paste(ph,(30,310)); g.paste(b.resize((800,450),Image.LANCZOS),(770,310))
    for s,x,y in((220,30,540),(98,290,600),(48,420,630),(32,500,640)): q=c.resize((s,s),Image.LANCZOS); g.paste(q,(x,y),q)
    g.crop((0,0,1600,790)).save(P+'/primerka.jpg',quality=92)
else:
    import kit; kit.THREADS=2; scene(sys.argv[1]); kit.render(sys.argv[2],*map(int,sys.argv[3:6]))
