import json,io,base64,sys
from PIL import Image,ImageDraw
A,B=[json.load(open(f'cp/fc_{t}.json')) for t in('old','new')];I=[int(v) for v in sys.argv[2].split(',')];K=list(A);W,H=600,288;R=Image.new('RGB',(W*2*len(I),H*len(K)))
im=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
for r,k in enumerate(K):
    for j,i in enumerate(I):R.paste(im(A[k][i]),(j*2*W,r*H));R.paste(im(B[k][i]),(j*2*W+W,r*H))
R.save(sys.argv[1])
