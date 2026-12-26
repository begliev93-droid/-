# ep22 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ; әр реплика басында иесінің тон тегі (audio/tones.json):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','ЕРБОЛ':'erbol','ЖОМАРТ':'zhomart','ҰЛЖАН':'ulzhan','БИ':'bi','ШЫҒАЙ ХАН':'shigai','ТӘУЕКЕЛ':'tauekel',
     'АБДОЛЛА ХАН':'abdolla','ЕСІМ':'esim','ЕСЕН':'esen','БАҚАЙ':'bakai'}
VD = {
 'narrator':('Нарратор','ep12–21-дегімен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'erbol':('Ербол, 24','ЖАҢА: Жомарттың ұлы — жалынды, сұрақшыл жас жігіт; шайқаста ентігеді, кейін есейеді','New: Zhomart\'s son, 24 — eager, curious young man; breathless in battle, maturing by the end.'),
 'zhomart':('Жомарт, 56 → 58','ep21-дегі ДАУЫС: ересек батыр, әке; сабырлы, нық, кейде тебіренеді','Same voice as ep21: mature warrior and father, calm and firm, sometimes deeply moved.'),
 'ulzhan':('Ұлжан, 70-тен асқан','ep21-дегі ДАУЫС: мейірімді әже; 044-те қайғырады','Same voice as ep21: gentle grandmother over 70; grieving in one scene.'),
 'bi':('Би','ЖАҢА: қарт би, құрметпен, салтанатты','New: old judge-elder, respectful and solemn.'),
 'shigai':('Шығай хан, ≈80','ЖАҢА: өте қарт хан — баяу, салмақты, ақылды, мейірімді; соңында әлсіз','New: very old khan (~80) — slow, weighty, wise and kind; frail near the end.'),
 'tauekel':('Тәуекел сұлтан → хан','ЖАҢА: жас батыр — басында қызба, кекке асыққан; кейін ұстамды қолбасшы, әкесінің қазасында тебіренеді','New: young warrior prince — hot-headed at first, later a composed commander; moved at his father\'s death.'),
 'abdolla':('Абдолла хан','ЖАҢА: Бұхара ханы — маңғаз, айлалы, сыпайы','New: khan of Bukhara — majestic, shrewd, polite.'),
 'esim':('Есім сұлтан, жасөспірім','ЖАҢА: 15–17 жасар жасөспірім, ағасына еліктейді','New: a teenage prince (15–17) who looks up to his brother.'),
 'esen':('Есен, 80','ep21-дегі ДАУЫС, ӨТЕ ҚАРТ, ӘЛСІЗ: соңғы өсиетін айтады','Same voice as ep21, now 80 and frail: his last advice.'),
 'bakai':('Бақай, егде кәрізші','ep21-дегі ДАУЫС, сәл қартайған: әзілқой, көңілді','Same voice as ep21, a bit older: cheerful joker.'),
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
R=f'''# Озвучка: «Қазақ хандығы. 9-бөлім: Шығай хан» (ep22)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–20-дағыдай).
- `by_voice/` ішіндегі әр `.txt` мәтінін генераторға тұтас қой → бір mp3, аты бірдей (`06_shigai.txt` → `06_shigai.mp3`).
- Репликалардың арасы — бос жол (генераторда абзац паузасы болса, 1–1.5 с). Әр сөзді ASR-мен тексеріп, сценарий бойынша өзім бөлемін.
- Әр репликаның басындағы жақша — СІЗДІҢ тон картаңыз (E01–E18: `[warm, steady storytelling…]` т.б.), оқылмайды.
- Бөлек жолдағы қысқа дыбыстар (`[warm laugh] Ха-ха-ха!`, `[sad sigh] Аһ...`) — эмоция дыбыстары (audio/emo.json), әрқайсысына өз кадры бар.
- Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Уақыт 1580 → 1582: Жомарт 56 → 58 (әке, батыр); Есен 80 (тек 039, әлсіз); Шығай хан ≈80 (065-те өте әлсіз); Тәуекел басында қызба (017–019), кейін ұстамды; Ұлжан 70+.
- ЖАҢА дауыстар: Ербол, Шығай хан, Тәуекел, Есім, Абдолла хан, Би. Сипаттамасы — `dauys_sipattama.md`.
- Сандар сөзбен: «бір мың бес жүз сексенінші», «сексен бірінші — сексен екінші жылдары» — солай оқылсын.
- Екпінді тексер: «Шығай», «Жәдік», «Жәнібек», «Тәуекел», «Есім», «Абдолла хан», «Баба сұлтан», «Бұхара», «Ходжент», «Мәуереннахр», «Самарқан», «Ташкент», «Түркістан», «Сауран», «Сырдария», «Ұлытау», «Хафиз Таныш», «Хақназар», «кәріз».
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep22_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep22_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep22_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep22_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(emo), 'эмоция')
