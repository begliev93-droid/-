"""Общая подпись обложки: finish(raw.png, out.png, шрифт, строка1, строка2)"""
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
def finish(RAW,OUT,FT,A,Bq):
    CR,YE,DK=(255,246,226),(255,193,69),(10,28,33)
    im=Image.open(RAW).convert('RGB').resize((1080,1920),Image.LANCZOS);im=ImageEnhance.Color(im).enhance(1.15);im=ImageEnhance.Contrast(im).enhance(1.06)
    g=Image.new('L',(1,1920));g.putdata([int(150*max(0,min(1,(700-y)/420))) for y in range(1920)]);im.paste(Image.new('RGB',im.size,DK),(0,0),g.resize(im.size));y=200
    for t,c in ((A,CR),(Bq,YE)):
        s=210
        while True:
            f=ImageFont.truetype(FT,s);b=f.getbbox(t)
            if b[2]-b[0]<=940:break
            s-=2
        x=540-(b[2]+b[0])/2;yy=y-b[1];sh=Image.new('L',im.size,0);ImageDraw.Draw(sh).text((x+6,yy+12),t,font=f,fill=210,stroke_width=16);im.paste(DK,(0,0),sh.filter(ImageFilter.GaussianBlur(12)))
        ImageDraw.Draw(im).text((x,yy),t,font=f,fill=c,stroke_width=12,stroke_fill=DK);y+=b[3]-b[1]+46
    im.save(OUT)
