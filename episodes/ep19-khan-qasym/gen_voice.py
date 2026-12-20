# ep19 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ (ep16–18 тәсілі):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','ТӨЛЕУ':'toleu','АҚЖОЛ':'akzhol','БҰРЫНДЫҚ':'buryndyq','ҚАСЫМ':'qasym','БЕКБОЛАТ':'bekbolat',
     'АНАСЫ':'ana','СЫРЫМ-БАЛА':'syrym_bala','ШАЙБАНИ':'shaybani','СЫРЫМ':'syrym','КӨПЕС':'kopes','АЙША':'aisha','РУЗБИХАН':'ruzbihan'}
VD = {  # голос: (кейіпкер, сипаттама, EN)
 'narrator':('Нарратор','ep12–18-дегімен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'toleu':('Төлеу, ≈30 → 61','ep18-дегі ДАУЫС, бірақ ЕСЕЙГЕН: басында 30-дағы жігіт, кейін елу-алпыстағы әзілқой шебер; соңында қарт, бірақ ойнақы','Same funny character, now a mature man (30s at first, then around 60): still playful and excitable, voice a bit older and raspier.'),
 'akzhol':('Ақжол, ≈43 → 74','ep18-дегі ДАУЫС, ҚАРТАЙҒАН: басында салмақты ер, соңында ақ сақалды дана қарт','Same voice, aging from 43 to 74: steady and warm, later an old wise man, slower and deeper.'),
 'buryndyq':('Бұрындық хан','ЖАҢА: Керейдің ұлы; басында сенімді, тәкаппарлау; соңында қартайған, мұңды, шыншыл','Khan, son of the old khan: confident and slightly proud at first, later old, sad and honest.'),
 'qasym':('Қасым сұлтан → хан, ≈35 → 60','ЖАҢА, БАС КЕЙІПКЕР: нық, сабырлы, қарапайым; жауынгерлерге жақын; бұйрығы қысқа әрі айқын','Main hero: commander, firm, calm and humble; close to his warriors; short clear orders; noble but not pompous.'),
 'bekbolat':('Бекболат, ≈37 → 65','ep18-дегі ДАУЫС, есейген: ойлы, байсалды; соңында қуанышты қарт','Same thoughtful man, now older; calm, later joyful as an elder.'),
 'ana':('Анасы, ≈68','ep18-дегі ДАУЫС, ӨТЕ ҚАРТ, әлсіз: соңғы өсиеті — баяу, жылы, сыбырға жақын','Same mother, now very old and weak: slow, warm, almost whispering last words.'),
 'syrym_bala':('Сырым, 7 жас','ЖАҢА: кішкентай бала, жұмсақ, сенімді (1 реплика)','A 7-year-old boy, soft and earnest.'),
 'shaybani':('Шайбани, ≈50','ep18-дегі жас сұлтан ЕНДІ ЕСЕЙГЕН билеуші: тәкаппар, суық, мысқылды','Same proud prince, now a powerful ruler about 50: cold, arrogant, mocking.'),
 'syrym':('Сырым, ≈27 → 38','ЖАҢА: Ақжолдың ұлы, жас батыр; басында қызба, асығыс; кейін ұстамды жүзбасы, ұлына жылы','Young warrior, son of Akzhol: hot-headed and eager at first, later a disciplined commander, warm with his own son.'),
 'kopes':('Бұхаралық көпес','ЖАҢА: орта жастағы саудагер, кешірім сұрағандай, ыңғайсызданып','Middle-aged Bukhara merchant, apologetic and uneasy.'),
 'aisha':('Айша, ≈60 → 65','ep18-дегі ДАУЫС, ЕСЕЙГЕН: жұмсақ, іскер; соңында жылы күлкі','Same woman, now about 60: soft, practical, warm laugh.'),
 'ruzbihan':('Ибн Рузбихан, тарихшы','ЖАҢА: білімді тарихшы, байқампаз, таңырқап жазып отырғандай','Learned court historian, observant, quietly amazed, as if dictating his notes.'),
}
TAG = {'E01':'[excited]','E02':'[thoughtful hum]','E03':'[weak sigh]','E04':'[quiet sob]','E05':'[thoughtful hum]','E06':'[cold laugh]',
       'E07':'[dismayed]','E08':'[angry exhale]','E09':'[soft giggle]','E10':'[panicked shout]','E11':'[frustrated sigh]','E12':'[joyful shout]',
       'E13':'[happy laugh]','E14':'[stern hum]','E15':'[sad sigh]','E16':'[heavy sigh]','E17':'[warm laugh]','E18':'[panicked yelp]'}
os.chdir(os.path.dirname(os.path.abspath(__file__)))
emo=json.load(open('audio/emo.json',encoding='utf-8'))
anch={}
for eid,e in emo.items():
    ba='after' if 'after' in e else 'before'; anch.setdefault((e[ba],ba),[]).append((eid,e['voice'],TAG[eid],e['text']))
V='voice'; shutil.rmtree(f'{V}/by_voice', ignore_errors=True); os.makedirs(f'{V}/by_voice')
seq=[]
for i,(v,t,_) in enumerate(L,1):
    n=f'{i:03d}'
    seq+=[(e,ev,f'{tag} {txt}') for e,ev,tag,txt in anch.get((n,'before'),[])]
    seq.append((n,v,t))
    seq+=[(e,ev,f'{tag} {txt}') for e,ev,tag,txt in anch.get((n,'after'),[])]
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
R=f'''# Озвучка: «Қазақ хандығы. 6-бөлім: Қасым сұлтан» (ep19)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–18-дегідей).
- `by_voice/` ішіндегі әр `.txt` файлдың мәтінін генераторға тұтас қой → бір mp3 етіп сақта, аты бірдей (`02_toleu.txt` → `02_toleu.mp3`).
- Файлда тек сөздер бар. Репликалардың арасы — бос жол. Генераторда «абзац арасындағы пауза» болса, 1–1.5 с қой. Мен әр сөзді ASR-мен тексеріп, өзім бөлемін.
- Жақша ішіндегі ағылшын тегтер (`[soft giggle]` т.б.) — эмоция нұсқаулары, оқылмайды. Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Уақыт 30 жылға созылады (1480 → 1511): Ақжол 43 → 74 (ақ сақалды қарт), Төлеу 30 → 61, Бекболат 37 → 65, Айша ≈60–65, Анасы ≈68 (әлсіз, соңғы сөзі). Дауыстар таныс болсын, бірақ жасқа сай.
- ЖАҢА дауыстар: Қасым (бас кейіпкер), Бұрындық, Сырым (ересек), кішкентай Сырым (1 реплика), Көпес, Ибн Рузбихан. Шайбани — енді 50-дегі билеуші. Сипаттамасы `dauys_sipattama.md` ішінде.
- Сабақтар («Бірінші сабақ...» — «Оныншы сабақ...») — баяу, жылы, салмақты.
- Анасының қазасы, Шайбанидің өлімі — тыныш, құрметпен, асыра драмасыз.
- Нарратордың соңғы абзацы (Төлеу бәйгеде) — әзіл, жымиып.
- Сандар сөзбен жазылған («бір мың төрт жүз сексенінші жылдар», «бір мың бес жүзінші», «бір мың бес жүз сегізінші / оныншы / он бірінші», «он тоғыз», «отыз») — солай оқылсын.
- Екпінді тексер: «Бұрындық», «Қасым», «Шайбани», «Мұхаммед Хайдар Дулати», «Мәуереннахр», «Самарқанд», «Бұхара», «Ибн Рузбихан», «Сығанақ», «Отырар», «Сауран», «Сырдария», «Мерв», «Исмаил», «Дешті Қыпшақ», «Жошы», «кәріз».
- Эмоция дыбысы мен келесі реплика арасында кішкене үзіліс болса, бөлу оңай болады.
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep19_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep19_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep19_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep19_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(emo), 'эмоция')
