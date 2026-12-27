import urllib.request,sys,os,re
def get(u):
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (compatible; MukotoBot/1.0; +https://github.com/1223456radley/mukoto.)','Accept':'text/html,application/json,*/*'}),timeout=25);return r.status,dict(r.headers),r.read()[:900000].decode('utf-8','replace')
    except Exception as e: return 0,{},repr(e)
L={'mega':'https://www.megaticket.africa/','mega_sm':'https://www.megaticket.africa/sitemap.xml','mega_ev':'https://www.megaticket.africa/events/money-soiree-harare','t263':'https://discover.263tickets.co.zw/','t263_ev':'https://discover.263tickets.co.zw/events/rb-dancehall-lovers-shut-down-harare','sahwi':'https://www.sahwigate.com/all-upcoming-events','sahwi_ev':'https://www.sahwigate.com/event/boxcart-race','pulse':'https://ticketpulse.tech/events','pulse_ev':'https://ticketpulse.tech/events/new-year-s-eve-prom-2026','tbox':'https://ticketsbox.co.zw/','tbox_ev':'https://ticketsbox.co.zw/event/harare/hope-and-fertility.html','live':'https://livecity.co.zw/events','live_ev':'https://livecity.co.zw/events/342','live_api':'https://livecity.co.zw/api/events','bay':'https://ticketbay.io/','visit':'https://visitzimbabwe.com/zimbabwe/events','gdelt':'https://api.gdeltproject.org/api/v2/doc/doc?query=(mall%20OR%20%22shopping%20centre%22%20OR%20hotel)%20(construction%20OR%20opening%20OR%20opens)%20sourcecountry:ZI&mode=artlist&maxrecords=60&timespan=3months&format=json','herald':'https://www.herald.co.zw/?s=shopping+mall&feed=rss2','chron':'https://www.chronicle.co.zw/?s=shopping+mall&feed=rss2','bt':'https://businesstimes.co.zw/?s=mall&feed=rss2','newz':'https://newzwire.live/?s=mall&feed=rss2','sit':'https://www.zimbabwesituation.com/?s=mall&feed=rss2','sunday':'https://www.sundaynews.co.zw/?s=mall&feed=rss2'}
hide=lambda s:re.sub(r'\b(sk|pk|rk|key|tk)[._-][\w.-]{12,}|eyJ[\w.-]{12,}|AIza[\w-]{20,}|[\w-]{40,}','[removed]',s)
for k,u in L.items():
    s,h,b=get(u);print('=====',k,s,len(b),h.get('Content-Type',''))
    if k in('gdelt','mega_sm','live_api'): print(hide(b[:700]));continue
    if '<rss' in b[:600]: print('rss items',b.count('<item>'),re.findall(r'<title>(.*?)</title>',b)[:4]);continue
    ld=re.findall(r'<script[^>]*ld\+json[^>]*>(.*?)</script>',b,re.S);print('LD',len(ld),hide(' '.join(ld))[:1500])
    print('OG',[x[:160] for x in re.findall(r'<meta[^>]+(?:og:|description)[^>]+>',b)][:8])
    print('LINKS',list(dict.fromkeys(x for x in re.findall(r'href="([^"]+)"',b) if re.search(r'/events?/',x)))[:14])
    x=re.sub(r'<(script|style)[\s\S]*?</\1>',' ',b);x=re.sub(r'<[^>]+>',' | ',x);x=re.sub(r'(\s*\|\s*)+',' | ',x);print('TEXT',hide(x)[:1600])
    n=b.find('__NEXT_DATA__');print('NEXT',hide(b[n:n+900]) if n>0 else '', 'nextf' if 'self.__next_f' in b else '')
for h in ['www.megaticket.africa','discover.263tickets.co.zw','www.sahwigate.com','ticketpulse.tech','ticketsbox.co.zw','livecity.co.zw']:
    s,_,b=get(f'https://{h}/robots.txt');print('ROBOTS',h,s,b[:400].replace('\n',' / '))
