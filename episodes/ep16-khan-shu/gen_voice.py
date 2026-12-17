# ep16 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ (иесінің сұрауы, 2026-12-17):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім (файлдағы рет → реплика id); README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','АҚЖОЛ':'akzhol','АНАСЫ':'ana','КЕРЕЙ':'kerey','ЖӘНІБЕК':'zhanibek','АСАН ҚАЙҒЫ':'asan','ӘБІЛҚАЙЫР':'abulkhair',
     'ЖОЛБАСШЫ':'zholbasshy','ТӨЛЕУ':'toleu','ҚАРАБАЙ':'qarabai','ЖАНБАЙ':'zhanbai','ЕСЕН-БҰҒА':'esenbuga','ҚҰТЛЫҚ':'qutlyq','БЕКБОЛАТ':'bekbolat','ШАБАРМАН':'shabarman'}
VD = {  # голос: (кейіпкер, сипаттама, EN)
 'narrator':('Нарратор','ep12–15-тегімен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'akzhol':('Ақжол, 18','ep14–15-тегімен БІРДЕЙ: шыншыл жас жігіт; бұл серияда ер жеткен, батылырақ','Young man, 18, sincere; brave, disciplined, warm with his mother.'),
 'ana':('Анасы, 40','ep14–15-тегімен БІРДЕЙ: жұмсақ, байсалды','Kazakh mother, 40, soft warm voice, calm and wise.'),
 'kerey':('Керей сұлтан, 50','ep14–15-тегімен БІРДЕЙ: сабырлы, әділ','Wise elder sultan, calm low baritone, just and firm.'),
 'zhanibek':('Жәнібек сұлтан, 35','ep14–15-тегімен БІРДЕЙ: жігерлі, нық','Bold young sultan, energetic baritone, decisive and generous.'),
 'asan':('Асан қайғы, 70','ep14–15-тегімен БІРДЕЙ: баяу, терең','Old bard-philosopher, slow deep raspy voice.'),
 'abulkhair':('Әбілқайыр хан','ep14–15-тегімен БІРДЕЙ: суық, мысқыл','Powerful khan, cold contemptuous deep voice.'),
 'zholbasshy':('Жолбасшы қарт','ep15-тегімен БІРДЕЙ: қырылдаған, асықпайтын, әзілқой','Old guide, dry raspy unhurried voice, kind humor.'),
 'toleu':('Төлеу, 8','ep15-тегімен БІРДЕЙ: кішкентай ұл бала','Little boy, 8, bright lively voice; tearful in 030.'),
 'qarabai':('Қарабай, 50','ep15-тегімен БІРДЕЙ: жуан, қатқыл, қызба, ақкөңіл','Stout elder, thick gruff booming voice, hot-tempered but kind.'),
 'zhanbai':('Жанбай, 45','ep15-тегімен БІРДЕЙ: жіңішке, өткір','Thin elder, sharp higher voice; here worried, then warm.'),
 'esenbuga':('Есен-Бұға хан','ep15-тегімен БІРДЕЙ: салмақты, есепшіл, сәл бөтен екпін','Moghul khan, measured authoritative voice, slight foreign accent.'),
 'qutlyq':('Құтлық, 60 (моғол малшысы)','ЖАҢА: қарт, қатқыл, ашушаң, сәл бөтен екпін; кейін жылы, күлегеш','Old Moghul herder, 60, gruff weathered voice, slight accent; angry first, then friendly and laughing.'),
 'bekbolat':('Бекболат, 18','ЖАҢА: жас жігіт (Ақжолдан бөлек дауыс), алдымен ұялған, кейін қуанышты','Young man, 18 (different from Akzhol), ashamed and quiet first, joyful later.'),
 'shabarman':('Шабарман, 30','ЖАҢА: ентігіп, жарияласын','Messenger, 30, out of breath, loud announcement.'),
}
def find(prefix):
    for i,(v,t,_) in enumerate(L,1):
        if t.startswith(prefix): return f'{i:03d}'
    raise SystemExit('жоқ: '+prefix)
E = [ # (якорь-мәтін, after/before, голос, тег, мәтін, сипат)
 ('Апа, қарашы! Енді су','after','АҚЖОЛ','[happy laugh]','Ха-ха!','қуанып күлу'),
 ('Асықпа, балам','after','АНАСЫ','[soft sigh]','Ех, балам...','жылы күрсіну'),
 ('Бұл жерді бізге хан берді','after','ҚҰТЛЫҚ','[indignant gasp]','Апырай!','ашулы таңырқау'),
 ('Хан жер берсе','after','ҚАРАБАЙ','[angry snort]','Һм!','ашулы мырс'),
 ('Айтқаныңда тұрсаң','after','ҚАРАБАЙ','[grumbling]','Мм... жарайды.','күңк етіп келісу'),
 ('Құтлық, сенің пішенің','after','ҚҰТЛЫҚ','[hearty laugh]','Ха-ха-ха!','қарқылдап күлу'),
 ('Ата, олар бізді','after','ТӨЛЕУ','[sobbing]','Ыһ... ыһ...','өксу'),
 ('Онда мен бүгіннен','after','ЖОЛБАСШЫ','[soft chuckle]','Һе-һе...','жылы күлкі'),
 ('Ақжолдың алдында тағы','after','АҚЖОЛ','[deep shaky breath]','Һһ...','батылын жинау'),
 ('Ақжол атын тебініп','before','АҚЖОЛ','[urging the horse]','Шү, жануар!','атты айдау'),
 ('Ұрылар шошып','after','БЕКБОЛАТ','[groans in pain]','Ах...','құлап, ыңырсу'),
 ('Ақжол... Мені кешір','after','БЕКБОЛАТ','[ashamed sigh]','Ех...','ұялып күрсіну'),
 ('Шешіңдер. Бар, Бекболат','after','БЕКБОЛАТ','[surprised gasp]','А?..','сенбей таңырқау'),
 ('Бізді қорғаған хан','after','ЖАНБАЙ','[heavy sigh]','Уһ...','ауыр күрсіну'),
 ('Бөлісейік, Қарабай','after','ҚАРАБАЙ','[warm laugh]','Ха-ха!','жылы күлкі'),
 ('Ал мен... мен қайтып','after','ҚАРАБАЙ','[embarrassed chuckle]','Һе-һе...','ыңғайсызданып күлу'),
 ('Ел болу деген','after','АҚЖОЛ','[tearful smile]','Иә, апа...','көзі жасаурап'),
 ('Аға! Көмектесіңіз','after','ТӨЛЕУ','[yelps, splashing]','Ай-ай-ай!','шыңғырып'),
 ('Аға! Көмектесіңіз','after','АҚЖОЛ','[laughing]','Ха-ха! Ұста, Төлеу!','күліп'),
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
R=f'''# Озвучка: «Қазақ хандығы. 3-бөлім: Шу бойы» (ep16)
ЖАҢА ТӘСІЛ: әр кейіпкерге — БІР файл, БІР mp3.
- `by_voice/` ішіндегі әр `.txt` файлдың мәтінін генераторға тұтас қой → бір mp3 етіп сақта, аты бірдей (`03_toleu.txt` → `03_toleu.mp3`).
- Файлда тек сөздер бар. Репликалардың арасы — бос жол. Генераторда «абзац арасындағы пауза» болса, 1–1.5 с қой. Болмаса да жарайды: мен әр сөзді ASR-мен тауып, өзім бөлемін.
- Жақша ішіндегі ағылшын тегтер (`[happy laugh]` т.б.) — эмоция нұсқаулары, оқылмайды (ElevenLabs v3 түсінеді). Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Бір файлда әртүрлі көңіл-күй бар (ашу → күлкі) — жолдың мағынасына қарай оқылсын.
- Қайтарғанда: 15 mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Сабақтар («Бірінші сабақ...» — «Оныншы сабақ...») — баяу, жылы, салмақты.
- Нарратордың 1, 2 және соңғы алдындағы абзацы — көрерменге тікелей «сен» деп; «Әңгіме ұнаса...» — жылы шақыру; соңғы абзац (Төлеу мен балық) — әзіл, жымиып.
- Сандар сөзбен жазылған («сегіз жүз алпыс алтыншы», «бір мың төрт жүз алпыс бірінші») — солай оқылсын.
- Екпінді тексер: «Қозыбасы», «Есен-Бұға», «Моғолстан», «Досмұхаммед», «Жүніс», «Тарих-и Рашиди», «Құтлық», «Бекболат».
- Бекболат пен Ақжол — екі бөлек жас дауыс. Құтлық — Жолбасшыдан бөлек (Құтлық қатқыл, сәл бөтен екпінмен).
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep16_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep16_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep16_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep16_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(E), 'эмоция')
