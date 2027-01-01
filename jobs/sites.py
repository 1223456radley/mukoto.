"""Logos and photos that companies publish on their own websites. robots.txt is respected and nothing is copied: only the picture's address is kept."""
import json,re,glob,html,urllib.parse,urllib.robotparser,concurrent.futures as cf,datetime,socket
B=[('Zuva','zuvapetroleum.co.zw'),('Puma','pumaenergy.com'),('Redan','redan.co.zw'),('Trek','trekpetroleum.co.zw'),('Petrotrade','petrotrade.co.zw'),('Glow Petroleum','glowpetroleum.co.zw'),('Engen','engen.co.za'),('CABS','cabs.co.zw'),('ZB Bank','zb.co.zw'),('CBZ','cbz.co.zw'),('Stanbic','stanbicbank.co.zw'),('First Capital','firstcapitalbank.co.zw'),('Agribank','agribank.co.zw'),('Steward Bank','stewardbank.co.zw'),('TN CyberTech','tncybertechbank.co.zw'),('FBC','fbc.co.zw'),('NMB','nmbz.co.zw'),('Nedbank','nedbank.co.zw'),('BancABC','bancabc.co.zw'),('POSB','posb.co.zw'),('National Building Society','nbs.co.zw'),('EcoCash','ecocash.co.zw'),('Econet','econet.co.zw'),('NetOne','netone.co.zw'),('Telecel','telecel.co.zw'),('TelOne','telone.co.zw'),('Zimpost','zimpost.co.zw'),('Mukuru','mukuru.com'),('InnBucks','innbucks.co.zw'),('Edgars','edgars.co.zw'),('Jet','jetonline.co.za'),('Truworths','truworths.co.zw'),('Bata','bata.co.zw'),('TV Sales','tvsales.co.zw'),('Electrosales','electrosales.co.zw'),('Halsteds','halsteds.co.zw'),('Bhola','bhola.co.zw'),('PG','pgzim.co.zw'),('N Richards','nrichards.co.zw'),('Gain','gaincashandcarry.co.zw'),('Metro Peech','metropeech.co.zw'),('OK','okziminvestor.com'),('Choppies','choppiesgroup.com'),('Food Lover','foodloversmarket.co.zw'),('Spar','spar.co.zw'),('Bon Marche','okziminvestor.com'),('Chicken Slice','sliceint.co.zw'),('Mugg & Bean','muggandbean.co.za'),('Hungry Lion','hungrylion.com'),('Croco Motors','crocomotors.co.zw'),('Zimoco','zimoco.co.zw'),('Dulys','dulys.co.zw'),('AMC','amc.co.zw'),('Toyota Zimbabwe','toyota.co.zw'),('Cresta','crestahotels.com'),('Rainbow Tourism','rtgafrica.com'),('African Sun','africansunhotels.com'),('Meikles','meikles.com'),('N1 Hotel','n1hotel.co.zw'),('Bronte','brontehotel.com'),('Old Mutual','oldmutual.co.zw'),('First Mutual','firstmutual.co.zw'),('CIMAS','cimas.co.zw'),('PSMAS','psmas.co.zw'),('Greenwood','greenwoodpharmacy.co.zw'),('Innscor','innscorafrica.com'),('Simbisa','simbisabrands.com'),('DHL','dhl.com'),('Swift','swift.co.zw'),('Fastjet','fastjet.com'),('Air Zimbabwe','airzimbabwe.aero'),('CAG','cagtours.co.zw'),('Citylink','citylinkcoaches.co.zw'),('Tregers','tregers.co.zw'),('Powersales','powersales.co.zw'),('Topics','topics.co.zw'),('Nyaradzo','nyaradzogroup.com'),('Doves','doves.co.zw'),('Ster-Kinekor','sterkinekor.co.zw'),('Homelink','homelink.co.zw'),('ZESA','zesa.co.zw'),('Dairibord','dairibord.com'),('Lobels','lobels.co.zw'),('Bakers Inn','bakersinn.co.zw'),('Mr Price','mrp.com'),('Pep','pepstores.com'),('Miekles','meikles.com'),('Natfoods','nationalfoods.co.zw'),('Farm & City','farmandcity.co.zw'),('Seed Co','seedcogroup.com'),('Windmill','windmill.co.zw'),('Profeeds','profeeds.co.zw'),('National Tyre','nts.co.zw'),('Tyre Zone','tyrezone.co.zw'),('Automotive Distributors','ad.co.zw')]
def run(get,load,save,NOW,OUT):
    C=load('sites.json',{});day=NOW.strftime('%Y-%m-%d');old=(NOW-datetime.timedelta(days=21)).strftime('%Y-%m-%d');socket.setdefaulttimeout(14);want={}
    for n,d in B: want['https://www.'+d+'/']=n
    import os
    TR=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/travel.json'))
    for k,n,u,d,big in TR: want.setdefault(u,n)
    for f in glob.glob(OUT+'/places/*.json'):
        for r in json.load(open(f))['r']:
            if r[8] and not re.search(r'facebook|instagram|twitter|x\.com|wa\.me|google\.|booking\.com|tripadvisor|linktr|youtube|tiktok',r[8]): want.setdefault(r[8],r[1])
    dom=lambda u:urllib.parse.urlparse(u).netloc.lower().replace('www.','')
    todo=[(u,n) for u,n in want.items() if (C.get(dom(u)) or {}).get('t','')<old or (C.get(dom(u)) or {}).get('n') and (C.get(dom(u)) or {}).get('v')!=2 or re.search(r'app-store|zikicash|PDF-LOGO',(C.get(dom(u)) or {}).get('logo',''))]
    def one(x):
        u,n=x;h=urllib.parse.urlparse(u)
        try:
            r=urllib.robotparser.RobotFileParser()
            try: r.parse(get(f'{h.scheme}://{h.netloc}/robots.txt',9,1).splitlines())
            except Exception: r.parse([])
            if not r.can_fetch('MukotoBot',u): return u,{'t':day}
            try: b=get(u,14,1)
            except Exception:
                u2=u.replace('https://www.','https://') if '//www.' in u else u.replace('https://','http://');b=get(u2,14,1);u=u2
            A=lambda s:urllib.parse.urljoin(u,html.unescape(s.strip())) if s else '';meta=lambda k:(re.search(r'<meta[^>]+(?:property|name)=["\']'+k+r'["\'][^>]*content=["\']([^"\']+)',b,re.I) or re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]*(?:property|name)=["\']'+k,b,re.I) or [0,''])[1]
            title=html.unescape((re.search(r'<title[^>]*>([^<]*)',b,re.I) or [0,''])[1])+' '+meta('og:site_name')
            if re.search(r'domain (is )?for sale|parked|suspended|coming soon|default web page|index of /',title+b[:1500],re.I): return x[0],{'t':day}
            w=re.sub(r'[^a-z0-9]','',n.lower().split()[0])
            lg=''
            for m in re.finditer(r'<img[^>]+>',b,re.I):
                g=m[0]
                if re.search(r'logo',g,re.I) and not re.search(r'visa|mastercard|partner|client|footer-|paynow|iso|app.?store|google.?play|play.?store|zikicash|whatsapp|pdf|badge|award|facebook|sponsor',g,re.I):
                    s=re.search(r'(?:data-src|data-lazy-src|src)=["\']((?!data:)[^"\']+)',g,re.I)
                    if s: lg=A(s[1]);break
            if not lg:
                j=re.search(r'"logo"\s*:\s*(?:\{[^}]*?"url"\s*:\s*)?"(https?:[^"]+)"',b.replace('\\/','/'));lg=j[1] if j else ''
            ic=re.search(r'<link[^>]+rel=["\']apple-touch-icon[^>]*href=["\']([^"\']+)',b,re.I) or re.search(r'<link[^>]+href=["\']([^"\']+)["\'][^>]*rel=["\']apple-touch-icon',b,re.I);im=A(meta('og:image'))
            ok=lambda z:z if z.startswith('https://') and len(z)<300 else z.replace('http://','https://') if z.startswith('http://') and len(z)<300 else ''
            so={}
            for k,rx in(('ig',r'https?://(?:www\.)?instagram\.com/([\w.]{2,40})'),('fb',r'https?://(?:www\.|web\.)?facebook\.com/((?!sharer|share|plugins|tr\b|dialog|login|2008|profile\.php)[\w.\-]{3,60})'),('tt',r'https?://(?:www\.)?tiktok\.com/@([\w.]{2,40})'),('yt',r'https?://(?:www\.)?youtube\.com/(@[\w.\-]{3,50}|c/[\w\-]+|channel/[\w\-]+)')):
                q=[z for z in re.findall(rx,b.replace('\\/','/')) if z not in('p','reel','explore','accounts','embed')]
                if q: so[k]={'ig':'https://www.instagram.com/','fb':'https://www.facebook.com/','tt':'https://www.tiktok.com/@','yt':'https://www.youtube.com/'}[k]+q[0]
            return x[0],{'n':n,'t':day,**({'so':so} if so else {}),'v':2,'logo':ok(lg),'icon':ok(A(ic[1])) if ic else '','img':'' if re.search(r'logo|icon|default',im,re.I) else ok(im),'match':w in re.sub(r'[^a-z0-9]','',(title+dom(u)).lower())}
        except Exception as e: return x[0],{'t':day,'e':repr(e)[:50]}
    with cf.ThreadPoolExecutor(16) as ex:
        for u,r in ex.map(one,todo[:700]):
            k=dom(u)
            if r.get('e') and C.get(k,{}).get('n'): continue
            C[k]=r
    N={}
    for n,d in B:
        r=C.get(d) or {}
        if r.get('match') and (r.get('logo') or r.get('icon')): N[n]=[r.get('logo') or r['icon'],r.get('img',''),'https://www.'+d+'/']
    # A small icon is the last choice. A site that is gone gives a blurry globe, and a tiny icon looks worse than a photo.
    def icon(x):
        u=f'https://www.google.com/s2/favicons?domain={x[1]}&sz=128'
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=12) as r: b=r.read(40)
            return x,u if b[:4]!=b'\x89PNG' or int.from_bytes(b[16:20],'big')>=48 else ''
        except Exception: return x,''
    with cf.ThreadPoolExecutor(8) as ex:
        for (n,d),u in ex.map(icon,[x for x in B if x[0] not in N]):
            if u: N[n]=[u,'','https://www.'+d+'/']
    BR=load('raw_brands.json',{})
    save('logos.json',N)
    dead=[]
    T=[]
    for k,n,u,d,big in TR:
        r=C.get(dom(u)) or {}
        if big or r.get('n'): T.append({'k':k,'n':n,'u':u,'d':d})
        else: dead.append(n+' '+str(r.get('e','')))
    save('travel.json',T);print('  travel',len(T),'left out',dead)
    save('sites.json',C);save('logos.json',N);print('  named logos',len(N),'of',len(B),[n for n,_ in B if n not in N])
    return sum(1 for r in C.values() if r.get('logo') or r.get('img') or r.get('icon'))
