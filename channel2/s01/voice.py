"""Черновая озвучка Piper (CC0): python voice.py <модель.onnx> <темп> → voice/NN.wav, voice.wav, timing.json"""
import sys,wave,json,os,numpy as np
from piper import PiperVoice,SynthesisConfig
from lines import L
V=PiperVoice.load(sys.argv[1]);ls=float(sys.argv[2]);os.makedirs('voice',exist_ok=True)
sr=V.config.sample_rate;out=[np.zeros(int(.1*sr))];t=.1;T=[]
for i,tx,p in L:
  sp=tx.replace('+','\u0301');tx=tx.replace('+','')
  print(i,''.join(''.join(s) for s in V.phonemize(sp)))
  a=np.concatenate([c.audio_float_array for c in V.synthesize(sp,SynthesisConfig(length_scale=ls))])
  k=np.where(np.abs(a)>.012)[0];a=a[max(0,k[0]-int(.02*sr)):k[-1]+int(.06*sr)]
  a=a*(.1/np.sqrt(np.mean(a[np.abs(a)>.02]**2)))
  T.append(dict(id=i,text=tx,start=round(t,3),end=round(t+len(a)/sr,3)))
  out+=[a,np.zeros(int(p*sr))];t+=len(a)/sr+p
x=np.concatenate(out);print('sec',len(x)/sr,'peak',abs(x).max())
w=wave.open('voice.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
json.dump(dict(total=len(x)/sr,lines=T),open('timing.json','w'),ensure_ascii=False,indent=0)
