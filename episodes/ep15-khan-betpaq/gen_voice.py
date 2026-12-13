# ep15 озвучка пакеті: voice/lines/*.txt, lines.tsv, README.md, dauys_sipattama.md, emotion_lines.md, emo/*.txt, zip-тер, audio/emo.json
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','АҚЖОЛ':'akzhol','АНАСЫ':'ana','ӘЖЕ':'azhe','КЕРЕЙ':'kerey','ЖӘНІБЕК':'zhanibek','АСАН ҚАЙҒЫ':'asan','ӘБІЛҚАЙЫР':'abulkhair',
     'ЖОЛБАСШЫ':'zholbasshy','ТӨЛЕУ':'toleu','ҚАРАБАЙ':'qarabai','ЖАНБАЙ':'zhanbai','ҚАШҚЫН':'qashqyn','ЕСЕН-БҰҒА':'esenbuga'}
VD = [  # голос, кейіпкер, қазақша сипаттама, EN
 ('narrator','Нарратор (жыршы)','ep12–14-тегі нарратормен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, 55–60, deep baritone, measured pace; serious on history, gentle on lessons.'),
 ('akzhol','Ақжол, 17','ep14-тегімен БІРДЕЙ: жасөспірім, шыншыл; бұл серияда батылырақ','Teenage boy, 17, youthful voice just breaking, sincere; guilty and shaken, then brave and honest.'),
 ('ana','Анасы, 40','ep14-тегімен БІРДЕЙ: жұмсақ, мұңды, байсалды','Kazakh mother, 40, soft warm female voice, calm and caring; firm when stopping a fight.'),
 ('azhe','Әже, 80','ЖАҢА: кәрі әйел, әлсіз, діріл, мейірімді','Very old woman, 80, frail trembling voice, kind and blessing.'),
 ('kerey','Керей сұлтан, 50','ep14-тегімен БІРДЕЙ: сабырлы, әділ, салмақты','Wise elder sultan, 50, calm low baritone, just and firm, never shouting except one command.'),
 ('zhanibek','Жәнібек сұлтан, 35','ep14-тегімен БІРДЕЙ: жігерлі, нық','Young bold sultan, 35, strong energetic baritone, decisive and compassionate.'),
 ('asan','Асан қайғы, 70','ep14-тегімен БІРДЕЙ: кәрі жырау, баяу, терең','Old bard-philosopher, 70, slow deep raspy voice, gentle wisdom.'),
 ('abulkhair','Әбілқайыр хан, 45','ep14-тегімен БІРДЕЙ: суық, мысқыл (еске түсіру)','Powerful khan, 45, cold contemptuous deep voice.'),
 ('zholbasshy','Жолбасшы қарт, 70+','ЖАҢА: қарт, қырылдаған, асықпайтын, сәл әзілқой','Old desert guide, 70+, dry raspy unhurried voice, wise with a hint of humor.'),
 ('toleu','Төлеу, 8','ЖАҢА: кішкентай ұл бала, ширақ, қуанышты; 067 — әлсіз, қорыққан','Little boy, 8, bright lively child voice; weak and frightened when lost.'),
 ('qarabai','Қарабай, 50','ЖАҢА: жуан, қатқыл, қызба, бірақ ақкөңіл','Stout clan elder, 50, thick gruff booming voice, hot-tempered but kind-hearted.'),
 ('zhanbai','Жанбай, 45','ЖАҢА: жіңішке, ашулы, өткір','Thin clan elder, 45, sharp tense higher voice, angry and quick.'),
 ('qashqyn','Қашқын, 35','ЖАҢА: шаршаған, жалынышты, қарлыққан','Exhausted refugee father, 35, hoarse pleading tired voice.'),
 ('esenbuga','Есен-Бұға хан, 45','ЖАҢА: салмақты, асықпайтын, есепшіл, сәл бөтен екпін','Moghul khan, 45, measured authoritative voice, calculating, slight foreign accent; warms up at the end.'),
]
def find(prefix):
    for i,(v,t,_) in enumerate(L,1):
        if t.startswith(prefix): return f'{i:03d}'
    raise SystemExit('жоқ: '+prefix)
