#!/usr/bin/env python3
"""Склеить SRT серий в один фильм: merge_srt.py out.srt offset1:a.srt offset2:b.srt ..."""
import re, sys
def p(t): h,m,s=t.replace(',', '.').split(':'); return int(h)*3600+int(m)*60+float(s)
def f(x): ms=round(x*1000); return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"
out=[]; 
for arg in sys.argv[2:]:
    off,fn=arg.split(':',1); off=float(off)
    for b in open(fn,encoding='utf-8').read().strip().split('\n\n'):
        L=b.split('\n'); a,z=L[1].split(' --> ')
        out.append((p(a)+off,p(z)+off,'\n'.join(L[2:])))
with open(sys.argv[1],'w',encoding='utf-8') as w:
    for i,(a,z,t) in enumerate(out,1): w.write(f"{i}\n{f(a)} --> {f(z)}\n{t}\n\n")
print(len(out),'cues')
