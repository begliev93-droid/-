# ep23 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ; әр реплика басында иесінің тон тегі (audio/tones.json):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','ЕРБОЛ':'erbol','ЖОМАРТ':'zhomart','АБДОЛЛА ХАН':'abdolla','ТӘУЕКЕЛ':'tauekel','СӘУЛЕ':'saule',
     'БАҚАЙ':'bakai','ҚҰЛМҰХАММЕД':'qulmukhammed','СТЕПАНОВ':'stepanov','ЕСІМ':'esim','ДӘУЛЕТ':'daulet'}
VD = {
 'narrator':('Нарратор','ep12–22-дегімен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'erbol':('Ербол, 27 → 42','ep22-дегі ДАУЫС: жалынды, сұрақшыл; бірте-бірте есейеді, 1598-де қырықтан асқан әке','Same voice as ep22: eager young man maturing into a 42-year-old father and warrior.'),
 'zhomart':('Жомарт, 59 → 74','ep21–22 ДАУЫСЫ: сабырлы, дана әке; соңында қарт (072 тебіреніс)','Same voice as ep21–22: calm wise father, old (74) and deeply moved at the end.'),
 'abdolla':('Абдолла хан','ep22-дегі ДАУЫС: маңғаз, айлалы, мысқылды','Same voice as ep22: majestic, shrewd, slightly mocking khan of Bukhara.'),
 'tauekel':('Тәуекел хан','ep22-дегі ДАУЫС, енді хан: нық, намысшыл, салмақты; 065–067 жаралы, әлсіз','Same voice as ep22, now khan: firm, proud, composed; wounded and weak in 065–067.'),
 'saule':('Сәуле','ЖАҢА: Ерболдың әйелі, жас ана — жұмсақ, мейірімді','New: Erbol\'s wife, young mother — soft, warm, caring.'),
 'bakai':('Бақай, қарт кәрізші','ep21–22 ДАУЫСЫ, қартайған: әзілқой, көңілді','Same voice as ep21–22, older: cheerful joker.'),
 'qulmukhammed':('Құлмұхаммед, елші','ЖАҢА: қазақ елшісі — сыпайы, байсалды, ақылды','New: Kazakh envoy — polite, composed, intelligent.'),
 'stepanov':('Вельямин Степанов','ЖАҢА: Мәскеу елшісі — ресми, салқын сыпайы (қазақша сөйлейді)','New: Moscow envoy — formal, coolly polite (speaks Kazakh, via interpreter in the story).'),
 'esim':('Есім сұлтан, 21 → 33','ep22-дегі ДАУЫС, бірақ ЕРЕСЕКТЕУ: батыл, көңілді, ағасына адал','Same voice as ep22 but more mature (21 → 33): bold, cheerful, loyal to his brother.'),
 'daulet':('Дәулет, 14','ЖАҢА: Ерболдың ұлы, жасөспірім — жалынды, сұрақшыл','New: Erbol\'s son, 14 — eager, curious teenager.'),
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
R=f'''# Озвучка: «Қазақ хандығы. 10-бөлім: Тәуекел хан» (ep23)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–20-дағыдай).
- `by_voice/` ішіндегі әр `.txt` мәтінін генераторға тұтас қой → бір mp3, аты бірдей (`05_tauekel.txt` → `05_tauekel.mp3`).
- Репликалардың арасы — бос жол (генераторда абзац паузасы болса, 1–1.5 с). Әр сөзді ASR-мен тексеріп, сценарий бойынша өзім бөлемін.
- Әр репликаның басындағы жақша — СІЗДІҢ тон картаңыз (E01–E18: `[warm, steady storytelling…]` т.б.), оқылмайды.
- Бөлек жолдағы қысқа дыбыстар (`[warm laugh] Ха-ха-ха!`, `[sad sigh] Аһ...`) — эмоция дыбыстары (audio/emo.json), әрқайсысына өз кадры бар.
- Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Уақыт 1582 → 1598: Жомарт 59 → 74 (072-де қарт, тебіренеді); Ербол 27 → 42; Есім 21 → 33; Дәулет 14 (054, 073); Тәуекел 065–067 жаралы, әлсіз.
- ЖАҢА дауыстар: Сәуле, Дәулет, Құлмұхаммед, Степанов. Сипаттамасы — `dauys_sipattama.md`.
- Сандар сөзбен: «бір мың бес жүз сексен үшінші», «тоқсан сегізінші» — солай оқылсын.
- Екпінді тексер: «Тәуекел», «Абдолла», «Африкент», «уәлаят», «Ташкент», «Түркістан», «Түмен», «Тобыл», «Ораз-Мұхаммед», «Ондан», «Құлмұхаммед», «Вельямин Степанов», «Ақсы», «Әндіжан», «Ферғана», «Самарқан», «Бұхара», «Пірмұхаммед», «Абд әл-Мүмин», «Сырдария», «кәріз».
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep23_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep23_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep23_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep23_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(emo), 'эмоция')
