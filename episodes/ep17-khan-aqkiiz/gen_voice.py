# ep17 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ (ep16 тәсілі):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','АҚЖОЛ':'akzhol','АНАСЫ':'ana','КЕРЕЙ':'kerey','ЖӘНІБЕК':'zhanibek','АСАН ҚАЙҒЫ':'asan',
     'ЖОЛБАСШЫ':'zholbasshy','ТӨЛЕУ':'toleu','ҚАРАБАЙ':'qarabai','ЖАНБАЙ':'zhanbai','БЕКБОЛАТ':'bekbolat','САЛЫҚШЫ':'salyqshy'}
VD = {  # голос: (кейіпкер, сипаттама, EN)
 'narrator':('Нарратор','ep12–16-дағымен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'akzhol':('Ақжол, ≈25–31','ep14–16-дағы ДАУЫС, бірақ ЕСЕЙГЕН: 1468 жылы 30-дағы ер адам — салмақтырақ, төменірек; ашу мен кешірім арасында','Same voice as before but matured: man about 30, a bit lower and steadier; angry and torn at first, then forgiving and warm.'),
 'ana':('Анасы, ≈54','ep14–16-дағы ДАУЫС, бірақ сәл егде: жұмсақ, байсалды, дана','Kazakh mother now about 54, same soft warm voice slightly older, calm and wise.'),
 'kerey':('Керей','ep14–16-дағымен БІРДЕЙ: сабырлы, әділ, кеңесте нық; ақ киізде — салтанатты','Wise elder sultan, calm low baritone, just and firm; solemn when proclaimed khan.'),
 'zhanibek':('Жәнібек, 37','ep14–16-дағымен БІРДЕЙ: жігерлі, нық','Bold sultan, energetic baritone, decisive and generous.'),
 'asan':('Асан қайғы, 70','ep14–16-дағымен БІРДЕЙ: баяу, терең','Old bard-philosopher, slow deep raspy voice.'),
 'zholbasshy':('Жолбасшы қарт','ep15–16-дағымен БІРДЕЙ: қырылдаған, асықпайтын, әзілқой','Old guide, dry raspy unhurried voice, kind humor.'),
 'toleu':('Төлеу, ≈12–18','ЕСЕЙДІ: енді кішкентай бала емес — жасөспірім/бозбала (1462: 12, 1468: 18), даусы сынған, әлі де әзілқой','Teenage boy growing into a young man (about 16), voice already broken, cheerful joker; kind with the little girl, funny at the end.'),
 'qarabai':('Қарабай, 52','ep15–16-дағымен БІРДЕЙ: жуан, қатқыл, қызба, ақкөңіл','Stout elder, thick gruff booming voice, hot-tempered but kind.'),
 'zhanbai':('Жанбай, 47','ep15–16-дағымен БІРДЕЙ: жіңішке, өткір','Thin elder, sharp higher voice, reasonable.'),
 'bekbolat':('Бекболат, ≈25','ep16-дағы ДАУЫС, сәл есейген (Ақжолдан бөлек); басында ентігіп хабар әкеледі','Young man about 25 (different from Akzhol), out of breath with urgent news, then sad.'),
 'salyqshy':('Салықшы, 45','ep14-тегі салықшы, бірақ ЕНДІ сынық, әлсіз, ұялған; соңында жылайды','Former tax collector, 45, once harsh; now broken, weak, ashamed, voice trembling, cries at the end.'),
}
def find(prefix):
    for i,(v,t,_) in enumerate(L,1):
        if t.startswith(prefix): return f'{i:03d}'
    raise SystemExit('жоқ: '+prefix)
E = [ # (якорь-мәтін, after/before, голос, тег, мәтін, сипат)
 ('Е, балам. Хан болу','before','ЖОЛБАСШЫ','[soft chuckle]','Һе-һе...','жылы күлкі'),
 ('Ешкімге! Моғолдың','before','ҚАРАБАЙ','[scoffs]','Пф!','менсінбей'),
 ('Жоқ, Керей үлкен','before','ЖАНБАЙ','[annoyed tsk]','Тц!','наразы'),
 ('Жәнібек, сенсіз','after','ЖӘНІБЕК','[warm laugh]','Ха-ха...','жылы күлкі'),
 ('Ал, ағайын! Бір, екі','after','ҚАРАБАЙ','[effort grunt]','Ыһ-һ!','күшеніп көтеру'),
 ('Халқым! Сендер мені','before','ЖӘНІБЕК','[proud laugh]','Ха-ха! Хан Керей!','мақтанышпен'),
 ('Хан ием! Әбілқайыр','before','БЕКБОЛАТ','[out of breath]','Һа... һа...','ентігіп'),
 ('Міне, кек алатын','after','ҚАРАБАЙ','[fierce laugh]','Һа-ха!','кекті күлкі'),
 ('Ақжол, ашумен атқа','before','АНАСЫ','[worried sigh]','Ех...','уайымды күрсіну'),
 ('Сен... Сен бе?','before','АҚЖОЛ','[sharp angry breath]','Һ!','ашумен дем тарту'),
 ('Менмін, балам','after','САЛЫҚШЫ','[ashamed sigh]','Ех...','ұялып күрсіну'),
 ('Қарындасым, ал','after','ТӨЛЕУ','[shy giggle]','Хи-хи...','ұялып күлу'),
 ('Ал... Нан ал','before','АҚЖОЛ','[shaky exhale]','Уф...','дірілдеп дем шығару'),
 ('Сенің әкең Сығанақта','after','САЛЫҚШЫ','[crying]','Ыһ... рахмет, балам.','жылап'),
 ('Ол жат емес!','after','ТӨЛЕУ','[proud giggle]','Хе-хе!','мақтанып күлу'),
 ('Себебі сен бүгін','after','АҚЖОЛ','[tearful smile]','Иә, апа...','көзі жасаурап'),
 ('Мен де ханмын!','after','ТӨЛЕУ','[yelps, falling]','Ойбай-ай!','шыңғырып құлау'),
 ('Мен де ханмын!','after','ҚАРАБАЙ','[laughing]','Ха-ха! Ұшқыр хан екенсің!','күліп'),
]
os.chdir(os.path.dirname(os.path.abspath(__file__)))
V='voice'; shutil.rmtree(f'{V}/by_voice', ignore_errors=True); os.makedirs(f'{V}/by_voice'); os.makedirs('audio', exist_ok=True)
emo={}; anch={}
for k,(anc,ba,v,tag,txt,sip) in enumerate(E,1):
    eid=f'E{k:02d}'; a=find(anc); emo[eid]={ba:a,'voice':v,'text':txt}; anch.setdefault((a,ba),[]).append((eid,v,tag,txt,sip))
json.dump(emo,open('audio/emo.json','w'),ensure_ascii=False,indent=1)
seq=[]
for i,(v,t,_) in enumerate(L,1):
    n=f'{i:03d}'
    seq+=[(e,ev,f'{tag} {txt}') for e,ev,tag,txt,_ in anch.get((n,'before'),[])]
    seq.append((n,v,t))
    seq+=[(e,ev,f'{tag} {txt}') for e,ev,tag,txt,_ in anch.get((n,'after'),[])]
byv={}
for i,v,t in seq: byv.setdefault(K[v],[]).append((i,t))
order=list(dict.fromkeys(K[v] for _,v,_ in seq))
tsv=['файл\tрет\tid\tмәтін']; rows=[]
for nn,k in enumerate(order,1):
    fn=f'{nn:02d}_{k}'; it=byv[k]
    open(f'{V}/by_voice/{fn}.txt','w',encoding='utf-8').write('\n\n'.join(t for _,t in it)+'\n')
    tsv+=[f'{fn}.mp3\t{j}\t{i}\t{t}' for j,(i,t) in enumerate(it,1)]
    ne=sum(1 for i,_ in it if i.startswith('E')); c,s,en=VD[k]
    rows.append(f'| `{fn}.txt` → `{fn}.mp3` | {c} | {s} | {len(it)-ne} + {ne} эмоция |')
open(f'{V}/order.tsv','w',encoding='utf-8').write('\n'.join(tsv)+'\n')
R=f'''# Озвучка: «Қазақ хандығы. 4-бөлім: Ақ киіз» (ep17)
ЖАҢА ТӘСІЛ: әр кейіпкерге — БІР файл, БІР mp3.
- `by_voice/` ішіндегі әр `.txt` файлдың мәтінін генераторға тұтас қой → бір mp3 етіп сақта, аты бірдей (`03_toleu.txt` → `03_toleu.mp3`).
- Файлда тек сөздер бар. Репликалардың арасы — бос жол. Генераторда «абзац арасындағы пауза» болса, 1–1.5 с қой. Болмаса да жарайды: мен әр сөзді ASR-мен тауып, өзім бөлемін.
- Жақша ішіндегі ағылшын тегтер (`[happy laugh]` т.б.) — эмоция нұсқаулары, оқылмайды (ElevenLabs v3 түсінеді). Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Бір файлда әртүрлі көңіл-күй бар (ашу → күлкі) — жолдың мағынасына қарай оқылсын.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Жыл өткен сайын кейіпкерлер есейеді (1456 → 1468): Ақжол ≈30, Төлеу бозбала ≈16–18, Анасы ≈54. Дауыстар таныс болсын, бірақ жасқа сай.
- Сабақтар («Бірінші сабақ...» — «Оныншы сабақ...») — баяу, жылы, салмақты.
- Нарратордың 1–2 абзацы мен «Ал сен ше?..» — көрерменге тікелей «сен» деп; «Әңгіме ұнаса...» — жылы шақыру; соңғы абзац (Төлеу ақ киізде) — әзіл, жымиып.
- Сандар сөзбен жазылған («бір мың төрт жүз алпыс екінші / бесінші / сегізінші», «сегіз жүз жетпісінші», «екі жүз мың», «он жеті») — солай оқылсын.
- Екпінді тексер: «Әбілқайыр», «Шайх-Хайдар», «Мұхаммед Шайбани», «Есен-Бұға», «Қозыбасы», «Құйыршық», «Тарих-и Рашиди», «Сығанақ, Сауран, Созақ, Отырар», «бауырсақ».
- Эмоция дыбысы мен келесі реплика арасында кішкене үзіліс болса, бөлу оңай болады.
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар («Хан Керей!» ұранын тек Жәнібек айтады).
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep17_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep17_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep17_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep17_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(E), 'эмоция')
