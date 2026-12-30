# ep24 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ; әр реплика басында иесінің тон тегі (audio/tones.json):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','ЕРБОЛ':'erbol','ЖОМАРТ':'zhomart','ЕСІМ':'esim','БАҚАЙ':'bakai','ЖАЛАҢТӨС':'zhalantos',
     'ДӘУЛЕТ':'daulet','ТҰРСЫН ХАН':'tursyn','ӘБІЛҒАЗЫ':'abilgazy','СӘУЛЕ':'saule','АҚАН':'aqan'}
VD = {
 'narrator':('Нарратор','ep12–23-дегімен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'erbol':('Ербол, 42 → 72','ep22–23 ДАУЫСЫ: 1598-де қырықтағы әке, 1627-де қарт би — байсалды, дана','Same voice as ep22–23: 42-year-old father ageing into a wise 72-year-old elder judge (biy).'),
 'zhomart':('Жомарт, 74','ep21–23 ДАУЫСЫ, қарт (бір реплика, 006)','Same voice as ep21–23: very old (74), calm and wise.'),
 'esim':('Есім хан, 33 → 63','ep22–23 ДАУЫСЫ, енді хан: байсалды, нық, салмақты; 045 — жауынгер үні','Same voice as ep22–23, now khan: composed, firm, dignified; fierce battle call in 045.'),
 'bakai':('Бақай, қарт кәрізші','ep21–23 ДАУЫСЫ: әзілқой, көңілді қарт','Same voice as ep21–23: cheerful old joker.'),
 'zhalantos':('Жалаңтөс батыр','ЖАҢА: батыр, аталық — терең, байсалды, сенімді','New: hero-warrior and tutor — deep, calm, confident.'),
 'daulet':('Дәулет, 23 → 44','ep23-те бала еді — ЕНДІ ЕР АДАМ: жалынды жігіт, кейін әке','Was a boy in ep24 — NOW AN ADULT MAN: eager young man (23), later a 44-year-old father.'),
 'tursyn':('Тұрсын хан','ЖАҢА: тәкаппар, қызба, өктем','New: arrogant, hot-tempered, domineering rival khan.'),
 'abilgazy':('Әбілғазы, жас ханзада','ЖАҢА: Хиуа ханзадасы, ~20 жас — сыпайы, қызығушы','New: young Khivan prince (~20) — polite, curious.'),
 'saule':('Сәуле, әже','ep23 ДАУЫСЫ, бірақ ҚАРТАЙҒАН (≈65): қамқор, 041 — қорқынышты, асығыс','Same voice as ep24 but older (≈65 grandmother): caring; frightened and urgent in 041.'),
 'aqan':('Ақан, 15','ЖАҢА: Дәулеттің ұлы — батыл жасөспірім','New: Daulet\'s son, 15 — brave teenager.'),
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
R=f'''# Озвучка: «Қазақ хандығы. 11-бөлім: Есім хан» (ep24)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–20-дағыдай).
- `by_voice/` ішіндегі әр `.txt` мәтінін генераторға тұтас қой → бір mp3, аты бірдей (`04_esim.txt` → `04_esim.mp3`).
- Репликалардың арасы — бос жол (генераторда абзац паузасы болса, 1–1.5 с). Әр сөзді ASR-мен тексеріп, сценарий бойынша өзім бөлемін.
- Әр репликаның басындағы жақша — СІЗДІҢ тон картаңыз (E01–E18: `[warm, steady storytelling…]` т.б.), оқылмайды.
- Бөлек жолдағы қысқа дыбыстар (`[warm laugh] Ха-ха-ха!`, `[sad sigh] Аһ...`) — эмоция дыбыстары (audio/emo.json), әрқайсысына өз кадры бар.
- Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Уақыт 1598 → 1628: Ербол 42 → 72 (052-ден бастап қарт би); Есім 33 → 63; Дәулет 23 → 44 (ер адам!); Сәуле — әже; Ақан 15 (жаңа); Жомарт тек 006.
- ЖАҢА дауыстар: Жалаңтөс, Тұрсын хан, Әбілғазы, Ақан. Сипаттамасы — `dauys_sipattama.md`.
- Сандар сөзбен: «бір мың алты жүз жиырма жетінші» — солай оқылсын.
- Екпінді тексер: «Есім», «Еңсегей», «Түркістан», «Ясауи», «Ташкент», «Сайрам», «Самарқан», «Бұхара», «Имамқұли», «Тұрсын Мұхаммед», «Жалаңтөс», «Алшын», «Моғолстан», «Абдурахим», «Тарих-и Қашғар», «Эр Эшим», «Ферғана», «Ақсы», «Хиуа», «Әбілғазы», «ойрат», «қатаған», «шанышқылы», «Салқам Жәңгір».
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep24_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep24_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep24_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep24_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(emo), 'эмоция')