E = [ # (якорь-мәтін, after/before, голос, тег, мәтін, сипат)
 ('Өтірік айтпа','after','АНАСЫ','[soft sigh]','Ех, балам-ай...','күрсіну (ұлына жаны ашиды)'),
 ('Шөл шынымен-ақ','after','АҚЖОЛ','[gasps]','Ой!','шошу (түйе құлайды)'),
 ('Ол көл емес','after','АҚЖОЛ','[disappointed sigh]','Ех...','көңілі қалу (сағым жоғалады)'),
 ('Анық көрінгеннің','after','ЖОЛБАСШЫ','[soft chuckle]','Һе-һе...','жылы күлкі'),
 ('Сенің ауылыңның малы','after','ҚАРАБАЙ','[angry snort]','Һм!','ашулы мырс'),
 ('Мал қырылса','after','ҚАРАБАЙ','[grumbling]','Мм...','күңк ету, ойланады'),
 ('Ішіңіз, әже','after','ӘЖЕ','[drinks, relieved sigh]','Уһ...','су ішіп, жеңілдеу'),
 ('Аға! Көзім','after','ТӨЛЕУ','[coughing]','Кх-кх-кх!','құмнан жөтелу'),
 ('Төлеу?! Төлеу-у','after','АҚЖОЛ','[panting, terrified]','Һһ... һһ...','үрейлі ентігу'),
 ('Ақжол! Тірісің бе','after','АНАСЫ','[relieved sob]','Ой, құлыным-ай...','жылап, жеңілдеу'),
 ('Ақжолдың алдында екі жол','after','АҚЖОЛ','[deep shaky breath]','Һһ...','батылын жинау'),
 ('Аға... мен мұндамын','after','ТӨЛЕУ','[weak whimper]','Мм...','әлсіз ыңырсу'),
 ('Ақжол баланы шекпеніне','before','АҚЖОЛ','[relieved laugh through tears]','Таптым... таптым!','жылап-күліп'),
 ('Сұлтан, бізді қуып','after','ҚАШҚЫН','[exhausted panting]','Һһ...','шаршап ентігу'),
 ('Құп... Онда менің','after','ҚАРАБАЙ','[warm laugh]','Ха-ха.','жылы күлкі'),
 ('Тақсыр, біз жер тартып','after','ЕСЕН-БҰҒА','[thoughtful hum]','Хм...','ойлану'),
 ('Жоқ, балам. Бұл жолы','after','ТӨЛЕУ','[joyful gasp]','Уа-а!','қуаныш'),
 ('Әке... біз жеттік','after','АҚЖОЛ','[tearful exhale]','Уһ...','көз жасымен дем шығару'),
 ('Ал Жолбасшы қарт','after','ЖОЛБАСШЫ','[yelps, then chuckles]','Ай! Һе-һе...','шымшып алып, күлу'),
]
os.chdir(os.path.dirname(os.path.abspath(__file__)))
V='voice'; 
for d in ['lines','emo']: shutil.rmtree(f'{V}/{d}', ignore_errors=True); os.makedirs(f'{V}/{d}')
os.makedirs('audio', exist_ok=True)
tsv=[]; byv={}
for i,(v,t,_) in enumerate(L,1):
    n=f'{i:03d}'; f=f'{n}_{K[v]}'; open(f'{V}/lines/{f}.txt','w').write(t+'\n'); tsv.append(f'{n}\t{v}\t{f}.mp3\t{t}'); byv.setdefault(K[v],[]).append(n)
open(f'{V}/lines.tsv','w').write('\n'.join(tsv)+'\n')
emo={}; rows=[]
for k,(anc,ba,v,tag,txt,sip) in enumerate(E,1):
    eid=f'E{k:02d}'; a=find(anc); f=f'{eid}_{K[v]}'
    open(f'{V}/emo/{f}.txt','w').write(f'{tag} {txt}\n'); emo[eid]={ba:a,'voice':v,'text':txt}
    rows.append(f'| {eid} | `{f}.txt` | {v.title()} | {a}-{"ден кейін" if ba=="after" else "ден бұрын"} | {sip} | {tag} {txt} |')
json.dump(emo,open('audio/emo.json','w'),ensure_ascii=False,indent=1)
nar=[f for f in sorted(os.listdir(f'{V}/lines')) if 'narrator' in f]; ch=[f for f in sorted(os.listdir(f'{V}/lines')) if 'narrator' not in f]
def z(name,files,d):
    with zipfile.ZipFile(f'{V}/{name}','w') as zz:
        for f in files: zz.write(f'{V}/{d}/{f}',f)
