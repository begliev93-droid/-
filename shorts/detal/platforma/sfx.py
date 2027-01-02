# звуки ролика 7
def tap(f=900): t=T(.07); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.3*t))*np.exp(-t*70)+.3*rng.normal(size=len(t))*np.exp(-t*160)
def taps(a,d,st=.42,g=.09):
    for i in range(int(d/st)): put(a+i*st,tap(rng.uniform(800,1000)),g)
def steps(a,d,st=.5,g=.06):
    for i in range(int(d/st)): put(a+i*st,thud(rng.uniform(95,120)),g)
def train_(d,a=.5): # гул и стук колёс
    t=T(d); y=band(rng.normal(size=len(t)),60,700)*.8+.25*np.sin(2*np.pi*88*t)
    for q in np.arange(0,d-.3,.62):
        for z in(0,.13): k=thud(140); p=int((q+z)*SR); m=min(len(k),len(y)-p); y[p:p+m]+=k[:m]*.8
    return y*env(d,d*a*.6,d*.3)
def horn(): t=T(1.0); return (np.sin(2*np.pi*370*t)+np.sin(2*np.pi*466*t)+.4*np.sin(2*np.pi*740*t))/2.4*env(1,.06,.35)
put(.2,train_(3.6),.05); put(o(1.0),whoosh(.9),.07); put(o(3.95),train_(3.4),.22); put(o(4.0),horn(),.05); put(o(5.9),whoosh(.9),.10)
put(o(6.5),thud(60),.10); put(o(7.75),whoosh(.5),.07); put(o(8.3),thud(95),.16); put(o(8.35),tap(500),.1)
for i in range(3): put(o(10)+i*.63,thud(120),.07)
put(o(12.2),ding(620),.045); put(o(15.9),thud(95),.13); taps(o(16.1),1.5,.16,.10)
put(o(18.1),plip(700),.08); put(o(18.6),plip(880),.08); put(o(19.5),ding(700),.05); steps(o(21.15),.8,.4); put(o(22.0),tap(600),.16); put(o(22.05),ding(330),.10)
for t in (24.25,25.15,26.0): put(o(t),plip(620),.10); put(o(t)+.1,tap(700),.07)
put(o(27.1),whoosh(.4),.06); put(o(28.3),rise(1.8),.03); put(o(29.6),ding(880),.06); steps(o(30.4),2.3,.45); taps(o(30.5),2.2); put(o(32.85),brushy(2.5),.09)
put(o(35.7),whoosh(.9),.05); steps(o(38.9),2.0,.42); taps(o(39),2.0); put(o(41.05),ding(500),.07); put(o(43.1),whoosh(.5),.05); steps(o(44),1.4,.42); taps(o(44),1.4); put(o(45.5),ding(330),.09)
put(o(48.2),train_(4.5),.05); put(o(53.5),whoosh(1.1),.08); put(o(55.9),ding(880),.06)
for i in range(4): put(o(58.5)+i*.55,knock(),.06)
put(o(59.7),ding(620),.04); steps(o(60.85),.8,.35); taps(o(60.9),.7,.35)
for i in range(6): put(o(63.0+i*.3)+.22,ding(1500+60*i),.05); put(o(63.0+i*.3)+.22,tap(1400),.06)
put(o(65.4),ding(520),.05)
for i in range(7): put(o(66.0+i*.53),thud(130),.09)
steps(o(67.9),2.3,.45,.04); taps(o(67.9),2.3)
put(o(70.95),ding(300),.07); steps(o(73.7),3.3,.48); taps(o(73.75),3.1); put(o(77.12),thud(170),.20); put(o(77.14),ding(420),.12); put(o(78.5),brushy(.6),.08); put(o(79.0),thud(100),.15); put(o(79.15),ding(820),.06)
put(o(81.0),thud(150),.12); put(o(81.05),crackle(.2),.08); put(o(82.5),thud(110),.14); steps(o(81.9),2.2,.45,.04); taps(o(82),2.1); put(o(84.22),knock(),.22); put(o(84.3),ding(330),.06)
put(o(86.75),pour(1.1),.09); put(o(87.9),ding(880),.06); steps(o(87.9),1.2,.42); taps(o(87.9),1.2)
put(o(91.5),horn(),.04); put(o(91.6),train_(4.0),.22); put(o(92.3),whoosh(1.4),.08); put(o(94.1),ding(700),.05)
put(o(96.3),whoosh(.6),.05); put(o(97.2),ding(620),.05); taps(o(98.4),1.1,.3); put(o(98.4),hiss(1.1),.05); put(o(99.6),tap(600),.15); put(o(100.4),hiss(.8),.06); put(o(101.5),ding(660),.07); put(o(101.5)+.16,ding(990),.06)
