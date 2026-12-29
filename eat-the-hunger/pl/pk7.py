from PIL import Image
import json
from collections import deque
pk=json.load(open('pk.json'))
def big(m):
    q=m.load();seen=set();best=[]
    for y in range(m.height):
        for x in range(m.width):
            if (x,y) in seen or not q[x,y][3]:continue
            C=[(x,y)];seen.add((x,y))
            for a,b in C:
                for i in(-1,0,1):
                    for j in(-1,0,1):
                        u=(a+i,b+j)
                        if 0<=u[0]<m.width and 0<=u[1]<m.height and u not in seen and q[u][3]:seen.add(u);C.append(u)
            if len(C)>len(best):best=C
    r=Image.new('RGBA',m.size);o=r.load()
    for u in best:o[u]=q[u]
    return r
m=Image.open('SB_10.png').convert('RGBA');q=m.load();D,M=(58,30,92,255),(80,40,124,255)
for x0,y0,x1,y1 in((15,18,20,23),(22,18,26,23),(16,24,26,31)):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1):
            if q[x,y][3]:q[x,y]=D
for x,y in((17,20),(18,20),(17,21),(24,27),(23,28),(24,28)):q[x,y]=M
m.save('E_mimicking.png');pk['mimicking']='E_mimicking'
m=Image.open('GB_36.png').convert('RGBA');q=m.load()
for y in range(m.height):
    for x in range(m.width):
        r,g,b,a=q[x,y]
        if a and x>27 and y>17 and (g>r+12 and g>b+40 or (g>150 and b<110)):q[x,y]=(0,0,0,0)
m=big(m);m.save('E_bonedragon.png');pk['bonedragon']='E_bonedragon'
m=big(Image.open('SB_3.png').convert('RGBA'));m.save('E_livingnest.png');pk['livingnest']='E_livingnest'
for k,i in zip('hundred berg rakshasa yaksha archlich archdemon elemental vamplord bonedragon reaper shadowlord direwolf basilisk drake'.split(),(0,1,2,3,32,5,6,21,None,9,10,11,12,13)):
    if i is not None:pk[k]=f'GB_{i}'
for i,k in enumerate('sunslime stormeye plaguemother'.split()):pk[k]=f'SB_{i}'
pk['crystalfort']='SB_5'
for k,i in zip('marshal thousandhand walkingtomb seadragon lighthouse maestro'.split(),(42,31,32,39,34,35)):pk[k]=f'SB_{i}'
for i,k in enumerate('m_lizard m_ash m_fhound m_obs'.split()):pk[k]=f'GB_{42+i}'
for i,k in enumerate('n_witch n_smith n_fox n_knight'.split()):pk[k]=f'GB_{54+i}'
json.dump(pk,open('pk.json','w'))
L=[pk[k] for k in 'mimicking bonedragon livingnest archlich reaper m_lizard n_witch n_fox'.split()]
W=Image.new('RGB',(8*252,252),(74,92,84))
for i,n in enumerate(L):
    m=Image.open(n+'.png').convert('RGBA').resize((252,252),0);W.paste(m,(i*252,0),m)
W.save('z3.png')
