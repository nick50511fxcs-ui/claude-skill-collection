# 아직 보지 않은 완성본을 열 줄씩 _v1.. 로
import glob,subprocess,sys,os
from eseq import SEQ
S=set(open('_seen.txt').read().split()) if os.path.exists('_seen.txt') else set()
sd=sys.argv[1] if len(sys.argv)>1 else '1'
K=open('_k.txt').read().split();L=[k for k in K if os.path.exists(f'{k}_e_{sd}_8.png') and k not in SEQ and k+sd not in S and f'{k}' not in ('orc werewolf stormeye phantom archlich sham highshaman demon onceall storm thunderhead worldwolf lavasea ruingod archdemon sunslime'.split() if sd=='1' else [])]
P=[]
for i in range(0,min(len(L),30),10):P.append(subprocess.Popen(['python3','-I','se.py',f'_v{i//10+1}.png']+[f'{k}_e_{sd}' for k in L[i:i+10]]));print(i//10+1,*L[i:i+10])
[p.wait() for p in P];print('남은 새것',max(0,len(L)-30))
