import sys
from sty import *
import urllib.request,base64
n=sys.argv[1];j=json.load(open(n+'.oid'));r=call('GET','/background-jobs/'+j['background_job_id']);print(r['status'])
o=call('GET','/objects/'+j['object_id']);print(json.dumps(o)[:1500])
