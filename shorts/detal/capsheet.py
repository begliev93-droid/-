# лист кадров с подписями: python3 ../capsheet.py <папка> <лист.jpg> <колонок> t1,t2,… (время записи) — рендер в 3 процесса
import sys,os,subprocess; sys.path[:0]=[os.getcwd(),os.path.dirname(os.path.abspath(__file__))]
d,out,c,ts=sys.argv[1:5]; c=int(c); sys.argv=['x']
from timing import o,FPS
F=[int(o(float(t))*FPS) for t in ts.split(',')]; L=','.join(map(str,F))
P=[subprocess.Popen(['python3','anim.py',d,str(p),'3','@'+L],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True) for p in range(3)]
for p in P:
    t=p.communicate()[0]; i=t.find('ERR'); print(t[i:i+900]) if i>=0 else None
import compose as C; from PIL import Image,ImageDraw
g=Image.new('RGB',(c*236,-(-len(F)//c)*420))
for i,f in enumerate(F): im=C.frame(f,d).resize((236,420)); ImageDraw.Draw(im).text((4,4),ts.split(',')[i],fill='yellow'); g.paste(im,(i%c*236,i//c*420))
g.save(out,quality=88)
