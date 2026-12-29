import sys,glob
from PIL import Image
L=sys.argv[2:];Z=3
M=[[Image.open(f'{n}_{i}.png').convert('RGBA') for i in range(9) if glob.glob(f'{n}_{i}.png')] for n in L];s=M[0][0].width
S=Image.new('RGBA',(s*Z*9,s*Z*len(L)),(74,92,84,255))
for r,R in enumerate(M):
    for i,m in enumerate(R):S.alpha_composite(m.resize((s*Z,s*Z),0),(i*s*Z,r*s*Z))
S.save(sys.argv[1])
