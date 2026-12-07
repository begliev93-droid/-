# ASR-проверка построчных mp3: python3 tools/asr_check.py <ep_dir> <audio_dir> [model]
import sys,glob,os,re,difflib,subprocess,numpy as np
from faster_whisper import WhisperModel
ep,ad=sys.argv[1],sys.argv[2]; mdl=sys.argv[3] if len(sys.argv)>3 else 'medium'
L={l.split('\t')[0]:l.split('\t')[3].strip() for l in open(f'{ep}/voice/lines.tsv') if re.match(r'\d{3}\t',l)}
m=WhisperModel(mdl,device='cpu',compute_type='int8')
norm=lambda s: re.sub(r'[^а-яәіңғүұқөһё ]','',s.lower().replace('-',' ')).split()
for f in sorted(glob.glob(f'{ad}/**/*.mp3',recursive=True)+glob.glob(f'{ad}/**/*.wav',recursive=True)):
    i=os.path.basename(f)[:3]
    a_=np.frombuffer(subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    try: seg,_=m.transcribe(a_,language='kk',beam_size=5,vad_filter=False)
    except Exception as e: print(i,'ERR',e,flush=True); continue
    hyp=' '.join(s.text for s in seg)
    a,b=norm(L[i]),norm(hyp)
    r=difflib.SequenceMatcher(None,' '.join(a),' '.join(b)).ratio()
    last=difflib.SequenceMatcher(None,a[-1],b[-1] if b else '').ratio() if a else 0
    fl=('⚠' if r<0.75 or last<0.6 else 'ok')
    print(f'{i} {fl} sim={r:.2f} last={last:.2f}\n   ТЕКСТ: {L[i]}\n   ASR:   {hyp.strip()}',flush=True)
