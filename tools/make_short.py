#!/usr/bin/env python3
"""make_short.py — 5 вертикальных Shorts (1080x1920) из готовых серий: крючок сверху, видео 1080x1100 по центру, подпись снизу."""
import json,subprocess,os,sys
V='video'; OUT='shorts'; os.makedirs(OUT,exist_ok=True)
SH=[ # серия, файл, от id, до id, крючок, название серии
 (1,'video/out/ep01_1080p_upload_v3.mp4','139','156',['ТОҒЫЗ СЫРҒА —','ТОҒЫЗ КЕЛІН?'],'Сегіз аға'),
 (2,'video/out/ep02_1080p_upload_v4.mp4','154','181',['АРТЫҢА','ҚАРАМА!'],'Жалмауыздың егеуі'),
 (3,'video/out/ep03_1080p_upload.mp4','016','032',['ЖЫЛАН ОРДАҒА','КІРЕР МЕ ЕДІҢ?'],'Жеті жолдас'),
 (4,'video/out/ep04_upload.mp4','094','111',['АЛЫП ҚҰС СЕНІ','ЖАУ ДЕП ОЙЛАСА?'],'Самұрық'),
 (5,'video/out/ep05_upload.mp4','063','080',['ДӘУДІҢ ЖАНЫ','ҚАЙДА?'],'Шойынқұлақ'),
]
only=[int(a) for a in sys.argv[1:]]
for ep,src,a,b,hook,name in SH:
    if only and ep not in only: continue
    t=open(f'video/src/ep0{ep}/sentences.ts').read(); arr=json.loads(t[t.index('= [')+2:t.rindex(']')+1]); S={s['id']:s for s in arr}
    t0=max(0,S[a]['start']-0.3); t1=S[b]['end']+1.2; d=t1-t0
    ov=f'{OUT}/ov{ep}.png'
    subprocess.run(['npx','remotion','still','ShortOverlay',os.path.abspath(ov),'--image-format=png','--props='+json.dumps({'hook':hook,'ep':ep,'name':name},ensure_ascii=False)],cwd=V,check=True,capture_output=True)
    fc=('[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,gblur=sigma=28,eq=brightness=-0.18[bg];'
        '[b]scale=-2:1100,crop=1080:1100[fg];[bg][fg]overlay=0:410[v1];[v1][1:v]overlay=0:0,'
        f'fade=t=in:st=0:d=0.3,fade=t=out:st={d-0.6:.2f}:d=0.6,format=yuv420p[v];'
        f'[0:a]afade=t=in:st=0:d=0.3,afade=t=out:st={d-0.8:.2f}:d=0.8[au]')
    out=f'{OUT}/short{ep:02d}.mp4'
    subprocess.run(['ffmpeg','-nostdin','-y','-v','error','-ss',f'{t0:.2f}','-t',f'{d:.2f}','-i',src,'-i',ov,'-filter_complex',fc,'-map','[v]','-map','[au]',
        '-c:v','libx264','-crf','20','-preset','medium','-tune','animation','-r','30','-c:a','aac','-b:a','192k','-movflags','+faststart',out],check=True)
    print(out, f'{d:.1f}s')
