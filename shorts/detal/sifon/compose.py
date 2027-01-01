# Сборка: кадры + подписи (2–3 слова, ключевое жёлтым) + звук → mp4 1080x1920
# python3 compose.py <папка кадров> <выход.mp4> [первый последний]
import sys,json,re,subprocess,os; sys.path.append(os.path.dirname(os.path.abspath(__file__))+'/../plenka')
from PIL import Image,ImageDraw
from caption import text,width
from timing import *
KEY=set('раковину петлю вода прямая зачем согнули одинаковые изгибом прямую открываем закрываем опустела застряла канализации газ комнату сероводород отравиться доходит останавливается сантиметров пробка меняется руки старая свежая слабое испарится отпуска пахнет высохла кран наполнится булькает вытягивать сантехник деталь изгиб стакан каждый'.split())-{'не'}
cl=lambda w: re.sub(r'[^\w]','',w.lower())
CH=[]
for p in J['par']:
    cur=[]
    for w,t in p['words']:
        if cur and (len(' '.join(x for x,_ in cur))+1+len(w)>17 or len(cur)>=3): CH.append(cur); cur=[]
        cur.append((w,t))
        if re.search(r'[.,?!:]$',w): CH.append(cur); cur=[]
    if cur: CH.append(cur)
ends=[c[1][0] if 0 else None for c in []]
CAP=[]
for i,c in enumerate(CH):
    a=o(c[0][1]+.001)-.04; last=c[-1]; e=a+ (last[1]-c[0][1])+max(.45,.085*len(last[0]))+.25
    if i+1<len(CH): e=min(e+.25,o(CH[i+1][0][1]+.001)-.04)
    hit=[cl(w) in KEY for w,_ in c]
    CAP.append((a,e,[(re.sub(r'[.,:]$','',w)+(' ' if j<len(c)-1 else ''),'#ffc233' if hit[j] else '#ffffff') for j,(w,_) in enumerate(c)]))
Wd,Hd=1080,1920; cache={}
def capimg(k):
    if k not in cache:
        P=CAP[k][2]; s=86; w=sum(width(t,s) for t,_ in P); s=int(s*min(1,960/w)); im=Image.new('RGBA',(Wd,200)); text(ImageDraw.Draw(im),Wd/2,130,P,s,11); cache[k]=im
    return cache[k]
# разрезы: подпись ниже, чтобы не закрывать слои
LOW=[(0,7.96),(13.56,44.86),(49.94,59.94),(62,72.44),(75.42,87.2),(88.92,91.2)]
def frame(f,d):
    im=Image.open(f'{d}/f{f:05}.png').convert('RGB').resize((Wd,Hd),Image.LANCZOS); D=ImageDraw.Draw(im); t=f/FPS
    for tx,c,x,y in json.load(open(f'{d}/f{f:05}.json')): text(D,max(190,min(890,x*Wd)),max(150,y*Hd),[(tx,c)],60,9)
    for k,(a,e,_) in enumerate(CAP):
        if a<=t<e:
            g=capimg(k); u=min(1,(t-a)/.12); z=.86+.14*(1-(1-u)**2); low=any(o(p)-.06<=t<(o(q)-.06 if q<100 else 999) for p,q in LOW); y=1560 if low else 1340
            if z<1: g=g.resize((int(Wd*z),int(200*z)),Image.BILINEAR)
            im.paste(g,((Wd-g.width)//2,y-g.height//2),g); break
    return im
if __name__=='__main__':
    d,out=sys.argv[1:3]
    if out.endswith('.jpg'):
        F=[int(x) for x in sys.argv[3].split(',')]; g=Image.new('RGB',(len(F)*364,640)); [g.paste(frame(f,d).resize((360,640)),(i*364,0)) for i,f in enumerate(F)]; g.save(out,quality=90); sys.exit()
    a,b=(int(x) for x in sys.argv[3:5]) if len(sys.argv)>4 else (0,N)
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{Wd}x{Hd}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-g','48','-threads','2',out],stdin=subprocess.PIPE)
    for f in range(a,b): p.stdin.write(frame(f,d).tobytes())
    p.stdin.close(); sys.exit(p.wait())
