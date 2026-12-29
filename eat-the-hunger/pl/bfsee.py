import re,json,base64,io
from PIL import Image
s=open('../proto79/bfx.js').read();E=json.loads(s[s.index(',')+1:s.rindex(')')]);S=Image.new('RGBA',(1250,1500),(60,72,64,255));x=y=mh=0
for k in('b_jawU','b_jawD','b_ring','b_wg','b_wr','b_wv','b_wb','b_star','b_acid','b_hsword','b_arm','b_teeth','b_cut','b_beam','b_slam','b_pil','b_bash','b_ecut','b_claw','b_break'):
    m=Image.open(io.BytesIO(base64.b64decode(E[k]['src'].split(',')[1]))).convert('RGBA')
    if x+m.width>1250:x=0;y+=mh+6;mh=0
    S.paste(m,(x,y),m);x+=m.width+8;mh=max(mh,m.height)
S.crop((0,0,1250,y+mh)).save('../zs/bfa.png');Image.open(io.BytesIO(base64.b64decode(E['b_belly']['src'].split(',')[1]))).convert('RGB').resize((768,480),0).save('../zs/bfb.png')
