from sty import call
import json,os,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
o=json.load(open('TD.oid'))['object_id']
r=call('GET','/objects/'+o,None);print(str(r)[:500])
