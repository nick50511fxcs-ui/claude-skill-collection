from lib import *
WS=json.load(open(D+'_ws.json'));CX,CY=60,100
def cv(k,n):
    f=WS[k][n];a=np.zeros((120,120,4),np.uint8);a[CY-f['oy']:CY-f['oy']+f['h'],CX-f['ox']:CX-f['ox']+f['w']]=np.array(im(f));return a
def dump(a,x0,x1,y0,y1):
    C={};s=[]
    for y in range(y0,y1):
        r='%4d '%y
        for x in range(x0,x1):
            p=tuple(int(v) for v in a[CY+y,CX+x]);r+='.' if not p[3] else C.setdefault(p[:3],chr(97+len(C)) if len(C)<26 else chr(65+len(C)-26) if len(C)<52 else '?')
        s.append(r)
    print('     x',x0,'\n'+'\n'.join(s));print({v:'%02x%02x%02x'%k for k,v in C.items()})
