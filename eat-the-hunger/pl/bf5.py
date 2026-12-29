from sty import *
r=call('POST','/edit-image-pixen',{'image':im('bf/u_jaw_b.png'),'description':'the same monster jaws now completely shut: upper fangs and lower fangs interlocked in the middle, no black gap, no tongue visible, lower height, same colors, same outline','no_background':True,'seed':4})
i=r.get('background_job_id');t=time.time()
while time.time()-t<60:
    q=call('GET','/background-jobs/'+i)
    if q.get('status') in('completed','failed'):break
    time.sleep(3)
g=q['last_response']['image'];open('bf/JC.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]));print(q['usage'])
