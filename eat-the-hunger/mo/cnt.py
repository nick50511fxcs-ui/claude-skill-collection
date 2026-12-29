import json
M=json.load(open('head.json'));R=json.load(open('fr.json'))
sc=lambda x:round((x['hx']**2+x['hy']**2)**.5*.6+(x['tx']**2+x['ty']**2)**.5*.4+(1-min(1,x['lc']/.7))*4,1)
TH=5.5;add={'1':['wight','ifrit','asura','fourarm'],'u':[]}
tot={}
for a in('1','u'):
    N=[k for k in M if a in M[k] and('none' in M[k][a] or sc(M[k][a])<TH or k in add[a])]
    H=[k for k in N if R[k]['tier']];Z=[k for k in N if not R[k]['tier']]
    by={}
    for k in H:by.setdefault(R[k]['tier'],[]).append(R[k]['name'])
    print(a,'주인공',len(H),{t:len(v) for t,v in sorted(by.items())});tot[a]=(H,Z)
    if a=='1':print('  몬스터',Z)
    for t,v in sorted(by.items()):print('  ',t,'차:',', '.join(v))
same=lambda k:R[k]['q'].get('1')==R[k]['q'].get('u') or not set(sum(R[k]['q'].get('u',[]),[]))-set(sum(R[k]['q'].get('1',[]),[]))
print('기본과 고유가 같은 그림',[k for k in tot['u'][0] if same(k)])
print('합',len(tot['1'][0]),len(tot['u'][0]),'둘 다',len(set(tot['1'][0])&set(tot['u'][0])),'하나라도',len(set(tot['1'][0])|set(tot['u'][0])))
print('활강 걷기',[k for k in R if R[k]['tier'] and 'bob' in R[k]['opt']])
none=[k for k in R if R[k]['tier'] and not any(f[0]=='a' for f in R[k]['fr'])];print('공격 그림 없음(늘이고 줄이기)',len(none),none)
