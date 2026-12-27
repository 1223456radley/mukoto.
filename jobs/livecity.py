"""Live City draws its public page in the browser, so this opens it the way a visitor does and reads the same details and posters."""
import json,re,sys,datetime,time
from playwright.sync_api import sync_playwright
OUT=sys.argv[1];TODAY=datetime.date.today();E=[]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1200,'height':1600});g.goto('https://livecity.co.zw/events',wait_until='domcontentloaded',timeout=60000);g.wait_for_selector('a[href*="/events/"]',timeout=40000);g.wait_for_timeout(3000)
    ids=set()
    for _ in range(14):
        for h in g.eval_on_selector_all('a[href*="/events/"]','a=>a.map(x=>x.href)'):
            m=re.search(r'/events/(\d+)',h);m and ids.add(int(m[1]))
        g.mouse.wheel(0,2600);g.wait_for_timeout(500)
        for t in('Load more','Show more'):
            try: g.get_by_role('button',name=t).first.click(timeout=300)
            except Exception: pass
    print('livecity ids',len(ids))
    for i in sorted(ids)[:150]:
        try:
            u=f'https://livecity.co.zw/events/{i}';g.goto(u,wait_until='domcontentloaded',timeout=30000);g.wait_for_selector('h1',timeout=9000);g.wait_for_timeout(350);n=g.inner_text('h1').strip();T=g.inner_text('main')
            m=re.search(r'(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day,\s+([A-Z][a-z]+ \d{1,2}, \d{4})',T);d=datetime.datetime.strptime(m[1],'%B %d, %Y').date() if m else None
            if not d or d<TODAY: continue
            t=re.search(r'Time\s+(\d{1,2}):(\d\d) ([AP]M)',T);hh=(int(t[1])%12+(12 if t[3]=='PM' else 0)) if t else None
            v=re.search(r'\nVenue\s+(?:map\s+)?([^\n]+)\n([^\n]+)',T);im=g.evaluate('n=>{const i=[...document.images].find(x=>x.alt===n)||[...document.images].filter(x=>x.naturalWidth>350).sort((a,b)=>b.naturalWidth-a.naturalWidth)[0];return i?i.currentSrc||i.src:""}',n)
            pr=re.search(r'from \$([\d.,]+)',T);pv=float(pr[1].replace(',','')) if pr else 0;ad=v[2] if v else '';free=re.search(r'\bfree (entry|event|admission)\b|Tickets\s+Free',T,re.I)
            up=re.search(r'(?:admission|tickets?|entry|early.bird)[^.\n]{0,60}US\$\s?(\d+)',T,re.I)
            E.append({'n':n[:90],'d':d.isoformat(),'t':f'{hh:02d}:{t[2]}' if t and not(hh==0 and t[2]=='00') else '','v':(v[1] if v else '')[:60],'c':next((c for c in('Harare','Bulawayo','Mutare','Gweru','Kwekwe','Kadoma','Masvingo','Victoria Falls','Chinhoyi','Marondera','Chitungwiza','Ruwa','Norton','Kariba','Nyanga','Bindura','Chegutu','Hwange','Rusape','Beitbridge') if c.lower() in (ad+' '+(v[1] if v else '')+' '+T[:700]).lower()),''),'p':pv if pv else float(up[1]) if up else 0 if free else None,'u':u,'img':im,'s':'Live City'})
        except Exception as e: print(' ',i,repr(e)[:70])
    b.close()
json.dump(E,open(OUT+'/raw_livecity.json','w'),ensure_ascii=False);print('livecity',len(E),sum(1 for x in E if x['img']))
