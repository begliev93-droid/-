# контрольный лист: python3 sheet.py <папка кадров> <выход.jpg> <колонок> [с] [по]
import sys,glob; from PIL import Image,ImageDraw
d,o,c=sys.argv[1],sys.argv[2],int(sys.argv[3]); F=sorted(glob.glob(d+'/f*.png')); F=F[int(sys.argv[4]):int(sys.argv[5])] if len(sys.argv)>5 else F
W,H=225,400; g=Image.new('RGB',(c*W,-(-len(F)//c)*H))
for i,f in enumerate(F): m=Image.open(f).convert('RGB').resize((W,H)); ImageDraw.Draw(m).text((5,5),f[-9:-4],fill='yellow'); g.paste(m,(i%c*W,i//c*H))
g.save(o,quality=88)
