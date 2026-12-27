"""Checks the feeds and the live app after every run. If something is wrong it opens one GitHub issue, and closes it when all is well."""
import json,os,sys,subprocess,urllib.request,re,datetime
OUT=sys.argv[1];bad=[];T={'places':sys.argv[2],'feeds':sys.argv[3]}
for k,v in T.items():
    if v!='success': bad.append(f'The {k} update did not finish. The app keeps showing the last good copy.')
try: R=json.load(open(OUT+'/report.json'))
except Exception: R={}
for k,v in R.items():
    if not v.get('ok'): bad.append(f"{k}: {v.get('err','failed')}. The last good copy is still in use.")
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'MukotoHealth'}),timeout=60) as r: return r.read().decode('utf-8','replace')
app=os.environ.get('APP_URL') or 'https://mukoto-o582.onrender.com/';live=''
try:
    h=get(app);live=(re.search(r'build \d+',h) or [''])[0];want=(re.search(r'build \d+',open('index.html').read()) or [''])[0]
    age=int(subprocess.run(['git','log','-1','--format=%ct','--','index.html'],capture_output=True,text=True).stdout or 0)
    if want and live!=want and datetime.datetime.now().timestamp()-age>5400: bad.append(f'The live app still shows {live or "an old version"}, but the code is at {want}. Open the Render dashboard and press Manual Deploy, and check that Auto-Deploy is on.')
except Exception as e: bad.append(f'The live app did not open: {e}')
json.dump({'t':datetime.datetime.now(datetime.timezone.utc).isoformat()[:16],'live':live,'problems':bad,'feeds':R},open(OUT+'/status.json','w'),ensure_ascii=False,indent=1);print('\n'.join(bad) or 'all well',live)
repo=os.environ.get('REPO');sh=lambda *a:subprocess.run(a,capture_output=True,text=True)
q=sh('gh','issue','list','-R',repo,'--state','open','--search','Mukoto needs attention in:title','--json','number','--jq','.[0].number').stdout.strip()
if bad:
    body='The automatic check found this:\n\n'+'\n'.join('- '+b for b in bad)+'\n\nThis closes by itself once everything works again.'
    sh('gh','issue','edit',q,'-R',repo,'--body',body) if q else sh('gh','issue','create','-R',repo,'--title','Mukoto needs attention','--body',body)
elif q: sh('gh','issue','close',q,'-R',repo,'--comment','Everything works again.')
