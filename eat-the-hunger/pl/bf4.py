from sty import *
r=call('GET','/background-jobs/'+open('bf/HW.job').read().strip());g=r['last_response']['image'];open('bf/HW.png','wb').write(base64.b64decode(g['base64'].split(',')[-1]))
