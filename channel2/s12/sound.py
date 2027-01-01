"""Звук ролика (свои звуки и музыка)"""
import sys;sys.path.insert(0,"../engine")
from snd import *

# в паузах 48.74 / 49.56 / 50.34 — удары сердца; перед ними тишина
pd([45,52,60],0,5.2,.34);arp(.1,5.1,[MI[0],MI[1]],.40,.08);pd([48,55,64],5.3,9.9,.34);arp(5.4,9.8,[UP[0],UP[2]],.36,.09);sw(9.95,12.5,[UP[3],UP[1]],.34,.09)
pd([45,51,57],12.6,19.7,.32);arp(12.7,19.6,[MI[0],MI[3]],.42,.07);pd([44,51,56],19.8,23.0,.30);pd([41,48,56],23.1,28.5,.32);arp(23.2,28.4,[MI[1],MI[3]],.38,.08)
pd([45,51,58],28.6,31.9,.32);puls(28.6,31.8,45,.45,.20);pd([48,55,64],32.0,43.3,.34);arp(32.1,43.2,[UP[0],UP[1],UP[2],UP[3]],.28,.11)
pd([53,60,65],43.4,45.4,.28);arp(43.4,45.4,[UP[3]],.21,.09);pd([48,55,64],45.5,47.6,.36);arp(45.5,47.6,[UP[0],UP[1]],.24,.12)
pd([48,55,64],50.9,57.1,.36);arp(50.9,57.0,[UP[0],UP[1],UP[3],UP[0]],.24,.13);puls(50.9,57,48,.42,.14);pd([45,52,60],57.2,59,.28);sw(59.1,61,[UP[0],UP[1]],.30,.11);[add(mus,pluck(n(m)),61.0+.05*i,.18) for i,m in enumerate((60,64,67,72))]
lay(wind(5.2),0,.045,.1,.3);[add(fx,icy(),x,.05) for x in(.2,.6,1.1,1.6,2.5,3.0,4.0,4.6)];lay(wind(2.3),5.2,.06,.2,.2);lay(lp(nz(2.45),260),7.46,.05,.1,.15)
[add(fx,drip(500+80*i),7.7+.27*i,.10) for i in range(8)];[add(fx,step(),x,.18) for x in(10.45,11.02)];[add(fx,paper(),11.15+.11*i,.05) for i in range(13)]
lay(wind(5.5),12.7,.05,.3,.3);[add(fx,icy(),12.9+.20*i,.02+.0035*i) for i in range(26)];[add(fx,breath(.5,i%2==0),18.25+.5*i,.20-.07*i) for i in range(2)]
for a_,g in((19.77,.7),(20.27,.6),(20.97,.5)):add(fx,beat(50),a_,g)
lay(wind(1.3),21.6,.03,.3,.4);[add(fx,icy(),23.1+.085*i,.05) for i in range(34)];[add(fx,knock(),x,.55) for x in(26.89,27.34,27.79)]
[add(fx,icy(),28.8+.10*i,.08) for i in range(13)];add(fx,pop(),29.6,.10);[add(fx,clink(1100+70*i),32.0+.05*i,.05) for i in range(14)];[add(fx,beat(54),33.28+x,.35) for x in(.2,1.3,2.5,3.8)]
[add(fx,clink(2600+900*R.random()),34.8+.09*i,.018) for i in range(28)];[add(fx,drip(900+400*R.random()),37.55+.12*i,.05) for i in range(17)];[add(fx,icy(),40.2+.12*i,.045) for i in range(18)];add(fx,chime(),42.2,.05)
lay(wind(2.2),43.26,.06,.1,.2);[add(fx,whoosh(.35),43.3+.74*i,.06) for i in range(3)];[add(fx,drip(800+600*R.random()),45.5+.14*i,.10) for i in range(15)]
[add(fx,tone(f,.10,.01,6,(1,.1)),x,.05) for f,x in((2600,46.0),(3100,46.14),(2800,46.28),(2600,47.0),(3300,47.12))]
for a_ in(48.74,49.56,50.34):add(fx,beat(50),a_,1.5)
[add(fx,beat(56),50.96+.42*i,.55) for i in range(5)];add(fx,breath(1.0),52.9,.45);add(fx,breath(.6,False),53.95,.25);[add(fx,step()[:int(.06*sr)],x,.12) for x in(54.1,54.3,54.5)]
add(fx,whoosh(.4),55.68,.12);add(fx,soft(),56.22,.9);add(fx,whoosh(.35),56.45,.10);add(fx,soft(),56.9,.9)
def croak():q=np.arange(int(.32*sr))/sr;return (np.sin(2*np.pi*310*q)+.6*np.sin(2*np.pi*620*q))*(np.sin(2*np.pi*34*q)>-.2)*np.hanning(len(q))
add(fx,croak(),55.55,.05);add(fx,croak(),56.75,.05);lay(wind(2.8),57.14,.05,.1,.05);[add(fx,icy(),57.3+.3*i,.05) for i in range(5)];add(fx,squish(),59.85,.15);add(fx,click(),59.98,.5);add(fx,hit(),59.98,.18);add(fx,chime(),60.05,.05);add(fx,croak(),61.72,.07)
finish()
