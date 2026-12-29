# 거인과 용의 몸을 차수에 맞게 키운다 (1회씩). python3 rsall.py [형태:세기:씨앗 ..]
from rs import *
from ext import G
import glob,os
TI=dict(troll=4,ogre=4,ogremage=4,giant=4,rocktroll=5,oni=5,minotaur=5,cyclops=6,frostgiant=6,firegiant=6,berg=7,titan=8,mountain=8,eldertitan=9,worldgiant=10,wyvern=6,drake=7,bonedragon=7,elderdragon=8,chaosdragon=9,seadragon=7)
SC={4:1.15,5:1.25,6:1.25,7:1.3,8:1.33,9:1.36,10:1.4}
D=dict(troll='green troll with an orange mohawk, bare hands',ogre='fat tan ogre with a big wooden club and a skull belt',ogremage='blue horned ogre mage in a purple robe with an orb staff',giant='huge skeleton giant with big bony fists',rocktroll='grey rock troll with glowing cracks and moss',oni='red oni with long white hair and an iron club',minotaur='brown minotaur with horns and a steel axe',cyclops='blue one-eyed cyclops with a stone hammer',frostgiant='blue ice giant with a white beard and an ice axe',firegiant='black fire giant with flaming hair and a flaming sword',berg='pale blue ice giant carrying an iceberg, with an ice hammer',titan='golden armored titan with a red beard, a glowing star in one hand and a hammer in the other',mountain='stone mountain giant with trees and snow on the back',eldertitan='green stone titan with a glowing blue beard carrying a white marble pillar',worldgiant='giant with a snowy mountain and waterfalls on the shoulders, rocky fists',wyvern='teal wyvern with open wings',drake='orange horned drake without wings',bonedragon='skeleton dragon with purple wings',elderdragon='golden winged dragon with a white beard',seadragon='skeleton sea serpent rising out of blue water',chaosdragon='rainbow dragon curled into a ring with a red horned head')
def go(q):
    k,st,sd=q;s=SC[TI[k]];a=Image.open(f'base/{k}.png').convert('RGBA');w,h=a.size;P=6;A=Image.new('RGBA',(w+12,h+12));A.paste(a,(P,P));W,H=round(A.width*s),round(A.height*s);N=A.resize((W,H),0)
    f=f'R_{k}_{st}_{sd}.png'
    if os.path.exists(f):return f,'있음'
    for _ in range(4):
        r=call('POST','/resize',{'description':'pixel art, '+D[k],'reference_image':e(A),'reference_image_size':{'width':A.width,'height':A.height},'target_size':{'width':W,'height':H},'view':'side','direction':'east','no_background':True,'color_image':e(a),'init_image':e(N),'init_image_strength':st,'seed':sd});g=(r.get('image') or {}).get('base64')
        if g:open(f,'wb').write(base64.b64decode(g.split(',')[-1]));return f,r.get('usage')
        if 'ate limit' not in json.dumps(r) and '429' not in json.dumps(r) and 'oncurrent' not in json.dumps(r):break
        import time;time.sleep(6)
    return k,json.dumps(r)[:200]
if __name__=='__main__':
    Q=[(q.split(':')[0],int(q.split(':')[1]),int(q.split(':')[2])) for q in sys.argv[1:]] or [(k,150,7) for k in G]
    for r in ThreadPoolExecutor(5).map(go,Q):print(r,flush=True)
