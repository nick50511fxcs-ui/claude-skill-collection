# 게임에 쓰는 지금 그림(NPD)의 서 있는 장면을 base/형태.png로 꺼낸다. 발 자리는 base/anc.json
import os as _o;ROOT=_o.path.abspath(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'..'))+'/'
import json,re,subprocess,numpy as np
from PIL import Image,ImageDraw,ImageFont
H=ROOT+''
PCH="#%()*+,-./:;=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~"
G='troll ogre ogremage giant rocktroll oni minotaur cyclops frostgiant firegiant berg titan mountain eldertitan worldgiant wyvern drake bonedragon elderdragon chaosdragon'.split()
O='hob sham collector bugbear ghoul beast nightmare seadragon moonwolf abysseye'.split()
S='slm acid twin mimic venom iron swarm lava bolt gem magma diamond thunderhead rotbog thousand obsidian sunslime mimicking crystalfort thundersea swarmhand deepslime lifesea onceall'.split()
if __name__=='__main__':
    N=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm'),c=vm.createContext({});vm.runInContext(['npd','npd8','npd9','npd10','npm'].map(f=>fs.readFileSync('%sproto/'+f+'.js','utf8')).join('\\n')+';this.N=NPD',c);const o={};for(const k of %s)o[k]=c.N[k];console.log(JSON.stringify(o))"%(H,json.dumps(G+O+S))]))
    anc={};F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',12)
    for n,L in(('G',G),('O',O),('S',S)):
        W=Image.new('RGB',(10*150,((len(L)+9)//10)*170),(74,92,84));g=ImageDraw.Draw(W)
        for z,k in enumerate(L):
            q=N.get(k)
            if not q:print('없음',k);continue
            P,r=q[0],q[1]['i'];r=r if isinstance(r,list) else q[1][r];a=np.zeros((r[1]*r[0],4),np.uint8);i=0
            for ch,c in re.findall(r'(\D)(\d*)',r[4]):
                v=PCH.index(ch);c=int(c or 1)
                if v:a[i:i+c]=[*[int(P[v*6-6+j:v*6-4+j],16) for j in(0,2,4)],255]
                i+=c
            m=Image.fromarray(a.reshape(r[1],r[0],4),'RGBA');m.save(f'base/{k}.png');anc[k]=[r[2],r[3],r[0],r[1],sorted(q[1])]
            t=m.resize((m.width*2,m.height*2),0);x,y=z%10*150,z//10*170;W.paste(t,(x+(150-t.width)//2,y+150-t.height),t);g.text((x+4,y+152),f'{k} {r[0]}x{r[1]}',font=F,fill=(255,230,120))
        W.save(f'_s{n}.png')
    json.dump(anc,open('base/anc.json','w'));print(len(anc));print({k:v[4] for k,v in list(anc.items())[:3]})
