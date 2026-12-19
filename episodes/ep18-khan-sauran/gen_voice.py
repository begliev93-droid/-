# ep18 озвучка пакеті — ӘР ДАУЫСҚА БІР ФАЙЛ (ep16–17 тәсілі):
# voice/by_voice/NN_<voice>.txt — тек сөздер, реплика арасы бос жол; эмоциялар өз орнында (тегімен).
# voice/order.tsv — менің бөлуіме арналған тізім; README.md; audio/emo.json; zip.
import os, json, zipfile, shutil
from lines import L
K = {'НАРРАТОР':'narrator','АҚЖОЛ':'akzhol','АНАСЫ':'ana','КЕРЕЙ':'kerey','ЖӘНІБЕК':'zhanibek','ТӨЛЕУ':'toleu',
     'ҚАРАБАЙ':'qarabai','БЕКБОЛАТ':'bekbolat','ШЕЙХ':'sheikh','ШАЙБАНИ':'shaybani','ЕРЕНШІ':'erenshi','ШЕБЕР':'sheber','АЙША':'aisha'}
VD = {  # голос: (кейіпкер, сипаттама, EN)
 'narrator':('Нарратор','ep12–17-дегімен БІРДЕЙ (арнаның дауысы)','Calm, warm, dramatic male storyteller, deep baritone, measured pace.'),
 'akzhol':('Ақжол, ≈33–36','ep18-дегі ДАУЫС, тағы сәл есейген: салмақты ер адам; Айшамен ұялып сөйлейді, анасымен жылы','Same voice as before, now a mature man about 34: steady, warm, a little lower; shy and tender with Aisha.'),
 'ana':('Анасы, ≈56–60','ep18-дегі ДАУЫС, сәл егде: жұмсақ, дана; немересіне өте нәзік','Kazakh mother now about 58, same soft warm voice slightly older; wise, very tender to her newborn grandson.'),
 'kerey':('Керей, қарт хан','ep14–17-дегі ДАУЫС, бірақ ҚАРТАЙҒАН: сабырлы, дана, баяу','Same wise khan, now an old man: calm, slower, deep and gentle.'),
 'zhanibek':('Жәнібек, қарт','ep14–17-дегі ДАУЫС, қартайған: кеңесте нық; ұлы өлгенде — қайғылы, үні дірілдейді','Same bold sultan, now older; firm in council, then broken with grief, voice trembling.'),
 'toleu':('Төлеу, ≈20','ЕНДІ БОЗБАЛА: жігерлі, асығыс, әзілқой; жеңілгенде ренжіген; соңында құдықта шыңғырады','Young man about 20, eager, impulsive, funny; frustrated after defeat, sad at the grave, panicked and comic at the end.'),
 'qarabai':('Қарабай, ≈54','ep15–17-дегімен БІРДЕЙ, сәл қартайған: жуан, қызба, ақкөңіл','Stout elder, thick gruff booming voice, hot-tempered but kind, a bit older.'),
 'bekbolat':('Бекболат, ≈27','ep18-дегі ДАУЫС: ойлы, байсалды жігіт','Thoughtful man about 27, calm and reflective.'),
 'sheikh':('Шейх (АҢЫЗ)','ЖАҢА: қарт дінбасы, асықпайтын, жұмсақ, мағыналы','Old Sufi sheikh, slow, soft, meaningful voice, gentle authority.'),
 'shaybani':('Мұхаммед Шайбани, 19','ЖАҢА: жас, тәкаппар, суық, ақылды; жымиып сөйлейді','Young prince of 19, proud, cold and clever, speaks with a slight smirk.'),
 'erenshi':('Еренші сұлтан, ≈30','ЖАҢА: Жәнібектің үлкен ұлы; нық, әмірлі, әділ қолбасшы','Sultan about 30, commanding, firm and just battlefield voice.'),
 'sheber':('Кәрізші шебер, қарт','ЖАҢА: Сауранның қарт шебері; мейірімді, баяу, әзілқой','Old master of underground water channels, kind, slow, humorous grandfatherly voice.'),
 'aisha':('Айша, ≈24','ЖАҢА: шебердің қызы, қала қызы; жұмсақ, жылы, сәл ойнақы','Young woman about 24, soft, warm, slightly playful city girl.'),
}
def find(prefix):
    for i,(v,t,_) in enumerate(L,1):
        if t.startswith(prefix): return f'{i:03d}'
    raise SystemExit('жоқ: '+prefix)
