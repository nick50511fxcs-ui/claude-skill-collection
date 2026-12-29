from PIL import Image,ImageDraw
import json
pk=json.load(open('pk.json'))
for i,k in enumerate('titan mountain wargod asuraking demonlord calamity firstvamp deadking abyss nightreaper moonwolf elderdragon'.split()):pk[k]=f'GC_{i}'
for i,k in enumerate('m_silver m_xbow m_hound m_doll m_garg m_griffin'.split()):pk[k]=f'GC_{36+i}'
for i,k in enumerate('h_shield h_archer h_priest'.split()):pk[k]=f'GC_{54+i}'
for k,i in zip('lavasea thundersea rotqueen slimecity mirrorlord bonewarlord bonefort bonestorm soulguide requiemchoir'.split(),(12,16,17,13,15,30,31,32,33,34)):pk[k]=f'SC_{i}'
json.dump(pk,open('pk.json','w'))
if __name__=='__main__':
    L='titan mountain wargod asuraking demonlord calamity firstvamp deadking abyss nightreaper moonwolf elderdragon lavasea thundersea rotqueen slimecity mirrorlord bonewarlord bonefort bonestorm soulguide requiemchoir m_silver m_xbow m_hound m_doll m_garg m_griffin h_shield h_archer h_priest'.split()
    W=Image.new('RGB',(8*190,4*190),(74,92,84))
    for i,k in enumerate(L):
        m=Image.open(pk[k]+'.png').convert('RGBA').resize((168,168),0);W.paste(m,(i%8*190+11,i//8*190+11),m)
    W.save('z8.png')
