# 새 디자인 시안: python3 nd.py 씨앗 형태.. (한 장에 1회). 이번 시안 전체(디자인과 동작)를 합쳐 15회를 넘지 않게 멈춘다
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import os,sys,time,json,re,base64,glob,threading
R=ROOT+'';sys.path[:0]=[R+'big',R+'pl']
from rs import *
os.chdir(R+'big/nd');LIM=0;lk=threading.Lock();RES=[0];SRC=json.load(open('_src.json'))
KEEP=' Keep the same character, the same pose and the same feet on the ground, side view facing right, full body inside the picture. Chunky low-resolution pixel art game sprite, big readable pixels, thick near-black outline, flat 3-4 tone shading, few strong colors, very clear silhouette, no smooth gradients, no blur, no ground, no shadow.'
D={
'deathknight':((48,48),(64,64),'Redesign this death knight as a far more powerful, ornate and terrifying legendary champion. Tall crown helmet with long black spikes and a mane of blue ghost fire streaming backwards from the top. Huge layered shoulder plates shaped like horned skulls with silver edges. Heavy black plate armor with engraved glowing ice-blue runes on the chest, belt and legs, spiked gauntlets, silver trim. Long torn royal blue cape flowing behind to the left. A giant two-handed greatsword, much bigger and wider than before, with a jagged glowing ice-blue blade and a skull on the guard, held low in front with the tip to the right.'),
'bonedragon':((60,60),(76,76),'Redesign this skeleton dragon as a far more powerful, ornate and terrifying ancient bone dragon. Bigger wide open wings with thick bone fingers, sharp claws at the tips and torn glowing violet membranes with bright purple veins. A crown of four long curved horns on a heavy horned dragon skull with big fangs, black empty eye sockets. A burning purple soul fire inside the ribcage shining between the ribs. Long row of sharp bone spikes along the neck, back and tail, spiked bone shoulder plates, big claws, golden bands on the horns and tail.'),
'demonking':((52,52),(76,76),'Redesign this demon king as a far more powerful, ornate and majestic lord of all demons. Enormous curved ivory horns with golden rings, a big black sun with a blazing golden corona floating between the horns, a golden crown. Huge layered shoulder armor in black and gold with spikes and a demon skull on each shoulder. Long royal dark purple robe with rich golden embroidery, a wide torn cape with crimson lining spread behind, red front cloth with a big golden eye, golden belt and chains, clawed golden gauntlets, big blazing violet flames in both raised hands.'),
}
def src(k):
    f=SRC[k];(W,H)=D[k][0];a=np.zeros((f['h']*f['w'],4),np.uint8)
    for i,c in enumerate(f['c']):
        if c:a[i]=[int(c[j:j+2],16) for j in(1,3,5)]+[255]
    m=Image.fromarray(a.reshape(f['h'],f['w'],4),'RGBA');A=Image.new('RGBA',(W,H));A.paste(m,((W-f['w'])//2,H-f['h']-2));A.save(k+'_src.png');return A
def job(n,path,b):
    if not os.path.exists(n+'.job'):
        with lk:
            if len(glob.glob('*.job'))+RES[0]>=LIM:return n,'한도'
            RES[0]+=1
        i=None
        for _ in range(30):
            j=call('POST',path,b);i=j.get('background_job_id')
            if i or not re.search('oncurrent|ate limit|429',json.dumps(j)):break
            time.sleep(6)
        with lk:
            RES[0]-=1
            if i:open(n+'.job','w').write(i)
        if not i:return n,json.dumps(j)[:400]
    i=open(n+'.job').read();t=time.time();r={}
    while time.time()-t<100:
        r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
        time.sleep(4)
    l=r.get('last_response') or {};L=l.get('images') or ([l['image']] if l.get('image') else [])
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode((g['base64'] if isinstance(g,dict) else g).split(',')[-1]))
    return n,r.get('status'),len(L),r.get('usage'),'' if L else json.dumps(r)[:400]
if __name__=='__main__':
    sd=sys.argv[1]
    def go(k):s,t,d=D[k];return job(f'D_{k}_{sd}','/edit-image-pixen',{'image':e(src(k)),'description':d+KEEP,'width':t[0],'height':t[1],'seed':int(sd),'no_background':True})
    for r in ThreadPoolExecutor(3).map(go,sys.argv[2:]):print(r,flush=True)
    print('쓴 횟수',len(glob.glob('*.job')))
