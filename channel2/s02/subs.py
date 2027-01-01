"""Субтитры 1–3 слова → subs.ass + ключевые слова жёлтым; надписи места/финала — overlay"""
import json,re
J=json.load(open('timing.json'));K=set('семь ганс думать обман хозяина психолог обзор исчезает девяти десяти два тридцати людьми напряжён наклонён голова поднимается видит останавливается подсказывали знали людей лучше мелочь подпишись'.split())
f=lambda x:'%d:%02d:%05.2f'%(x//3600,x%3600//60,x%60);O=[]
num={}
for l in J['lines']:
    tx=l['text']
    for a,b in num.items():
        if tx.startswith(a):pre=len(a)
    W=[w for w in tx.split() if w!='—'];C=[];c=[]
    BAD=set('и а не на у к в он ему его их весь всё без из для через два но которые'.split())
    for i,w in enumerate(W):
        c.append(w);n=' '.join(c);nx=W[i+1] if i+1<len(W) else ''
        if w[-1] in ',.:' or (w.lower() not in BAD and (len(c)>=3 or len(n)+len(nx)>=17)):C.append(c);c=[]
    if c:C.append(c)
    # вес времени: символы + пауза на знаках
    wt=[len(' '.join(c))+1+(3.5 if c[-1][-1] in '.:' else 1.5 if c[-1][-1]==',' else 0) for c in C];S=sum(wt)-(3.5);t=l['start'];d=l['end']-l['start']
    for c,q in zip(C,wt):
        e=min(l['end'],t+d*q/S);s=' '.join(('{\\c&H45C1FF&}%s{\\c&HFFFFFF&}'%w if re.sub(r'\W','',w).lower() in K else w) for w in c);s=re.sub(r'[.:,](?=\{|$| )','',s)
        O.append((t,e+(.12 if c is C[-1] else 0),s));t=e
H='''[Script Info]
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: S,Rubik Black,100,&H00FFFFFF,&H00FFFFFF,&H00251B0D,&H64000000,0,0,0,0,100,100,0,0,1,7,2,5,60,60,0,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
'''
L={l['id']:l for l in J['lines']}
EX=''.join('Dialogue: 1,%s,%s,S,,0,0,0,,{\\pos(540,%d)\\fs%d\\fad(%d,150)}%s\n'%(f(a),f(b),y,z,i,x) for a,b,y,z,i,x in [
 (0,3.05,230,98,0,'Как конь\\N{\\c&H45C1FF&}решал примеры'),(L['03']['start'],L['04']['start']-.1,300,110,150,'{\\c&H45C1FF&}Берлин\\N{\\c&HFFFFFF&}1904'),
 (L['22']['start']-.05,J['total'],330,150,120,'{\\c&H45C1FF&}Подпишись')]+[(3.40+.345*i,3.40+.345*(i+1) if i<6 else 5.84,420,300,0,str(i+1)) for i in range(7)])
O=[o for o in O if 'Подпишись' not in o[2]]
open('subs.ass','w').write(H+''.join('Dialogue: 0,%s,%s,S,,0,0,0,,{\\pos(540,1330)\\fscx88\\fscy88\\t(0,90,\\fscx100\\fscy100)}%s\n'%(f(a),f(b),s) for a,b,s in O)+EX)
print(len(O));print(' | '.join(re.sub(r'\{.*?\}','',s) for _,_,s in O))
