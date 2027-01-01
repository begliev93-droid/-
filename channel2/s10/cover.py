"""python cover.py ШИРИНА СЭМПЛЫ OUT.png ШРИФТ.ttf"""
import sys;W,N,OUT,FT_=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3],sys.argv[4]
from film import *
from coverlib import finish
sc=reset(W,W*16//9,N,world='#A8D0D6',strength=.55);sc.cycles.use_adaptive_sampling=False;sc.view_settings.exposure=.2;sc.render.image_settings.file_format='PNG';cam=camera();cs=World()
for _ in (0,1):
    cs.frame('g09',2.25,3.75,cam)
cam.data.dof.use_dof=False
sc.render.filepath=OUT+'.raw.png';bpy.ops.render.render(write_still=True)
finish(OUT+'.raw.png',OUT,FT_,'НЕ ВЛЕЗАЕТ','В КОРАБЛЬ')
