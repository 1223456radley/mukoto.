"""History, photos, logos, new buildings and events. Each part keeps its last good file if it fails."""
import json,os,re,sys,time,urllib.parse,urllib.request,datetime,html,traceback
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
OUT=sys.argv[1];HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
UA='Mukoto/1.0 (https://github.com/1223456radley/mukoto.; app data job)'
def get(u,ms=25,tries=2):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA,'Accept':'*/*'}),timeout=ms) as r: return r.read(6_000_000).decode('utf-8','replace')
        except Exception as e:
            if i==tries-1: raise
            time.sleep(4)
J=lambda u:json.loads(get(u));Q=urllib.parse.quote
def load(f,d):
    try: return json.load(open(f'{OUT}/{f}'))
    except Exception: return d
def save(f,o): json.dump(o,open(f'{OUT}/{f}','w'),ensure_ascii=False,separators=(',',':'))
REP=load('report.json',{});NOW=datetime.datetime.now(datetime.timezone.utc)
def part(name,fn):
    t=time.time()
    try: n=fn();REP[name]={'ok':1,'n':n,'t':NOW.isoformat()[:16]};print(name,n,round(time.time()-t))
    except Exception as e: traceback.print_exc();REP[name]={**REP.get(name,{}),'ok':0,'err':repr(e)[:200],'failed':NOW.isoformat()[:16]}
def short(t,n=330):
    t=re.sub(r'\s*\([^()]*(listen|pronounc|IPA|/)[^()]*\)','',t or '');t=re.sub(r'\s+',' ',t).strip();S=re.split(r'(?<=[a-z0-9)]\.)\s+(?=[A-Z])',t);o=''
    for s in S:
        if o and len(o)+len(s)>n: break
        o=(o+' '+s).strip()
    return o[:n+120]
WC=load('wiki2.json',{})
def wiki(title):
    if not title: return None
    k=title.replace('_',' ')
    if k in WC and WC[k].get('t','')>(NOW-datetime.timedelta(days=30)).isoformat(): return WC[k] if WC[k].get('ex') else None
    try:
        j=J('https://en.wikipedia.org/api/rest_v1/page/summary/'+Q(k.replace(' ','_'),safe=''));time.sleep(.12)
        im=(j.get('originalimage') or {}).get('source','').split('?')[0];f=urllib.parse.unquote(im.split('/')[-1]) if '/commons/' in im else '';f=re.sub(r'^\d+px-','',f)
        WC[k]={'ex':short(j.get('extract')) if j.get('type')=='standard' else '','src':(j.get('content_urls') or {}).get('mobile',{}).get('page',''),'f':f,'ll':[j['coordinates']['lat'],j['coordinates']['lon']] if j.get('coordinates') else None,'t':NOW.isoformat()}
    except urllib.error.HTTPError as e: WC[k]={'t':NOW.isoformat()}
    return WC[k] if WC[k].get('ex') else None
CR=load('credits2.json',{})
def credits(F):
    F=[f for f in dict.fromkeys(F) if f and f not in CR]
    for i in range(0,len(F),40):
        j=J('https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=800&iiextmetadatafilter=Artist|LicenseShortName&titles='+Q('|'.join('File:'+f for f in F[i:i+40])))
        N={x['to']:x['from'] for x in j['query'].get('normalized',[])}
        for p in j['query'].get('pages',[]):
            ii=(p.get('imageinfo') or [None])[0];name=N.get(p['title'],p['title'])[5:]
            if not ii: CR[name]=None;continue
            tx=lambda k:html.unescape(re.sub(r'<[^>]*>','',(ii.get('extmetadata',{}).get(k) or {}).get('value',''))).strip()[:60]
            CR[name]=[ii.get('thumburl') or ii['url'],f"Photo by {tx('Artist') or 'Wikimedia Commons'}, {tx('LicenseShortName')}".replace('<','')]
        time.sleep(.3)
pic=lambda f:CR.get(f) or CR.get(f.replace('_',' ')) if f else None
towns=load('raw_towns.json',[]);TN={}
for t in towns:
    if t[1] in('city','town') or t[0] not in TN: TN[t[0]]=t
def nearest(ll): 
    b=min((t for t in towns if t[1] in('city','town')),key=lambda t:(t[2]-ll[0])**2+(t[3]-ll[1])**2,default=None);return b[0] if b else ''
