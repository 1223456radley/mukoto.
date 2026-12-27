"""Events with their own posters, read from what each ticket seller publishes for search engines. A site's robots.txt is always respected."""
import json,re,html,time,os,datetime,urllib.robotparser,urllib.parse
SITES=[('MegaTicket','https://www.megaticket.africa/',r'/events/[\w-]+'),('263tickets','https://discover.263tickets.co.zw/',r'/events/[\w-]+'),('263tickets','https://discover.263tickets.co.zw/explore',r'/events/[\w-]+'),('TicketPulse','https://ticketpulse.tech/events',r'/events/[\w-]+'),('TicketsBox','https://ticketsbox.co.zw/',r'/event/[\w-]+/[\w-]+\.html'),('Visit Zimbabwe','https://visitzimbabwe.com/zimbabwe/events',r'/zimbabwe/events/[\w-]+')]
KN=[('faith',r'gospel|worship|praise|church|prayer|revival|thanksgiving|faith|christ'),('sport',r'marathon|\brun\b|race|match|vs\.?\b|league|golf|football|rugby|cricket|cycling|swim|sport'),('food',r'buffet|dinner|lunch|braai|food|wine|breakfast|brunch|taste|kitchen'),('family',r'family|kids|carnival|christmas|children|fireworks'),('business',r'summit|conference|expo|business|money|masterclass|workshop|networking|training|fertility'),('arts',r'comedy|theatre|film|cinema|movie|art\b|poetry|dance show|man of the people'),('market',r'market|fair\b'),('music',r'concert|festival|live|music|tour|unplugged|jazz|band'),('night',r'party|nye|new year|shutdown|club|dj|sundowner|prom|lounge|ball\b')]
LOREM=re.compile(r'\b(lorem|ipsum|dolor|quis|rerum|fugit|numquam|possimus|tenetur|voluptat|nesciunt|quidem)\b',re.I)
def nice(s): 
    s=html.unescape(re.sub(r'<[^>]*>','',str(s or ''))).strip();s=re.sub(r'\s+',' ',s)
    return s.title().replace("'S","'s").replace("’S","’s").replace(' And ',' and ').replace(' At ',' at ').replace(' The ',' the ').replace(' Of ',' of ') if s.isupper() and len(s)>4 else s
def run(get,load,save,NOW):
    R={};old=load('events.json',[]);out=[];U=set();bad=[]
    def allowed(u):
        h=urllib.parse.urlparse(u);b=h.scheme+'://'+h.netloc
        if b not in R:
            r=urllib.robotparser.RobotFileParser()
            try: r.parse(get(b+'/robots.txt').splitlines())
            except Exception: r.parse([])
            R[b]=r
        return R[b].can_fetch('MukotoBot',u)
    def walk(j):
        if isinstance(j,list):
            for x in j: yield from walk(x)
        elif isinstance(j,dict):
            if 'Event' in str(j.get('@type','')): yield j
            for x in j.values():
                if isinstance(x,(dict,list)): yield from walk(x)
    def when(s):
        d=datetime.datetime.fromisoformat(s.replace('Z','+00:00'))
        if d.tzinfo: d=d.astimezone(datetime.timezone(datetime.timedelta(hours=2)))
        return d
    def add(src,e,u,og=''):
        n=re.sub(r'\s*\|\s*(Harare|Bulawayo|Zimbabwe)\s*$','',nice(e.get('name')));s=e.get('startDate')
        if not n or not s or LOREM.search(n+' '+str(e.get('description',''))[:200]) or u in U: return
        d=when(s);en=when(e['endDate']) if e.get('endDate') else d
        if max(d,en).date()<(NOW+datetime.timedelta(hours=2)).date(): return
        L=e.get('location') or {};L=L[0] if isinstance(L,list) and L else L;a=L.get('address') or {} if isinstance(L,dict) else {};town=nice(a.get('addressLocality') if isinstance(a,dict) else '')
        P=[];av=[]
        def off(o):
            if isinstance(o,list): [off(x) for x in o]
            elif isinstance(o,dict):
                for k in('price','lowPrice'):
                    try: P.append(float(str(o[k]).replace(',','')))
                    except Exception: pass
                if o.get('availability'): av.append(o['availability'])
                if o.get('offers'): off(o['offers'])
        off(e.get('offers'));im=e.get('image');im=im[0] if isinstance(im,list) and im else im;im=im.get('url') if isinstance(im,dict) else im
        paid=[p for p in P if p>0];t=(n+' '+str(e.get('description',''))[:160]).lower()
        U.add(u);out.append({'n':n[:90],'d':d.strftime('%Y-%m-%d'),'t':'' if d.strftime('%H:%M')=='00:00' or 'T' not in s else d.strftime('%H:%M'),'v':nice(L.get('name') if isinstance(L,dict) else '')[:60],'c':town,'p':min(paid) if paid else 0 if P else None,'u':u,'k':next((k for k,r in KN if re.search(r,n.lower())),next((k for k,r in KN if re.search(r,t)),'music')),'img':im or og or '','s':src,**({'x':1} if av and all('SoldOut' in x for x in av) else {})})
    for src,home,rx in SITES:
        try:
            if not allowed(home): bad.append(src+' does not allow this');continue
            b=get(home);links=list(dict.fromkeys(urllib.parse.urljoin(home,x) for x in re.findall(r'(?:href="|<loc>|\\"href\\":\\")([^"<\\]+)',b) if re.search(rx+'$',x.split('?')[0])))[:60];k=0
            for u in links:
                u=u.split('?')[0]
                if u in U or LOREM.search(u.replace('-',' ')) or not allowed(u): continue
                try:
                    h=get(u);og=re.search(r'property="og:image" content="([^"]+)"',h)
                    for s in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>',h):
                        try: J=json.loads(s,strict=False)
                        except Exception: continue
                        for e in walk(J):
                            if u not in U and nice(e.get('name')) : add(src,e,u,html.unescape(og[1]) if og else '')
                    k+=1;time.sleep(.6)
                except Exception as e: print('  ',u[:80],repr(e)[:80])
            print('  ',src,len(links),'links',sum(1 for x in out if x['s']==src),'events')
        except Exception as e: bad.append(src);print('  ',src,repr(e)[:100])
    L=load('raw_livecity.json',[])
    for e in L:
        if e['u'] not in U: U.add(e['u']);e['k']=next((k for k,r in KN if re.search(r,e['n'].lower())),'night');out.append(e)
    have={x['s'] for x in out};today=NOW.strftime('%Y-%m-%d');out+=[x for x in old if x['s'] not in have and x['d']>=today]
    if len(out)<5: raise RuntimeError('too few events '+str(bad))
    out.sort(key=lambda x:x['d']);save('events.json',out);return len(out)
