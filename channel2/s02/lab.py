import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../engine'))
from horse import *;import time
O=sys.argv[1];sc=reset(420,520,10,world='#9CC3CC',strength=.6);t=time.time();h=Horse();print('build',time.time()-t,len(h.body.data.vertices))
box((20,20,.1),mat('#8B8578',.9),loc=(0,0,-.05));light('AREA',(-3,-4,4),(0,-.3,1.2),420,'#FFE3BD',2);light('AREA',(4,-1,3),(0,0,1.2),160,'#9FD3E6',2);light('AREA',(0,4,4),(0,0,1.4),200,'#FFFFFF',2)
cam=camera()
V_=[('side',(4.6,-.2,1.5),(0,-.2,1.05),40,{}),('q',(1.9,-3.6,1.9),(0,-.5,1.2),40,dict(legs={'fr':(-.75,1.25,.5)},neck=(.1,.25),head=(0,.2,0))),('face',(.55,-2.7,1.85),(0,-1.1,1.72),50,dict(neck=(.0,.0),head=(-.1,.15,.1),ears=(.2,1)))]
for n,c,g,l,k in V_:
    t=time.time();h.pose(**k);print('pose',time.time()-t);h.face(look=(0,0));aim(cam,c,g,lens=l);sc.render.filepath=f'{O}/{n}.jpg';bpy.ops.render.render(write_still=True)