def do_towns():
    if not towns: raise RuntimeError('no places file this run')
    L=[t for t in towns if t[1] in('city','town')];R=[]
    for t in L:
        w=wiki(t[5].split(':',1)[1] if t[5].startswith('en:') else t[0]) or wiki(t[0]+', Zimbabwe')
        if w and 'Zimbabwe' not in w['ex']: w=None
        R.append([t,w])
    CT=json.load(open(f'{HERE}/cities.json'));credits([w['f'] for _,w in R if w]+[f for L in CT.values() for f in L]);o=[]
    for t,w in R:
        own=[pic(f) for f in CT.get(t[0],[]) if pic(f)];p=own[0] if own else pic(w['f']) if w else None;o.append({**({'more':own[1:]} if own[1:] else {}),'n':t[0],'k':t[1],'ll':[t[2],t[3]],'ex':w['ex'] if w else '','src':w['src'] if w else '','img':p[0] if p and not re.search('flag|coat|map|location|logo',p[0],re.I) else '','by':p[1] if p else ''})
    save('towns.json',o);return len(o)
def do_tour():
    raw=load('raw_tour.json',None);ST=load('raw_streets.json',{});H=json.load(open(HERE+'/history.json'))
    if raw is None: raise RuntimeError('no places file this run')
    o=[];seen=set()
    for rx,town,was,who,why in H['streets']:
        T=TN.get(town);w=wiki(who) if who else None
        for n,pts in ST.items():
            if not re.search(r'^(?:'+rx+r')$',n,re.I): continue
            P=[p for p in pts if T and abs(p[0]-T[2])<.2 and abs(p[1]-T[3])<.2]
            if P: o.append({'id':'t'+str(len(o)),'n':n,'k':'street','ll':P[0][:2],'town':town,'was':was if was!=n else '','why':why,'ex':w['ex'] if w else '','src':w['src'] if w else '','f':w['f'] if w else ''});break
    for title,why in H['buildings']:
        w=wiki(title)
        if not w or not w.get('ll') or 'imbabwe' not in w['ex']+title and not why: continue
        n=re.sub(r',? ?(Harare|Bulawayo)$| \(Zimbabwe\)$','',title);seen.add(n.lower());o.append({'id':'t'+str(len(o)),'n':n,'k':'building' if re.search('Centre|City|Hotel|Bridge|Cathedral|Club|Bank|Parliament|Museum|Gallery|University|Stadium|Dam',title) else 'site','ll':w['ll'],'town':nearest(w['ll']),'why':why,'ex':w['ex'],'src':w['src'],'f':w['f']})
    for x in H['notes']: o.append({'id':'t'+str(len(o)),'k':'street','was':'','ex':'','src':'','f':'',**x})
    c=0
    for r in raw:
        if r['n'].lower() in seen or any(abs(x['ll'][0]-r['ll'][0])<.002 and abs(x['ll'][1]-r['ll'][1])<.002 and x['k']!='street' for x in o): continue
        w=None
        if r['wp'].startswith('en:') and c<250: w=wiki(r['wp'][3:]);c+=1
        seen.add(r['n'].lower());y=re.match(r'\d{4}',r['y'] or '')
        why=r['d'] or ' '.join(x for x in[f"Built in {y[0]}." if y else '',f"Designed by {r['ar']}." if r['ar'] else ''] if x)
        o.append({'id':r['id'],'n':r['n'],'k':'site','t':r['k'].replace('_',' '),'ll':r['ll'],'town':nearest(r['ll']),'why':why,'ex':w['ex'] if w else '','src':w['src'] if w else '','f':w['f'] if w else ''})
    credits([x['f'] for x in o])
    for x in o:
        p=pic(x.pop('f'));x['img'],x['by']=(p[0],p[1]) if p else ('','')
    if len(o)<20: raise RuntimeError(f'only {len(o)} found')
    save('tour.json',o);return len(o)
def do_brands():
    B=load('raw_brands.json',{});ids=[q for q in B if re.match(r'^Q\d+$',q)];o={};F={}
    if not ids: raise RuntimeError('no places file this run')
    for i in range(0,len(ids),50):
        j=J('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids='+'|'.join(ids[i:i+50]))
        for q,e in j['entities'].items():
            c=[x for x in e.get('claims',{}).get('P154',[]) if x['mainsnak'].get('datavalue')]
            if c: F[q]=(next((x for x in c if x['rank']=='preferred'),c[-1]))['mainsnak']['datavalue']['value'].replace(' ','_')
        time.sleep(.3)
    credits(F.values())
    for q,f in F.items():
        p=pic(f)
        if p: o[q]=[B[q],p[0]]
    save('brands.json',o);return len(o)
