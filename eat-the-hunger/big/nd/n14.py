# 겹치는 14종 새 디자인. 쓴 횟수를 장부(led.json)와 실제 잔량 두 가지로 세어 170회를 넘기 전에 멈춘다
import nd
from nd import *
import fcntl,math
B0=2855;CAP=170
def bal():
    for _ in range(4):
        j=call('GET','/balance');m=re.search(r'"generations": ?([0-9.]+)',json.dumps(j))
        if m:return float(m.group(1))
        time.sleep(2)
    raise SystemExit('잔량을 못 읽음')
def led(f):
    with open('led.lock','w') as l:
        fcntl.flock(l,fcntl.LOCK_EX);d=json.load(open('led.json')) if os.path.exists('led.json') else {};r=f(d);json.dump(d,open('led.json','w'));return r
def run(n,path,b,est):
    if not os.path.exists(n+'.job'):
        used=B0-bal()
        def res(d):
            s=max(sum(d.values()),used+sum(v for k,v in d.items() if not os.path.exists(k+'.done')))
            if s+est>CAP:return False
            d[n]=est;return True
        if not led(res):return n,'한도에 닿아 멈춤'
        i=None
        for _ in range(40):
            j=call('POST',path,b);i=j.get('background_job_id')
            if i or not re.search('oncurrent|ate limit|429|too many',json.dumps(j)):break
            time.sleep(5)
        if not i:led(lambda d:d.pop(n,0));return n,json.dumps(j)[:400]
        open(n+'.job','w').write(i)
    i=open(n+'.job').read();t=time.time();r={}
    while time.time()-t<100:
        r=call('GET','/background-jobs/'+i)
        if r.get('status') in('completed','failed'):break
        time.sleep(4)
    if r.get('status') not in('completed','failed'):return n,'아직'
    u=(r.get('usage') or {}).get('generations',est);open(n+'.done','w').write(str(u));led(lambda d:d.__setitem__(n,u))
    l=r.get('last_response') or {};L=l.get('images') or ([l['image']] if l.get('image') else [])
    for z,g in enumerate(L):open(f'{n}_{z}.png','wb').write(base64.b64decode((g['base64'] if isinstance(g,dict) else g).split(',')[-1]))
    return n,r.get('status'),len(L),u,'' if L else json.dumps(r)[:300]
