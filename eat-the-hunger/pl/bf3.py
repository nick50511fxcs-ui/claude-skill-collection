from sty import *
r=call('POST','/edit-image-pixen',{'image':im('bf/u_heart.png'),'description':'the same heart badly wounded: jagged cracks all over it with bright golden light leaking out, same pose, same size, same outline','no_background':True,'seed':4})
print(str(r)[:300] if not r.get('background_job_id') else wait('bf/HW',r,80))
