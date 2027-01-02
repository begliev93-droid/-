# звуки ролика 8
def clack(f=1300): t=T(.09); return (np.sin(2*np.pi*f*t)+.6*np.sin(2*np.pi*f*1.71*t))*np.exp(-t*60)+.35*rng.normal(size=len(t))*np.exp(-t*180)
def scratch(d): x=rng.normal(size=int(d*SR)); return band(x,2200,7000)*(.25+.75*np.abs(np.sin(2*np.pi*2.2*T(d))))*env(d,.05,.1)
def gnaw():
    y=np.zeros(int(.3*SR))
    for q in(0,.09,.17): k=clack(rng.uniform(900,1200)); p=int(q*SR); y[p:p+len(k)]+=k[:len(y)-p]
    return y
def siren(d): t=T(d); f=620+230*np.sign(np.sin(2*np.pi*1.1*t)); ph=2*np.pi*np.cumsum(f)/SR; return (np.sin(ph)+.3*np.sin(2*ph))*env(d,.4,.6)
put(.15,whoosh(1.6),.06); put(o(1.5),plip(500),.07); put(o(2.4),ding(700),.06); put(o(3.3),whoosh(.4),.05); put(o(4.0),plip(760),.06); put(o(6.25),knock(),.16); put(o(6.4),knock(),.13)
put(o(8.4),whoosh(.5),.05); put(o(11.45),ding(740),.06); put(o(13.2),ding(880),.06); put(o(15.5),brushy(1.2),.07); put(o(16.8),clack(),.08)
put(o(18.7),scratch(2.7),.08); put(o(21.5),hiss(4.0),.05)
for i in range(7): put(o(21.8)+i*.5,plip(rng.uniform(700,1000)),.05)
put(o(26.0),tape(.8),.10); put(o(26.8),thud(160),.08); put(o(28.3),rise(1.2),.045); put(o(29.4),thud(70),.10)
put(o(30.4),scratch(4.3),.07); put(o(33.9),ding(330),.07)
for t in (36.2,37.4,38.3,39.2,39.9): put(o(t),gnaw(),.12)
put(o(40.6),plip(420),.09); put(o(41.2),whoosh(.3),.05); put(o(41.9),ding(440),.06)
put(o(42.9),hiss(3.7),.055); put(o(46.6),whoosh(.5),.08); put(o(47.1),thud(85),.20); put(o(47.6),clack(600),.08); put(o(51.25),ding(300),.09)
put(o(53.5),whoosh(.4),.05); put(o(55.0),whoosh(.35),.07); put(o(55.3),thud(85),.18); put(o(57.5),hiss(5.8),.075); put(o(58.8),ding(820),.06)
put(o(60.8),siren(2.9),.045); put(o(60.8),engine(2.6),.06)
put(o(63.5),whoosh(.4),.06); put(o(65.3),brushy(.5),.06); put(o(66.85),thud(75),.26); put(o(66.87),knock(),.14)
for i in range(3): put(o(68.9+i*.5)+.42,clack(1100-120*i),.16); put(o(68.9+i*.5)+.44,thud(150),.08)
put(o(70.1),ding(700),.05); put(o(74.5),whoosh(.9),.06)
for i in range(4): put(o(75.6)+i*.63,thud(115),.13)
put(o(76.5),ding(820),.05); put(o(78.75),whoosh(.5),.05); put(o(79.4),ding(990),.05)
put(o(81.5),ding(330),.07); put(o(83.6),whoosh(1.0),.06); put(o(84.8),thud(120),.13); put(o(85.0),ding(820),.05)
put(o(85.65),whoosh(.5),.07)
for i in range(3):
    for z in(0,.12): put(o(88.3)+i*1.2+z,ding(1040),.055)
put(o(92.6),whoosh(.5),.05); put(o(93.3),clack(),.12); put(o(93.35),ding(740),.05); put(o(95.85),clack(1500),.20); put(o(95.87),thud(140),.10); put(o(96.9),ding(660),.07); put(o(96.9)+.16,ding(990),.06)
