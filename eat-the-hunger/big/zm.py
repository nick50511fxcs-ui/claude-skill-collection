# python3 zm.py out 형태_장면[:씨앗] .. : 다듬은 장면을 크게, 눈금과 함께
import sys;from cl import *
def main(out,L,per=6,Z=3,raw=False):
    S=Image.new('RGB',(per*96*Z,((len(L)+per-1)//per)*(96*Z+2)),(74,92,84));g=ImageDraw.Draw(S)
    for j,n in enumerate(L):
        n,sd=(n.split(':')+['11'])[:2];k,q=n.rsplit('_',1);a,ax,ay=frame(k,q[0],sd,int(q[1]));m=Image.fromarray(a,'RGBA');m=m.resize((m.width*Z,m.height*Z),0);x=j%per*96*Z;y=j//per*(96*Z+2);S.paste(m,(x,y),m)
        for t in range(0,96,10):g.line((x+t*Z,y,x+t*Z,y+(6 if t%20 else 10)),fill=(255,255,0));g.line((x,y+t*Z,x+(6 if t%20 else 10),y+t*Z),fill=(255,255,0))
        for t in(20,40,60,80):g.text((x+t*Z+2,y),str(t),fill=(255,220,80));g.text((x+11,y+t*Z-5),str(t),fill=(255,220,80))
        g.text((x+120,y+276),n,fill=(255,255,255));g.rectangle((x,y,x+96*Z-1,y+96*Z),outline=(50,64,58))
    S.save(out)
if __name__=='__main__':main(sys.argv[1],sys.argv[2:])
