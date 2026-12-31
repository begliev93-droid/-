// Графика канала «Странная деталь»: node make.js
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const F=n=>'data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,'../../video/public/fonts',n)).toString('base64');
const C={bg:'#12343B',dk:'#0D272D',mid:'#1D4A53',cream:'#F6EBD3',hot:'#FF5A36',sun:'#FFC145'};
const css=`@font-face{font-family:R;font-weight:900;src:url(${F('rubik-cyrillic-900-normal.woff2')});unicode-range:U+0400-04FF}
@font-face{font-family:R;font-weight:900;src:url(${F('rubik-latin-900-normal.woff2')});unicode-range:U+0000-00FF,U+2010-2030}
@font-face{font-family:R;font-weight:800;src:url(${F('rubik-cyrillic-800-normal.woff2')});unicode-range:U+0400-04FF}
@font-face{font-family:R;font-weight:800;src:url(${F('rubik-latin-800-normal.woff2')});unicode-range:U+0000-00FF,U+2010-2030}
*{margin:0;box-sizing:border-box}body{font-family:R;font-weight:900;overflow:hidden}svg{position:absolute;left:0;top:0}`;
// шестерня из n зубцов, зубец odd — «странная деталь» (круглый, другого цвета)
function gear(x,y,r,n,col,hole,odd=-1,rot=0){let s=`<g transform="translate(${x} ${y}) rotate(${rot})">`;
 const w=2*Math.PI*r/n*.52,h=r*.3;
 for(let i=0;i<n;i++){const a=360/n*i;if(i===odd)continue;
  s+=`<path transform="rotate(${a})" d="M${-w*.62} ${-r*.9}L${-w*.42} ${-r-h}H${w*.42}L${w*.62} ${-r*.9}Z" fill="${col}" stroke="${col}" stroke-width="${r*.05}" stroke-linejoin="round"/>`}
 s+=`<circle r="${r}" fill="${col}"/><circle r="${r*.44}" fill="${hole}"/>`;
 if(odd>=0)s+=`<g transform="rotate(${360/n*odd})"><circle cy="${-r*1.16}" r="${w*.82}" fill="${C.hot}" stroke="${hole}" stroke-width="${r*.09}"/></g>`;
 return s+'</g>'}
