"""Обложки ролика: python cover.py ШИРИНА СЭМПЛЫ ПАПКА [A B C]"""
import sys;W,N,OUT=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3];Q=sys.argv[4:] or 'ABC'
from film import *
os.makedirs(OUT,exist_ok=True);sc=reset(W,W*16//9,N,world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.view_settings.exposure=.25;sc.render.image_settings.file_format='PNG';cam=camera();cs=Yard();h=cs.h
for k in Q:
    cam.data.dof.use_dof=False;cam.data.shift_y=0
    if k=='A':      # конь с мелом-примером: крупно, смотрит на нас
        cs.frame('s01',.6,3.1,cam,.6);vis('horse','bd','t3+4','t=');cs.bd.matrix_basis=M.Translation((.40,-1.0,1.36))@M.Rotation(-.10,4,'Z')
        h.pose(root=(-.30,0,0),neck=(.06,-.05),head=(.05,-.02,.16),ears=(.1,.5));h.face(up=1,look=(.05,0),smile=.8);aim(cam,(.06,-3.95,1.66),(.07,-1.1,1.60),lens=41);cam.data.shift_y=.14
    if k=='B':      # конь косится на человека в шляпе
        cs.frame('s15',1.,3.,cam,42.);vis('horse','A','hA');h.pose(neck=(.10,0),head=(.06,-.0,0),ears=(0,0));h.face(up=.8,look=(-.2,.1),smile=.3)
        PP(cs.A,(0,-2.20,0),pi,lean=.10,head=(.10,-.35,0));cs.A.face(up=1,brow=.9,sad=.4,gaze=(3,-2.0,1.5));aim(cam,(2.75,-2.05,1.60),(0,-1.68,1.56),lens=42);cam.data.shift_y=.15
    if k=='C':
        cs.frame('s07',1.1,2.5,cam,18.);h.face(up=1,look=(.1,0),smile=-.3);aim(cam,(.03,-4.15,1.60),(0,-1.3,1.58),lens=43);cam.data.shift_y=.14
    if k!='B':
        for o in h.tail:o.hide_render=True
    sc.render.filepath=f'{OUT}/{k}.png';bpy.ops.render.render(write_still=True)
