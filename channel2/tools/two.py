import glob,sys
from PIL import Image,ImageDraw
d=sys.argv[1];F=sorted(glob.glob(d+'/*.jpg'));c=int(sys.argv[2]) if len(sys.argv)>2 else 8;n=c*2
for k in range((len(F)+n-1)//n):
    g=Image.new('RGB',(c*225,800))
    for i,f in enumerate(F[k*n:k*n+n]):
        im=Image.open(f).convert('RGB').resize((225,400));ImageDraw.Draw(im).text((4,4),f.split('/')[-1],fill='yellow',stroke_width=2,stroke_fill='black');g.paste(im,(i%c*225,i//c*400))
    g.save(f'{d}_{k}.png')