NEWS=['https://www.heraldonline.co.zw/?s={}&feed=rss2','https://www.herald.co.zw/?s={}&feed=rss2','https://www.chronicle.co.zw/?s={}&feed=rss2','https://businesstimes.co.zw/?s={}&feed=rss2','https://www.newzimbabwe.com/?s={}&feed=rss2','https://newzwire.live/?s={}&feed=rss2','https://www.zimbabwesituation.com/?s={}&feed=rss2','https://www.sundaynews.co.zw/?s={}&feed=rss2','https://www.263chat.com/?s={}&feed=rss2','https://www.techzim.co.zw/?s={}&feed=rss2']
THING=r'\b(malls?|shopping (centre|center|complex)|retail (centre|center|park)|supermarket|hotel|resort|hospital|clinic|stadium|airport|terminal|university|campus|showroom|branch|restaurant|market|estate|smart city|eco city|office park|cinema|theme park|water park|filling station|service station|bus terminus|factory|plant)\b'
DOING=r'\b(opens?|opening|opened|launch(es|ed)?|unveil(s|ed)?|construct(ion|ed)?|build(s|ing)?|new|set to|under construction|breaks? ground|groundbreaking|foundation stone|coming|complet(e|ed|ion)|expan(ds|sion)|to get)\b'
BAD=r'\b(accident|dies|dead|killed|court|arrest|fire guts|robber|murder|closes?|closure|shuts|demolish|strike|corruption|stolen|crash|obituary|protest|evict)'
def do_coming():
    S=json.load(open(HERE+'/seeds.json'))['coming'];old=load('coming.json',[]);o=[dict(x,seed=1) for x in S];U={x['u'] for x in o};ok=0;cut=NOW-datetime.timedelta(days=200)
    names=sorted((t[0] for t in towns if t[1] in('city','town','suburb')),key=len,reverse=True) or [x.get('town') for x in old if x.get('town')]
    def add(title,u,when,txt=''):
        title=html.unescape(re.sub(r'<[^>]*>','',title)).strip()
        if u in U or not when or when<cut or not re.search(THING,title,re.I) or not re.search(DOING,title,re.I) or re.search(BAD,title,re.I): return
        t=next((n for n in names if re.search(r'\b'+re.escape(n)+r'\b',title+' '+txt[:400])),'')
        if not t and 'imbabwe' not in title+txt[:600]: return
        if any(len(set(re.findall(r'\w{5,}',title.lower()))&set(re.findall(r'\w{5,}',x['n'].lower())))>=4 for x in o): return
        U.add(u);o.append({'n':title[:140],'town':t,'a':t,'when':'In the news '+when.strftime('%-d %B %Y'),'d':'','u':u,'t':when.strftime('%Y-%m-%d'),'news':1,'by':urllib.parse.urlparse(u).netloc.replace('www.','')})
    for b in NEWS:
        for q in('shopping+mall','new+hotel','construction+shopping+centre'):
            try:
                x=ET.fromstring(get(b.format(q),20,1).strip().encode());ok+=1
                for i in x.iter('item'): add(i.findtext('title') or '',(i.findtext('link') or '').strip(),parsedate_to_datetime(i.findtext('pubDate')),re.sub(r'<[^>]*>','',i.findtext('description') or ''))
            except Exception as e: print('  news',b[:40],repr(e)[:80]);break
            time.sleep(1)
    try:
        j=J('https://api.gdeltproject.org/api/v2/doc/doc?query='+Q('(mall OR "shopping centre" OR hotel) (construction OR opening OR opens OR launch) sourcecountry:ZI')+'&mode=artlist&maxrecords=100&timespan=3months&format=json');ok+=1
        for a in j.get('articles',[]): add(a['title'],a['url'],datetime.datetime.strptime(a['seendate'],'%Y%m%dT%H%M%SZ').replace(tzinfo=datetime.timezone.utc),'Zimbabwe')
    except Exception as e: print('  gdelt',repr(e)[:80])
    seen=set()
    for x in load('raw_building.json',[]):
        k=x['n'].lower()+str(round(x['ll'][0],1));
        if k in seen or re.match(r'^(unknown|building|under construction|house|construction|new|sherwood)\b.{0,24}$',x['n'],re.I): continue
        seen.add(k);o.append({'n':x['n'],'town':nearest(x['ll']),'a':nearest(x['ll']),'ll':x['ll'],'when':'Being built now','d':'','u':'','t':'','osm':1})
    for x in o:
        t=TN.get(x.get('town'))
        if 'll' not in x and t: x['ll']=[t[2],t[3]];x['rough']=1
    if not ok: # keep earlier news when no site answered
        o+= [x for x in old if x.get('news') and x['u'] not in U]
    o.sort(key=lambda x:(0 if x.get('seed') else 1 if x.get('news') else 2,-int((x['t'] or '0').replace('-',''))));save('coming.json',o[:160]);return len(o)
import sites,shutil
shutil.copy(HERE+'/app.json',OUT+'/app.json')
import prices
part('prices',lambda:prices.run(get,load,save));part('sites',lambda:sites.run(get,load,save,NOW,OUT));part('towns',do_towns);part('tour',do_tour);part('brands',do_brands);part('coming',do_coming)
try:
    import events
    part('events',lambda:events.run(get,load,save,NOW))
except ImportError: pass
save('wiki2.json',WC);save('credits2.json',CR);save('report.json',REP)