const svg=(w,h,b)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
const obj={
choco:`<g transform="translate(540 1130) rotate(-10)"><rect x="-230" y="-330" width="460" height="560" rx="26" fill="#6B3A22"/>${[0,1,2].map(r=>[0,1].map(c=>`<rect x="${-205+c*212}" y="${-305+r*165}" width="198" height="148" rx="16" fill="#8A4E2E"/><rect x="${-190+c*212}" y="${-292+r*165}" width="168" height="26" rx="13" fill="#A76640"/>`).join('')).join('')}
<path d="M-230 170 C-230 250 -215 330 -180 330 C-145 330 -150 262 -115 262 C-75 262 -92 430 -45 430 C0 430 -12 290 35 290 C78 290 62 372 105 372 C145 372 135 270 165 270 C200 270 230 280 230 170Z" fill="#6B3A22"/><rect x="-250" y="-350" width="500" height="150" rx="14" fill="${C.sun}"/><path d="M-250 -205l31 26 31-26 31 26 31-26 32 26 31-26 31 26 31-26 32 26 31-26 31 26 31-26 32 26 31-26 32 26 31-26V-230H-250Z" fill="${C.sun}"/></g>`,
mirror:`<g transform="translate(540 1140) rotate(14)"><rect x="-38" y="250" width="76" height="330" rx="36" fill="${C.hot}"/><ellipse rx="285" ry="315" cy="-40" fill="${C.sun}"/><ellipse rx="240" ry="270" cy="-40" fill="#BFE3E4"/><g transform="rotate(-14 0 -40)"><circle cy="-20" r="125" fill="#E9B58E"/><path d="M-138 -40Q-138 -165 0 -165T138 -40V-20H-138Z" fill="#F3F6F2"/><rect x="-120" y="0" width="240" height="112" rx="42" fill="#9CCFC6"/><path d="M-85 -28q28 -18 56 0M29 -28q28 -18 56 0" stroke="#2B1D18" stroke-width="13" fill="none" stroke-linecap="round" transform="translate(0 12)"/><circle cx="-54" cy="-3" r="13" fill="#2B1D18"/><circle cx="54" cy="-3" r="13" fill="#2B1D18"/></g><path d="M-170 -190L-60 -285" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".8"/></g>`,
board:`<g transform="translate(540 1110)"><rect x="-370" y="-300" width="740" height="440" rx="20" fill="#A8683A"/><rect x="-340" y="-270" width="680" height="380" rx="8" fill="#23423A"/><text x="0" y="-22" text-anchor="middle" font-size="210" fill="${C.cream}">3+4</text>
${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${-330+i*110} ${270+(i%2)*46}) scale(.8)"><path d="M-46 44Q-66 -52 0 -56T46 44" fill="none" stroke="${i==6?C.hot:C.sun}" stroke-width="28" stroke-linecap="round"/></g>`).join('')}</g>`};
const cover=(o,l)=>svg(1080,1920,`<rect width="1080" height="1920" fill="${C.bg}"/><circle cx="540" cy="1120" r="620" fill="${C.mid}"/>${obj[o]}`)+
`<div style="position:absolute;left:70px;right:70px;top:230px;text-align:center;font-size:112px;line-height:1.06;color:${C.cream}">${l}</div>`+svg(1080,1920,gear(540,150,38,8,C.cream,C.bg,1));
const H=t=>`<span style="color:${C.sun}">${t}</span>`;
const mark=(hole)=>gear(400,412,205,8,C.cream,hole,1);
const J=[
['avatar_800',800,800,svg(800,800,`<rect width="800" height="800" fill="${C.bg}"/>`+mark(C.bg))],
['logo_transparent',800,800,svg(800,800,`<defs><mask id="m"><rect width="800" height="800" fill="#fff"/><circle cx="400" cy="412" r="90" fill="#000"/></mask></defs><g mask="url(#m)">${mark(C.cream)}</g>`),1],
['watermark_150',150,150,`<svg width="150" height="150" viewBox="100 100 600 600">${mark(C.bg)}</svg>`,1],
['banner_2560x1440',2560,1440,svg(2560,1440,`<rect width="2560" height="1440" fill="${C.bg}"/>`+gear(250,300,300,14,C.mid,C.bg,-1,4)+gear(700,1330,330,16,C.mid,C.bg,-1,6)+gear(2330,1160,330,14,C.mid,C.bg,13,0)+gear(1830,130,250,12,C.mid,C.bg,-1,9)+gear(1190,1390,130,10,C.mid,C.bg)+gear(1120,60,170,10,C.mid,C.bg,-1,8)+gear(2440,300,130,10,C.mid,C.bg,-1,5)+gear(150,1010,150,10,C.mid,C.bg,-1,3)
+`<rect x="640" y="535" width="1280" height="370" rx="40" fill="${C.bg}"/>`+gear(815,730,98,8,C.cream,C.bg,1))+
`<div style="position:absolute;left:990px;top:566px;font-size:122px;line-height:.98;color:${C.cream}">СТРАННАЯ<br>ДЕТАЛЬ</div><div style="position:absolute;left:994px;top:826px;font-size:35px;font-weight:800;color:${C.sun}">Правдивые истории, где всё решила мелочь</div>`],
['cover_01_microwave',1080,1920,cover('choco',`Почему<br>в&nbsp;кармане<br>${H('растаял шоколад')}`)],
['cover_02_rogozov',1080,1920,cover('mirror',`Зачем хирург<br>оперировал<br>${H('у&nbsp;зеркала')}`)],
['cover_03_hans',1080,1920,cover('board',`Как конь<br>${H('решал примеры')}`)],
['endcard',1080,1920,svg(1080,1920,`<rect width="1080" height="1920" fill="${C.bg}"/>`+gear(540,900,230,8,C.cream,C.bg,1))+`<div style="position:absolute;left:60px;right:60px;top:330px;text-align:center;font-size:100px;line-height:1.08;color:${C.cream}">Всё решила<br>${H('мелочь')}</div><div style="position:absolute;left:190px;width:700px;top:1290px;text-align:center;font-size:72px;padding:34px 0;border-radius:40px;background:${C.hot};color:#fff">Подпишись</div>`]];
(async()=>{const b=await chromium.launch();for(const [n,w,h,body,t] of J){const p=await b.newPage({viewport:{width:w,height:h}});await p.setContent(`<style>${css}</style>${body}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,n+'.png'),omitBackground:!!t});await p.close()}
const p=await b.newPage({viewport:{width:1800,height:1300}});const I=n=>'data:image/png;base64,'+fs.readFileSync(path.join(__dirname,n+'.png')).toString('base64');
await p.setContent(`<body style="margin:0;background:#888;display:flex;flex-wrap:wrap;gap:10px"><img height=560 src="${I('banner_2560x1440')}"><img height=560 src="${I('avatar_800')}"><img width=48 height=48 style="border-radius:50%" src="${I('avatar_800')}"><img height=80 src="${I('watermark_150')}">${['cover_01_microwave','cover_02_rogozov','cover_03_hans','endcard'].map(n=>`<img height=700 src="${I(n)}">`).join('')}`);await p.waitForTimeout(300);await p.screenshot({path:process.argv[2]});await b.close()})();
