# python3 rs.py 형태 배율 "설명" 세기,.. : 도트 전용 확대 (1회씩)
import sys,json,base64,io,subprocess,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
U='https://api.pixellab.ai/v2'
def call(m,p,b=None):
    r=subprocess.run(['curl','-sS','-m','100','-X',m,U+p,'-H','Content-Type: application/json']+(['-d','@-'] if b else []),input=json.dumps(b) if b else None,capture_output=True,text=True)
    try:return json.loads(r.stdout)
    except Exception:return{'raw':r.stdout[:300],'err':r.stderr[:300]}
def e(m):f=io.BytesIO();m.save(f,'PNG');return{'type':'base64','base64':base64.b64encode(f.getvalue()).decode(),'format':'png'}
if __name__=='__main__':
    k,s,d=sys.argv[1],float(sys.argv[2]),sys.argv[3];src=sys.argv[5] if len(sys.argv)>5 else f'../pl/B64_{k}.png'
    a=Image.open(src).convert('RGBA');a=a.crop(a.getbbox());w,h=a.size;P=6;A=Image.new('RGBA',(w+2*P,h+2*P));A.paste(a,(P,P));W,H=round(A.width*s),round(A.height*s);N=A.resize((W,H),0)
    def one(q):
        st,sd=q;r=call('POST','/resize',{'description':d,'reference_image':e(A),'reference_image_size':{'width':A.width,'height':A.height},'target_size':{'width':W,'height':H},'view':'side','direction':'east','no_background':True,'color_image':e(a),'init_image':e(N),'init_image_strength':st,'seed':sd})
        g=(r.get('image') or {}).get('base64')
        if not g:return st,json.dumps(r)[:300]
        f=f'R_{k}_{int(st)}_{sd}.png';open(f,'wb').write(base64.b64decode(g.split(',')[-1]));return f,r.get('usage')
    Q=[(float(x.split(':')[0]),int((x.split(':')+['7'])[1])) for x in sys.argv[4].split(',')]
    for r in ThreadPoolExecutor(4).map(one,Q):print(r)
