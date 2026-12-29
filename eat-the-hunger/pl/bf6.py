from sty import *
r=call('POST','/edit-image-pixen',{'image':im('bf/u_heart.png'),'description':'the same heart with only two or three thin small cracks on the front glowing faint gold, everything else unchanged, same pose, same size, same outline','no_background':True,'seed':6})
i=r.get('background_job_id');t=time.time()
while time.time()-t<50:
    q=call('GET','/background-jobs/'+i)
    if q.get('status') in('completed','failed'):break
    time.sleep(2)
g=q['last_response']['image'];open('bf/B_heart1.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]));print(q['usage'])
print(anim('bf/F_heart1','bf/B_heart1.png',8,'the heart beats strongly, contracts and swells, arteries pulse, thin golden cracks glow, stays in the same place, looping',seed=7))