E = [ # (якорь-мәтін, after/before, голос, тег, мәтін, сипат)
 ('Аға, қаланы алу оңай','before','ТӨЛЕУ','[battle cry]','Һей-һей!','жігерлі айқай'),
 ('Төлеу, қақпаны бұзсаң','before','АҚЖОЛ','[amused chuckle]','Һм-һм...','күлімсіреп'),
 ('Міне, бұл — нағыз одақ','after','ҚАРАБАЙ','[hearty laugh]','Ха-ха-ха!','қарқылдап күлу'),
 ('Онда неге бірігеміз?','before','ҚАРАБАЙ','[confused hum]','Хм?','таңырқап'),
 ('Сенім — киіз сияқты','before','АНАСЫ','[soft sigh]','Ех...','жұмсақ күрсіну'),
 ('Түсіндім, тақсыр','after','ШАЙБАНИ','[cold smirk]','Һм.','суық мысқыл'),
 ('Кеше ғана көмектесемін','before','АҚЖОЛ','[scoffs]','Пф!','менсінбей'),
 ('Әне! Қашты!','before','ТӨЛЕУ','[excited laugh]','Ха-ха! Жеңдік!','қуанып'),
 ('Қақпаны ашты!','after','ҚАРАБАЙ','[greedy laugh]','Һа-ха!','қызығып күлу'),
 ('Тоқта! Бүгін бұл қала','before','ЕРЕНШІ','[sharp shout]','Әй!','қатаң айқай'),
 ('Ата, сонда сіз өмір бойы','before','ТӨЛЕУ','[amazed]','Ой-бу...','таңғалып'),
 ('Алма жеген адам','after','ШЕБЕР','[warm chuckle]','Һе-һе...','жылы күлкі'),
 ('Бәрі бітті. Біз жеңілдік','before','ТӨЛЕУ','[frustrated groan]','А-а-а!','ызаланып'),
 ('Қала қайта салынады','before','ЖӘНІБЕК','[quiet sob]','Ыһ...','үнсіз жылау'),
 ('Сен далалықсың ғой','after','АЙША','[soft giggle]','Хи-хи...','жұмсақ күлкі'),
 ('Ата, сіз маған жолды','before','ТӨЛЕУ','[sad sigh]','Ех, ата...','мұңды күрсіну'),
 ('Сырым, сенің атаң','before','АНАСЫ','[tender laugh]','Ай, құлыным...','нәзік күлкі'),
 ('Ата, бәрі жақсы! Су таптым','after','ТӨЛЕУ','[panicked yelp]','Ойбай-ау! Шығарыңдар!','шыңғырып'),
 ('Ата, бәрі жақсы! Су таптым','after','ШЕБЕР','[laughing]','Ха-ха! Бақа да кәріздің шебері!','күліп'),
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
R=f'''# Озвучка: «Қазақ хандығы. 5-бөлім: Сауран» (ep18)
ӘР КЕЙІПКЕРГЕ — БІР файл, БІР mp3 (ep16–17-дегідей).
- `by_voice/` ішіндегі әр `.txt` файлдың мәтінін генераторға тұтас қой → бір mp3 етіп сақта, аты бірдей (`02_toleu.txt` → `02_toleu.mp3`).
- Файлда тек сөздер бар. Репликалардың арасы — бос жол. Генераторда «абзац арасындағы пауза» болса, 1–1.5 с қой. Мен әр сөзді ASR-мен тексеріп, өзім бөлемін.
- Жақша ішіндегі ағылшын тегтер (`[soft giggle]` т.б.) — эмоция нұсқаулары, оқылмайды. Генераторың тегті оқып жіберсе, тегті өшіріп, тек сөзін қалдыр.
- Қайтарғанда: {len(order)} mp3 (немесе ZIP).

| Файл | Кейіпкер | Дауыс | Реплика |
|---|---|---|---|
''' + '\n'.join(rows) + '''

Ескерту:
- Жыл өткен сайын кейіпкерлер есейеді (1469 → 1474): Ақжол ≈33–36 (әке болады), Төлеу ≈20 (бозбала), Анасы ≈56–60, Керей мен Жәнібек — қарттар. Дауыстар таныс болсын, бірақ жасқа сай.
- ЖАҢА дауыстар: Шейх, Шайбани, Еренші, Шебер (кәрізші), Айша — сипаттамасы `dauys_sipattama.md` ішінде.
- Сабақтар («Бірінші сабақ...» — «Оныншы сабақ...») — баяу, жылы, салмақты.
- Махмұд сұлтанның қазасы, Жолбасшының өлімі — тыныш, құрметпен, асыра драмасыз.
- Нарратордың соңғы абзацы (Төлеу құдықта) — әзіл, жымиып.
- Сандар сөзбен жазылған («бір мың төрт жүз алпыс тоғызыншы / жетпісінші / жетпіс бірінші / жетпіс үшінші», «жетпіс үш — жетпіс төртінші», «он тоғыз», «он бес») — солай оқылсын.
- Екпінді тексер: «Шайх-Хайдар», «Ибақ», «Ямғұршы», «Мұхаммед-Мазид тархан», «Мәуереннахр», «Самарқанд», «Бұхара», «Еренші», «Созақ», «Сауран», «Соғұлық», «Бұрындық», «кәріз», «Сырым», «Қожа Ахмет Ясауи».
- Эмоция дыбысы мен келесі реплика арасында кішкене үзіліс болса, бөлу оңай болады.
- ❌ Жұрттың шуы, топтың айғайы жоқ — тек жеке дауыстар.
'''
open(f'{V}/README.md','w',encoding='utf-8').write(R)
D=['# Дауыс сипаттамасы (EN — генераторға)']+[f'- **{k}** — {VD[k][0]}: {VD[k][2]}' for k in order]
open(f'{V}/dauys_sipattama.md','w',encoding='utf-8').write('\n'.join(D)+'\n')
with zipfile.ZipFile(f'{V}/ep18_ozvuchka.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(os.listdir(f'{V}/by_voice')): z.write(f'{V}/by_voice/{f}',f'ep18_ozvuchka/{f}')
    z.write(f'{V}/README.md','ep18_ozvuchka/README.md'); z.write(f'{V}/dauys_sipattama.md','ep18_ozvuchka/dauys_sipattama.md')
print('ok', len(order), 'файл,', len(L), 'реплика +', len(E), 'эмоция')
