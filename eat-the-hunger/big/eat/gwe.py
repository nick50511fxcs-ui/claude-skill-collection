# python3 gwe.py 형태:씨앗.. : 포식(먹기) 동작 8장. 첫 장면은 게임의 대기 그림을 80x80에 놓은 것
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'../..'))+'/'
import os,sys,time,json,re,base64
R=ROOT+'';sys.path[:0]=[R+'big/eat',R+'big',R+'pl']
from rs import *
os.chdir(R+'big/eat')
from see0 import im
T='No motion blur, no trails, no flash, no dust, no text. Keep the same character design, colors, outline and pixel art style, same size. The feet stay on the ground at the same place. Plain empty background. Side view facing right.'
H=lambda n,w='':f'Devouring prey greedily, a strong eating animation. The {n} crouches down to the right and reaches to the ground with the free hand, grabs a big chunk of raw red meat on a bone, lifts it to the wide open mouth, bites into it with the teeth, jerks the head back and tears a piece off, then chews with full cheeks and swallows. The whole body moves: the knees bend low, the back curves, the head thrusts forward and pulls back. {w}'+T
A=lambda n,w='':f'Devouring prey greedily, a strong eating animation. The {n} lowers the front of the body and the head down to the ground on the right side, opens the jaws wide, bites into something on the ground, braces the front legs, shakes the head and jerks it up and back to tear a piece off, then lifts the head high, chews and swallows. The whole body moves: the shoulders drop low, the back legs push, the neck stretches forward and pulls back. The ground stays empty. {w}'+T
S=lambda n,w='':f'Engulfing and digesting prey. The {n} has no face, no eyes and no mouth. The jelly body leans far to the right, stretches forward along the ground like a big wave and folds over the spot in front of it, covers it completely as a low wide dome, then squeezes together with bubbles rising inside, swells up fat and round, and wobbles back to its normal shape at the starting place. The body stays one single connected blob of jelly. {w}'+T
B=lambda n,w='':f'Sucking the soul out of prey. The {n} bends the knees and leans far forward to the right, stretches the free bony hand with spread fingers down over the ground, then pulls the hand up in a claw to the skull while the jaw opens wide and inhales deeply, the chest rises, the head tilts back up, the ribs swell, then the jaw snaps shut and the body straightens up. The whole body moves. The eye sockets stay empty and dark. No glowing beam. {w}'+T
H2=lambda n,w='':f'Eating a big chunk of raw red meat greedily. First the {n} bends down low to the right and picks the meat up from the ground with the free hand. Then it pushes the meat straight into its wide open mouth: the meat touches the face and hides the mouth, the teeth bite deep into it. The head jerks back hard and tears a piece off, the cheeks are full. Then the meat is pressed into the mouth a second time and gets smaller. At the end the whole meat is eaten, the hand is empty and it swallows with closed mouth. The meat stays in the hand close to the face all the time, it never flies away. {w}'+T
A2=lambda n,w='':f'Eating from the ground like a hungry beast. The {n} drops the head straight down until the nose touches the ground in front of the front paws, the front legs bend, the shoulders are very low, the hips and the tail are high up. Down there the jaws open wide and bite, the head shakes and tugs hard backward, the back legs brace. The head stays down at the ground for most of the time. Only at the end the head comes up again and it swallows. The ground stays empty. {w}'+T
B2=lambda n,w='':f'Sucking in the soul of prey, big clear body movement. The {n} crouches very deep with bent knees and leans far forward to the right, the free arm reaches down until the spread fingers touch the ground, the jaw drops wide open. Then the hand scoops upward to the open mouth like drinking from a cup, the whole body rises and arches backward, the skull tips far back and looks up to the sky with the jaw hanging open, the ribs stick out. Then the jaw snaps shut and the body stands straight again. The eye sockets stay empty and dark. {w}'+T
F={'hob':(H2,'green goblin with a wooden club','The wooden club stays in the other hand. '),'ogrelord':(H,'fat ogre king with crown and red cape','The spiked golden mace stays in the other hand. '),
'direwolf':(A2,'dark blue dire wolf',''),'drake':(A,'orange dragon with a long neck',''),
'slm':(S,'blue slime with small bones inside','The small bones stay inside. '),'queen':(S,'green slime queen with a golden crown and glowing eggs inside','The crown stays on top. '),
'skl':(B2,'small white skeleton with a bone club','The bone stays in the other hand. '),'lich':(B,'lich king skeleton in a purple robe with a golden crown','The staff with the purple skull stays in the other hand. ')}
def first(k):
    p=f'{k}_e0.png'
    if not os.path.exists(p):
        f=json.load(open('_b.json'))[k+'_i'];on=[i%f['w'] for i,c in enumerate(f['c']) if c];lo=min(on)-f['ox'];hi=max(on)-f['ox'];fx=max(4-lo,min(34,75-hi));im(f,fx=fx,fy=74).save(p);json.dump(fx,open(f'{k}_e0.json','w'))
    return Image.open(p).convert('RGBA')
def run(a):
    k,sd=a.split(':');n=f'{k}_e_{sd}'
    if os.path.exists(n+'_8.png'):return n,'있음'
    f,d,w=F[k];t=f(d,w);b={'first_frame':e(first(k)),'action':t,'frame_count':8,'no_background':True,'seed':int(sd)}
    for _ in range(20):
        j=call('POST','/animate-with-text-v3',b);i=j.get('background_job_id')
        if i or not re.search('oncurrent|ate limit|429',json.dumps(j)):break
        time.sleep(6)
    if not i:return n,json.dumps(j)[:300]
    open(n+'.job','w').write(i);t=time.time()
    while time.time()-t<500:
        time.sleep(4);r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
    L=(r.get('last_response') or {}).get('images') or []
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
    return n,r.get('status'),len(L),r.get('usage')
if __name__=='__main__':
    for k,(f,d,w) in F.items():assert len(f(d,w))<=1000,(k,len(f(d,w)))
    for r in ThreadPoolExecutor(4).map(run,sys.argv[1:]):print(r,flush=True)
