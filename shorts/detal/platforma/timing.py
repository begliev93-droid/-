# Часы ролика: время записи T → время видео o(T) с добавленными паузами между абзацами
import json,os,bisect
HERE=os.path.dirname(os.path.abspath(__file__)); J=json.load(open(HERE+'/audio/words.json')); FPS=24
HEAD=.15; ADD=.55; TAIL=2.0
CUTS=[]
for p in J['par'][1:]:
    g=min(J['gaps'],key=lambda g:abs(g[1]-p['t0'])); CUTS.append((g[0]+g[1])/2)
def o(T): return HEAD+T+ADD*bisect.bisect_right(CUTS,T)
DUR=J['dur']+HEAD+ADD*len(CUTS)+TAIL; N=int(DUR*FPS)
if __name__=='__main__': print(DUR,N,CUTS)
