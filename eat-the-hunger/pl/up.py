import sys,json,base64,time
sys.argv=['x','x','idle_0.png','8','x'];src=open('gen.py').read().split("n,f,c,a=")[0];exec(src)
from PIL import Image
Image.open('idle_0.png').crop((6,8,54,56)).save('src48.png')
D="small hungry goblin runt, side view facing right, huge ears with pink inside, big yellow eye with black pupil, one small fang, skinny arms, ragged brown loincloth, dragging a crude stone club, bright olive green skin, dark outline, detailed shading"
def wait(n,j):
    print(n,str(j)[:200]);i=j.get('background_job_id')
    if i:
        t=time.time()
        while time.time()-t<80:
            time.sleep(4);j=call('GET','/background-jobs/'+i)
            if j.get('status') in('completed','failed'):break
        print(j.get('status'),j.get('usage'),str({k:v for k,v in (j.get('last_response') or {}).items() if k not in('image','images')})[:200]);j=j.get('last_response') or {}
    L=j.get('images') or ([j['image']] if j.get('image') else [])
    for k,g in enumerate(L):open(f'{n}_{k}.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
for s in(3,11):wait(f'U_pix{s}',call('POST','/edit-image-pixen',{'image':im('src48.png'),'description':'Redraw this same goblin at double resolution with much finer pixel detail: '+D+'. Keep the same pose, proportions and colors','width':96,'height':96,'seed':s,'no_background':True}))
wait('U_rs',call('POST','/resize',{'description':D,'reference_image':im('src48.png'),'reference_image_size':{'width':48,'height':48},'target_size':{'width':96,'height':96},'view':'side','direction':'east','no_background':True,'seed':3}))
