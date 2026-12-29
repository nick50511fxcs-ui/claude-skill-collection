from bake3 import *
from multiprocessing import Pool
if __name__=='__main__':
    out={};n=0
    with Pool(4) as P:
        for k,r,c,m in P.imap(one,list(EIGHT)):
            if m:print(k,'빠짐',m)
            if r:out[k]=r;n+=c
    js='// 8차 형태와 사람의 왕국 (PixelLab)\nObject.assign(NPD,'+json.dumps(out,separators=(',',':'))+');\n'
    open('../proto/npd8.js','w').write(js);print(len(out),n,len(js))
