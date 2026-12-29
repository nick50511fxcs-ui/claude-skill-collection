import json,base64,io,sys
from PIL import Image
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
o=sys.argv[1];A=[a.split(':') for a in sys.argv[2:]];C=max(len(a[1].split(',')) for a in A);R=Image.new('RGB',(C*400,len(A)*300))
for r,(k,L) in enumerate(A):
    d=json.load(open(f'cp/{k}.json'))
    for c,i in enumerate(L.split(',')):R.paste(im(d[int(i)][1]),(c*400,r*300))
R.save(o);print(R.size)