z('narrator_lines.zip',nar,'lines'); z('characters_lines.zip',ch,'lines'); z('emotion_lines.zip',sorted(os.listdir(f'{V}/emo')),'emo')
cnt={k:len(v) for k,v in byv.items()}
R=['# Озвучка: «Қазақ хандығы. 2-бөлім: Бетпақдала» (ep15)','Әр реплика — ЖЕКЕ файл. Ештеңені біріктірме.',
 '`lines/` ішіндегі `029_qarabai.txt` → мәтінді генераторға қой → `029_qarabai.mp3` деп сақта (аты бірдей, тек .mp3).',
 f'Архивтер: `narrator_lines.zip` ({len(nar)} файл), `characters_lines.zip` ({len(ch)} файл), `emotion_lines.zip` ({len(E)} эмоция, `emotion_lines.md`). Қайтарғанда ZIP-пен жібер.','',
 '| Голос | Кейіпкер | Дауыс | Реплика |','|---|---|---|---|']
R+= [f'| {s} | {n} | {d} | {cnt.get(s,0)} |' for s,n,d,_ in VD]
R+=['','Ескерту:','- Сөздің соңы кесілмесін — файлдың басында және соңында 0.3–0.5 с тыныштық.',
 '- Сандар сөзбен жазылған («Бір мың төрт жүз елу тоғызыншы», «жетпіс бес мың») — солай оқылсын.',
 '- 023, 038, 046, 061, 069, 077, 081, 086, 099, 100 — сабақтар: баяу, жылы, салмақты.',
 '- 001–002 және 101 — көрерменге тікелей «сен» деп; 102 — жазылуға шақыру, жылы; 103 — әзіл, жымиып.',
 '- 009 (Әбілқайыр) — ep14-тегі дауыспен бірдей, суық мысқыл. 067 (Төлеу) — әлсіз, қорыққан, сыбырлап.',
 '- «Бетпақдала», «Темірқазық», «Қарақұдық», «Есен-Бұға», «Моғолстан», «Қозыбасы», «Тарих-и Рашиди» — екпінді тексер (ASR-пен тексеремін).',
 '- Қарабай (жуан) мен Жанбай (жіңішке) дауыстары анық бөлек болсын; Жолбасшы мен Асан қайғы да бөлек (Жолбасшы — құрғақ, әзілқой; Асан — терең, баяу).',
 '- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.']
open(f'{V}/README.md','w').write('\n'.join(R)+'\n')
S=['# «Қазақ хандығы. 2-бөлім» — кейіпкерлердің дауыс сипаттамасы','','EN — дауыс генераторына ағылшынша сипаттама. Әйел дауыстары — Анасы мен Әже. Бала — Төлеу.','']
for k,(s,n,d,en) in enumerate(VD,1):
    S+=[f'## {k}. {n} — `{s}` ({cnt.get(s,0)} реплика: {", ".join(byv.get(s,[]))})',f'- {d}',f'- EN: {en}','']
open(f'{V}/dauys_sipattama.md','w').write('\n'.join(S))
M=['# «Қазақ хандығы. 2-бөлім» — эмоция дыбыстары (кейіпкердің ӨЗ дауысымен)','',
 'Әр эмоция — жеке файл. `E05_qarabai.txt` → сол кейіпкердің дауысымен жасап, `E05_qarabai.mp3` деп сақта. Қайтарғанда ZIP-пен жібер.','',
 '**Қалай жасау керек (ElevenLabs v3):**','- Тік жақшадағы белгі (`[sighs]`, `[gasps]`) — эмоция береді, оны ОҚЫМАЙДЫ. Белгіні сол күйі қалдыр.',
 '- Егер бағдарламаң белгіні оқып қойса, белгіні өшіріп, тек қазақша мәтінін қой.','- Әр файлды 2–3 рет жасап, ең табиғисын таңда. Соңында 0.3 с тыныштық қалсын.','',
 '❌ Жұрттың шуы, топтың күлкісі жоқ — тек жеке адамның дауысы.','','| № | Файл | Кейіпкер | Қай жерде | Эмоция | Мәтін (генераторға) |','|---|---|---|---|---|---|']+rows
open(f'{V}/emotion_lines.md','w').write('\n'.join(M)+'\n')
print('ok', len(nar), len(ch), len(E), cnt)
