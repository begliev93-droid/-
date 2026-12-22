# ep20 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ; әр реплика басында иесінің тон тегі (audio/tones.json):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','ТӨЛЕУ':'toleu','АҚЖОЛ':'akzhol','ҚАСЫМ':'qasym','СЫРЫМ':'syrym','ЕСЕН':'esen','АЙША':'aisha',
     'ҚАТТАБЕК':'kattabek','САИД ХАН':'said','ХАЙДАР':'haidar','КӨРШІ':'kuandyq','БИ':'bi'}
VD = {
 'narrator':('Нарратор','ep12–19-дағымен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'toleu':('Төлеу, 61 → 70','ep19-дағы ДАУЫС, ҚАРТАЙҒАН: әзілқой кәрізші шебер, ойнақы, сәл қарлығыңқы','Same funny character, now 61–70: playful, excitable old craftsman, slightly raspy.'),
 'akzhol':('Ақжол, 75 → 84','ep19-дағы ДАУЫС, ӨТЕ ҚАРТ: ақ сақалды дана, баяу, жылы; соңында аманат — тебіреніп','Same voice, now a very old wise man (75–84): slow, warm, deep; deeply moved in the final scene.'),
 'qasym':('Қасым хан, ≈67','ep19-дағы ДАУЫС, ЕСЕЙГЕН: енді ақ сақалды хан — сабырлы, әділ, қарапайым, жылы','Same hero, now an old khan about 67: calm, just, humble and warm; firm when giving rules.'),
 'syrym':('Сырым, 39 → 47','ep19-дағы ДАУЫС: ересек жүзбасы, ұстамды; ұлына жылы','Same warrior, now a mature commander (around 40): composed, warm with his son.'),
 'esen':('Есен, 11 → 20','ЖАҢА: Сырымның ұлы; басында 11 жасар бала (өкпешіл, қызығушы), соңында 20-ға таяу жігіт (ақырын, тебіренген)','Son of Syrym: an 11-year-old boy at first (pouty, curious), at the end a young man of about 20 (quiet, moved).'),
 'aisha':('Айша, 66 → 75','ep19-дағы ДАУЫС, ҚАРТАЙҒАН: жұмсақ, мейірімді әже; сыбырға жақын','Same woman, now a grandmother (66–75): soft, tender, almost whispering.'),
 'kattabek':('Қаттабек, Сайрам әкімі','ЖАҢА: орта жастағы қала билеушісі, сыпайы, дипломат (1 реплика)','Middle-aged city governor: polite, diplomatic, respectful.'),
 'said':('Сұлтан Саид хан, ≈26','ЖАҢА: жас Моғолстан ханы, сыпайы, көңілді, қонақ','Young khan about 26: courteous, cheerful, respectful guest.'),
 'haidar':('Мұхаммед Хайдар, 14 жас','ЖАҢА: жасөспірім, таңырқағыш, батыл сұрақ қояды','A 14-year-old youth: amazed, curious, boldly asks questions.'),
 'kuandyq':('Қуандық (көрші), ≈50','ЖАҢА: ашуланшақ, бірақ кейін ұялып кешірім сұрайды','Neighbour around 50: hot-tempered and defensive, then humble and apologetic.'),
 'bi':('Би, ≈80','ЖАҢА: ақсақал би — баяу, салмақты, әділ','Old judge about 80: slow, weighty, fair and calm.'),
}
TAG = {'E01':'[surprised]','E02':'[happy laugh]','E03':'[amazed gasp]','E04':'[warm laugh]','E05':'[chuckle]','E06':'[soft giggle]',
       'E07':'[thoughtful hum]','E08':'[angry huff]','E09':'[exclaims]','E10':'[embarrassed laugh]','E11':'[delighted gasp]','E12':'[warm chuckle]',
       'E13':'[sad sigh]','E14':'[quiet sob]','E15':'[moved breath]','E16':'[moved hum]','E17':'[moved sigh]','E18':'[hearty laugh]'}
from lines import T
TONE=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'audio/tones.json'),encoding='utf-8'))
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
R=f'''# Озвучка: «Қазақ хандығы. 7-бөлім: Қасым хан» (ep20)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–19-дағыдай).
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
- Уақыт 1512 → 1521: Ақжол 75 → 84, Айша 66 → 75, Төлеу 61 → 70, Сырым 39 → 47, Есен 11 → 20 (Есеннің 011, 040 — бала; 060, 063 — жасөспірім; 071–079 — жігіт).
- ЖАҢА дауыстар: Есен, Қаттабек, Саид хан, Хайдар, Қуандық, Би. Сипаттамасы — `dauys_sipattama.md`.
- Сандар сөзбен: «бір мың бес жүз он екінші / он үшінші / он сегіз / жиырма бірінші», «он төрт», «отыз», «жиырма» — солай оқылсын; «1 000 000» экранда ғана, дауыста — «миллион».
- Екпінді тексер: «Қасым», «Қаттабек», «Сайрам», «Ташкент», «Самарқанд», «Сұлтан Саид хан», «Моғолстан», «Мұхаммед Хайдар Дулати», «Тарих-и Рашиди», «Шайбани», «Шу», «Сырдария», «Жетісу», «Ұлытау», «Қуандық», «кәріз», «Сарайшық», «Жайық», «Есім», «Жеті жарғы», «Әбілқайыр», «Бетпақдала», «Сауран».
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep20_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep20_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep20_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep20_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(emo), 'эмоция')