S14=json.load(open('_src14.json'))
HD='Redesign this character as a far more powerful, ornate and terrifying legendary version, '
G={
'wyvern':(76,'the king of all venom wyverns. Bigger wings with thick golden wing bones, torn dark teal membranes with glowing acid-green veins and hooked claws. A crown of four long swept-back black and gold horns, a tall spiky bright green crest along the neck and back, golden scale plates on the chest, shoulders and thighs, big black claws, a long tail ending in a big golden stinger blade dripping green venom, a glowing acid-green throat. The body stays teal green.'),
'phantom':(64,'the lord of all ghosts. A tall pointed hood with a silver spiked crown, a white skull mask with empty black eye sockets, a huge layered tattered robe in deep violet and pale lilac with many long torn strips waving like flames, silver shoulder armor shaped like bone wings, silver chains, bony hands, and a gigantic scythe much bigger than before with a wide glowing violet blade and a long bone handle. He floats, no legs.'),
'lich':(64,'the archlich emperor. A much bigger golden crown with tall spikes and violet gems, a white skull with empty black eye sockets, a high flared collar with golden trim, a huge layered royal purple robe with rich golden embroidery, shoulder armor made of white rib bones, a long wide cape spread behind to the left, a glowing violet spell book on a golden chain at the belt, a tall golden staff in the right hand with a big skull wrapped in a large blazing violet flame.'),
'frostgiant':(72,'the ancient king of the frost giants. A crown of tall sharp ice crystals, a long braided white beard with icicles, huge jagged ice crystal shoulder armor, a thick white fur mantle with a long torn dark blue cape behind to the left, a silver belt with a big glowing blue gem, glowing cyan runes on the arms and chest, spiked iron bracers, and a gigantic double-bladed ice battle axe twice as large with glowing cyan edges.'),
'drake':(76,'the emperor of magma dragons. Heavy black volcanic rock armor plates on the neck, back and shoulders with glowing orange lava cracks between them, a crown of five long curved black horns with glowing tips, a row of burning fire running along the neck, the spine and the tail, a chest glowing with bright lava between the scales, big black claws, a spiked burning tail club, golden rings on the horns. The body stays red orange.'),
'ifrit':(68,'the sultan of all fire spirits. Huge curved black horns with golden rings, a burning mane and beard of white and yellow fire, broad golden shoulder armor and a golden collar with red gems, golden bracers, a muscular dark red body with glowing lava cracks, a crimson sash with a golden buckle, the lower body is a big swirling pillar of blazing fire without legs, a big bright fireball in each hand.'),
'moonwolf':(72,'the great wolf that swallows the moon. A much bigger and stronger body, a long wild mane of dark blue fur with glowing silver-white tips, silver armor plates with an engraved crescent moon on the forehead, shoulders and legs, glowing constellations on the body, silver spikes along the back, a long flowing tail that ends in white starlight, big silver claws, and a big glowing golden full moon held between the fangs with a bright halo.'),
'nightreaper':(72,'the king of the night. A white skull with empty black eye sockets inside a deep pointed hood, a huge golden crescent moon halo with long spikes behind the head, a wide star-covered midnight blue robe with a long torn cape behind to the left, golden shoulder armor shaped like skulls, golden chains with a golden bell at the belt, and two huge golden scythes with long glowing yellow blades, one in each hand.'),
'abyss':(72,'the ruler of the deepest abyss. A tall crown of red coral and gold with glowing pearls, a kraken head with a long beard of tentacles, big spiked golden shell shoulder armor, a golden chest plate with a large glowing cyan gem, a long torn dark blue cape with glowing cyan edges behind to the left, many thick tentacles below with glowing cyan suckers, a huge ornate golden trident with glowing cyan prongs, and a big shining blue orb in the other hand.'),
'elderdragon':(80,'the oldest emperor of all dragons. Huge crimson wings with golden wing bones, red gems on the joints and glowing orange veins, a crown of six long golden horns, a long flowing white mane and white beard, layered golden armor plates with red gems on the chest, shoulders and legs, a row of tall golden spikes along the neck, back and tail, bright fire glowing in the chest and in the mouth, a long tail with a golden blade at the end.'),
'worldwolf':(80,'the cosmic wolf that eats worlds. A much bigger and stronger body, a giant mane and a long tail made of blazing white and light blue star fire, a body like the night sky with glowing galaxies and bright constellations, golden orbit rings around the neck and the legs, long white crystal spikes along the back, big silver claws, huge fangs biting a big green and blue planet with glowing orange cracks.'),
'lastvanguard':(76,'the undying champion of the last battle. A huge heavy silver full plate armor with rich golden trim and huge layered shoulder guards, a silver helmet with a golden crown and a very tall red plume, a white skull face with empty black eye sockets, a long torn crimson cape behind to the left, a big torn blue war banner with a golden emblem on the back, arrows and broken swords stuck in the armor, glowing golden cracks on the chest plate, a big golden broadsword in the left hand and a gigantic silver and gold lance in the right hand.'),
'abysseye':(76,'the great rift that watches all worlds. The dark rift has a thick jagged rim of glowing purple crystal blades with a tall crown of crystal spikes on top, many big black clawed hands with golden rings and golden claws pry it open from both sides, one single giant blazing orange eye with a black slit pupil and fiery red veins in the middle, small violet lightning bolts around the rim, a few small floating black stone shards. No face, no mouth, no legs.'),
'eldertitan':(84,'the first king of the titans. A colossal body of dark green mossy stone with glowing golden cracks, a big broken golden halo crown with long spikes, a long glowing cyan beard, huge shoulder armor made of white marble temple roofs with golden trim, golden bracers and a golden chest emblem with a cyan gem, a red and gold royal loincloth with a big golden buckle, and an even bigger ornate white marble temple pillar with golden rings and golden capitals carried on the shoulder.'),
}
def src14(k):
    f=S14[k]['i'];m=max(f['w'],f['h'])+6;m+=-m%4;a=np.zeros((f['h']*f['w'],4),np.uint8)
    for i,c in enumerate(f['c']):
        if c:a[i]=[int(c[j:j+2],16) for j in(1,3,5)]+[255]
    A=Image.new('RGBA',(m,m));A.paste(Image.fromarray(a.reshape(f['h'],f['w'],4)),((m-f['w'])//2,m-f['h']-2));A.save(k+'_src.png');return A
def design(k,sd=21,t=None,size=None,s=None):
    z=size or G[k][0];return run(f'D_{k}_{sd}','/edit-image-pixen',{'image':e(s or src14(k)),'description':t or HD+G[k][1]+KEEP,'width':z,'height':z,'seed':sd,'no_background':True},1)
def show14(o,L,C=7,Z=4,W=84,H=84):
    R_=Image.new('RGB',(C*W*Z,-(-len(L)//C)*H*Z),(74,92,84));g=ImageDraw.Draw(R_)
    for i,f in enumerate(L):
        m=Image.open(f).convert('RGBA') if isinstance(f,str) else f;b=m.getbbox();c=m.crop(b).resize(((b[2]-b[0])*Z,(b[3]-b[1])*Z),0);x,y=i%C*W*Z,i//C*H*Z;R_.paste(c,(x+(W*Z-c.width)//2,y+(H-2)*Z-c.height),c);g.text((x+4,y+3),(f.split('_')[1] if isinstance(f,str) else str(i))+f' {b[2]-b[0]}x{b[3]-b[1]}',fill=(255,240,90))
    R_.save(o)
from PIL import ImageDraw
if __name__=='__main__':
    K=sys.argv[1:] or list(G)
    for r in ThreadPoolExecutor(5).map(design,K):print(r,flush=True)
    b=bal();print('남은',b,'쓴',B0-b)
