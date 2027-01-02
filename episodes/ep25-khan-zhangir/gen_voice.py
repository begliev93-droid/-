# ep25 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ; әр реплика басында иесінің тон тегі (audio/tones.json):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','АҚАН':'aqan','ДӘУЛЕТ':'daulet','ЖӘҢГІР':'zhangir','БАТЫР ҚОНТАЙШЫ':'batyr','ЖАЛАҢТӨС':'zhalantos',
     'ТОЛҒАНАЙ':'tolganai','ЕРЖАН':'erzhan'}
VD = {
 'narrator':('Нарратор','ep12–24-дегімен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'aqan':('Ақан, 16 → 40','ep24-тегі бала дауысы ЕНДІ ЕР АДАМ: 16 жасар жігіт (005), кейін 30–40 жастағы жауынгер, әке','Was a 15-year-old boy in ep24 — NOW grows up: 16-year-old (line 005), then a 30–40-year-old warrior and father. Same timbre, deeper.'),
 'daulet':('Дәулет, 44 → 68','ep24 ДАУЫСЫ: байсалды әке, 1652-де қарт','Same voice as ep24: calm father (44), by the end a wise 68-year-old elder.'),
 'zhangir':('Салқам Жәңгір хан','ЖАҢА: бойы аласа, бірақ айбатты — жігерлі, нық, жылы; 041 — жауынгер үні','New: short but formidable khan — energetic, firm, warm; fierce battle call in 041.'),
 'batyr':('Батыр қонтайшы','ЖАҢА: жоңғар билеушісі — салқын, өктем, сенімді','New: Dzungar ruler — cold, commanding, confident.'),
 'zhalantos':('Жалаңтөс баһадүр','ep24 ДАУЫСЫ, қартайған: терең, байсалды, әзілі бар','Same voice as ep24, older: deep, calm, with a warm humour.'),
 'tolganai':('Толғанай, 25–35','ЖАҢА: Ақанның әйелі — жылы, бірақ өткір, ренжулі','New: Aqan\'s wife (25–35) — warm but sharp-tongued, worried.'),
 'erzhan':('Ержан, 17','ЖАҢА: Ақанның ұлы — жалынды жас жігіт','New: Aqan\'s son, 17 — eager young man.'),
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
R=f'''# Озвучка: «Қазақ хандығы. 12-бөлім: Салқам Жәңгір» (ep25)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–20-дағыдай).
- `by_voice/` ішіндегі әр `.txt` мәтінін генераторға тұтас қой → бір mp3, аты бірдей (`04_zhangir.txt` → `04_zhangir.mp3`).
- Репликалардың арасы — бос жол (генераторда абзац паузасы болса, 1–1.5 с). Әр сөзді ASR-мен тексеріп, сценарий бойынша өзім бөлемін.
- Әр репликаның басындағы жақша — СІЗДІҢ тон картаңыз (E01–E18: `[warm, steady storytelling…]` т.б.), оқылмайды.
- Бөлек жолдағы қысқа дыбыстар (`[warm laugh] Ха-ха-ха!`, `[sad sigh] Аһ...`) — эмоция дыбыстары (audio/emo.json), әрқайсысына өз кадры бар.
- Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Уақыт 1628 → 1652: Ақан 16 → 40 (ер адам! тек 005 — жасөспірім); Дәулет 44 → 68; Ержан 17; Толғанай — жас әйел.
- ЖАҢА дауыстар: Жәңгір, Батыр қонтайшы, Толғанай, Ержан. Сипаттамасы — `dauys_sipattama.md`.
- Сандар сөзбен: «бір мың алты жүз қырық үшінші» — солай оқылсын.
- Екпінді тексер: «Жәңгір», «Салқам», «Жәнібек», «Жоңғар», «ойрат», «Батыр қонтайшы», «Жалаңтөс баһадүр», «Самарқан», «Орбұлақ», «Жоңғар Алатауы», «Жетісу», «Ертіс», «Тарбағатай», «Ғалдама», «Тәуке», «Түркістан», «Ясауи», «білтелі».
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep25_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep25_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep25_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep25_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(emo), 'эмоция')
