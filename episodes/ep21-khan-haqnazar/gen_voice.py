# ep21 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ; әр реплика басында иесінің тон тегі (audio/tones.json):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','ЕСЕН':'esen','СЫРЫМ':'syrym','АҚЖОЛ':'akzhol','ТАХИР ХАН':'tahir','ҰЛЖАН':'ulzhan','ТӨЛЕУ':'toleu',
     'ЖОМАРТ-БАЛА':'zhomart_bala','ХАҚНАЗАР':'haqnazar','НОҒАЙ МЫРЗА':'nogai','ЖОМАРТ':'zhomart','БАҚАЙ':'bakai'}
VD = {
 'narrator':('Нарратор','ep12–20-дағымен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'esen':('Есен, 21 → 79','ep20-дағы ДАУЫС, жылдармен ҚАРТАЯДЫ: басында жас жігіт (21), ортасында әке (36–60), соңында ақсақал (79) — қанжарды тебіреніп табыстайды','Same voice as the young Esen, ageing across the episode: young man (21), father (36–60), then an old man of 79, deeply moved in the final scene.'),
 'syrym':('Сырым, 49 → 65','ep20-дағы ДАУЫС, ҚАРТАЙҒАН: ұстамды ақылды әке; 036-да тебіренеді','Same commander, now 49–65: composed, wise father; moved to tears once.'),
 'akzhol':('Ақжол, 85','ep20-дағы ДАУЫС, ӨТЕ ҚАРТ, ӘЛСІЗ: төсекте жатқан дана, баяу, сыбырға жақын (соңғы өсиеті)','Same voice, very old (85) and frail, lying in bed: slow, warm, almost whispering — his last advice.'),
 'tahir':('Тахир хан','ЖАҢА: қатал, қызба, бұйрық беретін хан; айғаймен сөйлейді','New: harsh, hot-tempered khan; commanding, shouting orders.'),
 'ulzhan':('Ұлжан, Есеннің әйелі','ЖАҢА: басында жас келіншек (алаңдаған, бесік тербетіп), соңында 70-тен асқан мейірімді әже','New: Esen\'s wife — a worried young mother at first, later a gentle grandmother over 70.'),
 'toleu':('Төлеу, 74 → 86','ep20-дағы ДАУЫС, ӨТЕ ҚАРТ: бұрынғыдай әзілқой, қасарыспа кәрізші','Same funny old kariz master, now 74–86: stubborn, playful, raspy.'),
 'zhomart_bala':('Жомарт-бала, 13','ЖАҢА: 13 жасар ер бала, батыл, сәл ренішті («біз жоқпыз ба?»)','New: a 13-year-old boy, bold and a little indignant.'),
 'haqnazar':('Хақназар хан','ЖАҢА: жас хан → қартайған хан; сабырлы, ақылды, жылы, шешім айтқанда нық','New: young then ageing khan — calm, wise, warm, firm when deciding.'),
 'nogai':('Ноғай мырзасы','ЖАҢА: орта жастағы сыпайы мырза; ант бергенде салтанатты, кейін күлдіргі','New: middle-aged Nogai noble — polite, solemn when swearing an oath, later laughing.'),
 'zhomart':('Жомарт, 26 → 56','ЖАҢА: жас батыр (26) → ересек сарбаз (56); қызба, кейін тебіренген; соңында қанжарды алады','New: young warrior (26) to mature soldier (56); hot-headed, later grieving and deeply moved.'),
 'bakai':('Бақай, Төлеудің немересі','ЖАҢА: жас кәрізші, атасы сияқты әзілқой, көңілді','New: Töleu\'s grandson, young kariz digger — cheerful joker like his grandfather.'),
}
from lines import T
TONE=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'audio/tones.json'),encoding='utf-8'))
os.chdir(os.path.dirname(os.path.abspath(__file__)))
emo=json.load(open('audio/emo.json',encoding='utf-8'))
anch={}
for eid,e in emo.items():
    ba='after' if 'after' in e else 'before'; anch.setdefault((e[ba],ba),[]).append((eid,e['voice'],f"[{e['tag']}]",e['text']))
V='voice'; shutil.rmtree(f'{V}/by_voice', ignore_errors=True); os.makedirs(f'{V}/by_voice')
seq=[]
for i,(v,t,_) in enumerate(L,1):
    n=f'{i:03d}'
    seq+=[(e,ev,f'{tag} {txt}') for e,ev,tag,txt in anch.get((n,'before'),[])]
    seq.append((n,v,f'[{TONE[T[i-1]]["tts"]}] {t}'))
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
R=f'''# Озвучка: «Қазақ хандығы. 8-бөлім: Хақназар» (ep21)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–20-дағыдай).
- `by_voice/` ішіндегі әр `.txt` мәтінін генераторға тұтас қой → бір mp3, аты бірдей (`02_toleu.txt` → `02_toleu.mp3`).
- Репликалардың арасы — бос жол (генераторда абзац паузасы болса, 1–1.5 с). Әр сөзді ASR-мен тексеріп, сценарий бойынша өзім бөлемін.
- Әр репликаның басындағы жақша — СІЗДІҢ тон картаңыз (E01–E18: `[warm, steady storytelling…]` т.б.), оқылмайды.
- Бөлек жолдағы қысқа дыбыстар (`[warm laugh] Ха-ха-ха!`, `[sad sigh] Аһ...`) — эмоция дыбыстары (audio/emo.json), әрқайсысына өз кадры бар.
- Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Уақыт 1522 → 1580: Есен 21 → 79 (004–023 жас жігіт, 029–061 әке, 073–079 ақсақал); Жомарт 13 (ЖОМАРТ-БАЛА, бөлек файл) → 26 → 56; Сырым 49 → 65; Ұлжан жас → 70+; Ақжол 85 (тек басында); Төлеу 74 → 86.
- ЖАҢА дауыстар: Тахир хан, Ұлжан, Жомарт-бала, Жомарт, Хақназар, Ноғай мырзасы, Бақай. Сипаттамасы — `dauys_sipattama.md`.
- Сандар сөзбен: «бір мың бес жүз жиырма екінші … сексенінші», «жетпісінші жылдардың соңында» — солай оқылсын.
- Екпінді тексер: «Хақназар», «Тахир», «Жәнібек», «Шейх-Мамай», «Әбдірашид», «Моғолстан», «Мұхаммед Хайдар Дулати», «Көшім», «Мәметқұл», «Сарыарқа», «Иван Төртінші», «Третьяк Чебуков», «Мәуереннахр», «Абдолла хан», «Баба сұлтан», «Шығай», «Бұхара», «Ташкент», «ноғай», «кәріз».
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep21_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep21_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep21_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep21_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(emo), 'эмоция')
