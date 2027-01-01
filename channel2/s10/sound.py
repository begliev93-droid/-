"""Звук ролика (свои звуки и музыка)"""
import sys;sys.path.insert(0,"../engine")
from snd import *

# космос: низкий гул, дыхание в шлеме
pd([45,52,57],0,4.8,.34);puls(2.3,4.7,45,.55,.18);pd([48,55,64],4.9,12.2,.34);arp(5.0,12.1,[UP[0],UP[2],UP[3],UP[1]],.36,.09);pd([45,52,60],12.3,16.8,.28);arp(12.4,16.0,[MI[0]],.42,.07)
pd([45,51,57],16.9,23.2,.32);puls(17.0,23.0,45,.60,.20);pd([44,51,56],23.2,28.4,.30);puls(23.3,28.3,44,.48,.22);pd([45,51,58],28.5,31.2,.32);puls(28.6,31.2,45,.32,.24)
pd([41,48,56],31.3,37.2,.30);arp(33.4,37.0,[MI[1],MI[3]],.38,.08);pd([44,50,56],37.3,42.0,.32);puls(37.4,42.0,44,.42,.22);pd([45,52,57],42.1,47.3,.30);puls(44.0,47.2,45,.50,.18)
pd([41,48,53],47.4,53.1,.28);puls(47.4,53.0,45,.25,.24);arp(50.4,53.0,[MI[1],MI[2]],.20,.09)
pd([48,55,64],53.2,57.8,.36);arp(53.2,57.7,[UP[0],UP[1],UP[3]],.26,.12);pd([53,60,65],57.9,60,.28);arp(58,61.6,[UP[3],UP[1]],.30,.10);[add(mus,pluck(n(m)),61.9+.05*i,.18) for i,m in enumerate((60,64,67,72))]
lay(rumble(63),0,.03,.5,.6)
x=.2;i=0
while x<53:
    fast=16.9<x<53;d=.75 if fast else 1.3;add(fx,breath(d,i%2==0),x,.16 if fast else .11);x+=d*(1.25 if fast else 1.5);i+=1
add(fx,knock()*.5+soft()[:int(.22*sr)][:len(knock())]*0 if 0 else knock(),3.3,.16);add(fx,soft(),3.9,.6);add(fx,soft(),4.4,.6)
add(fx,whoosh(.8),7.2,.05);add(fx,creak(),13.3,.05);[add(fx,tick(1900),x,.05) for x in np.arange(14.6,16.8,.5)]
[add(fx,beep(880,.12),x,.07) for x in(18.0,18.5)];[add(fx,creak(),x,.11) for x in(20.9,21.4,21.9,22.4)];lay(spool(2.0,60,120,.2),21.0,.03,.3,.3)
add(fx,squish(),23.9,.25);add(fx,squish(),24.5,.2);add(fx,creak(),25.7,.10);add(fx,creak(),26.3,.10);add(fx,knock(),27.5,.20);add(fx,knock(),28.0,.20)
[add(fx,beep(1250,.10),x,.10) for x in np.arange(28.55,30.1,.30)];add(fx,clink(1800),31.9,.10);lay(hiss(1.1),33.35,.05,.05,.3);lay(hiss(.9),35.6,.03,.1,.3)
add(fx,creak(),37.9,.09);add(fx,knock(),38.6,.16);[add(fx,beat(50),x,.5) for x in(39.7,40.5,41.3)];add(fx,click(),42.5,.25);[add(fx,beat(50),x,.4) for x in(42.9,43.6)]
add(fx,click(),44.3,.3);lay(hiss(3.0),44.35,.075,.04,.6);lay(hiss(1.5),45.6,.03,.3,.5);add(fx,soft(),47.9,.8);add(fx,creak(),48.5,.10);[add(fx,soft(),x,.6) for x in(49.3,49.8,51.9,52.4,52.9)];add(fx,creak(),52.1,.11)
add(fx,whoosh(.5),53.1,.10);add(fx,hit(),54.35,.45);add(fx,clink(620),54.4,.20);add(fx,creak(),54.7,.09);add(fx,chime(),53.3,.05);[add(fx,tick(1900),x,.06) for x in np.arange(55.4,57.7,.25)];add(fx,clink(2300),58.5,.05);add(fx,breath(1.3,False),55.2,.16)
finish()
