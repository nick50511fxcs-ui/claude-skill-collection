import json,base64,io,sys
from PIL import Image
im=lambda s:Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB')
I=[int(v) for v in sys.argv[2].split(',')];R=None;n=0
fs=sys.argv[3:]
for r,f in enumerate(fs):
    d=json.load(open(f))
    for c,i in enumerate(I):
        m=im(d[i]);m=m.resize((m.width*2//3,m.height*2//3),0)
        if R is None:R=Image.new('RGB',(m.width*len(I),m.height*len(fs)))
        R.paste(m,(c*m.width,r*m.height))
R.save(sys.argv[1])
