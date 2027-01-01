"""Обложки ролика: python cover.py ШИРИНА СЭМПЛЫ ПАПКА [A B C]"""
import sys;W,N,OUT=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];Q=sys.argv[4:] or 'ABC'
from film import *
os.makedirs(OUT,exist_ok=True);sc=reset(W,W*16//9,N,world='#1B4048',strength=.35);sc.cycles.use_adaptive_sampling=False;sc.view_settings.exposure=.3;sc.render.image_settings.file_format='PNG';cam=camera();cs=Op();P=cs.p
# план, время, длительность, сдвиг кадра (вверх место под текст), объектив, лицо
V_={'A':('s01',2.4,4.2,.13,1.0),'B':('s09',1.1,2.2,.12,.92),'C':('s02',1.7,2.3,.10,1.15)}
for k in Q:
    sh,t,d,sy,z=V_[k];cam.data.dof.use_dof=False;cam.data.shift_y=0;cs.frame(sh,t,d,cam);P.face(up=1,brow=.9,sad=.55,frown=0,blink=0,gaze=cam.location if k!='A' else None,**({'look':(0,0)} if k!='A' else {}));cam.data.shift_y=sy;cam.data.lens*=z
    if k=='A':cs.frame(sh,t,d,cam);P.face(up=1,brow=.8,sad=.5,blink=0,gaze=V(cs.mir.matrix_world.translation));cam.data.shift_y=sy;cam.data.lens*=.9
    sc.render.filepath=f'{OUT}/{k}.png';bpy.ops.render.render(write_still=True)
