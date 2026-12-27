"""Builds the public place files for the app from the OpenStreetMap extract of Zimbabwe.
Input: a geojsonseq file made by osmium. Output: out/places/<cell>.json, out/search.json, out/raw_tour.json, out/raw_building.json"""
import json,sys,re,os,collections
SRC,OUT=sys.argv[1],sys.argv[2];os.makedirs(OUT+'/places',exist_ok=True)
CATS=json.load(open(os.path.join(os.path.dirname(__file__),'categories.json')))
KIND={k:c for c,ks in CATS.items() for k in ks};NAMES=list(CATS)
SKIP=set('bench waste_basket waste_disposal toilets parking parking_entrance parking_space bicycle_parking drinking_water shower hunting_stand grit_bin vending_machine shelter fountain water_point watering_place telephone post_box clock recycling loading_dock table letter_box'.split())
KEYS=['shop','amenity','tourism','leisure','craft','healthcare','office','historic','aeroway','railway','public_transport','man_made','building']
OKV={'leisure':set('stadium sports_centre fitness_centre park garden golf_course swimming_pool water_park nature_reserve horse_riding dance miniature_golf bowling_alley amusement_arcade playground marina sports_hall resort'.split()),'aeroway':{'aerodrome','terminal'},'railway':{'station','halt'},'public_transport':{'station'},'man_made':{'works','observatory','tower','lighthouse'},'building':set('commercial retail hotel mall supermarket office church cathedral mosque temple hospital university school college warehouse industrial civic public government stadium train_station'.split())}
def clean(v,n=70): return re.sub(r'[<>&"\']',lambda m:"’" if m[0]=="'" else '',str(v or '')).strip()[:n]
def mid(g):
    pts=[]
    def walk(c):
        if isinstance(c[0],(int,float)): pts.append(c)
        else:
            for x in c: walk(x)
    walk(g['coordinates']);lo=[p[0] for p in pts];la=[p[1] for p in pts];return (min(la)+max(la))/2,(min(lo)+max(lo))/2
cells=collections.defaultdict(dict);search=[];tour=[];build=[];brands={};towns=[];streets=collections.defaultdict(list)
for line in open(SRC,encoding='utf-8'):
    line=line.strip('\x1e\n ')
    if not line: continue
    f=json.loads(line);g=f['properties'];t=g.get('@type','node');i=int(g.get('@id',0))
    if t=='area': t,i=('way',i//2) if i%2==0 else ('relation',(i-1)//2)
    n=clean(g.get('name') or g.get('name:en') or g.get('brand') or g.get('operator'));la,lo=mid(f['geometry']);la,lo=round(la,5),round(lo,5)
    if g.get('place') in('city','town','suburb','village') and n: towns.append([n,g['place'],la,lo,g.get('wikidata',''),g.get('wikipedia','')]);continue
    if g.get('highway') and not g.get('amenity'):
        if n: streets[n].append([la,lo,g.get('name:etymology',''),g.get('name:etymology:wikidata','')]);
        continue
    st=[g.get(k) for k in('building','landuse','construction','shop','amenity')]
    if 'construction' in st[:2] or any(k.startswith(('construction:','proposed:')) for k in g):
        nm=n or clean(g.get('construction:name') or g.get('proposed:name'))
        if nm: build.append({'n':nm,'ll':[la,lo],'k':clean(g.get('construction') or g.get('building') or ''),'open':clean(g.get('opening_date'),20)})
    if not n or re.match(r'^(classroom block|class ?room.*|house|home|township|toilet.*|tuck|unknown|boarding house|students? accomm?odation|communication tower|microwave relay|office|offices|building|block \w+|staff .*|kitchen|dining hall|hostel.*|storeroom|shed|garage|ruins?|old .{0,8}|church main hall|.* main hall|dine shops?|shops?|primary school|secondary school|clinic|business centre)$',n,re.I) and not g.get('shop'): continue
    kind=''
    for k in KEYS:
        v=g.get(k)
        if v and v not in SKIP and v not in('yes','no','vacant','construction') and (k not in OKV or v in OKV[k]): kind=v;break
    if not kind and g.get('shop')=='yes': kind='shop'
    if (g.get('tourism') in('attraction','museum','gallery','viewpoint','zoo','theme_park','artwork') or g.get('historic')) and g.get('historic')!='grave':
        tour.append({'id':t[0]+str(i),'n':n,'ll':[la,lo],'k':g.get('historic') if g.get('historic') not in(None,'yes') else g.get('tourism') or 'historic','wd':g.get('wikidata',''),'wp':g.get('wikipedia',''),'d':clean(g.get('description') or g.get('inscription'),260),'y':clean(g.get('start_date'),20),'ar':clean(g.get('architect'),60)})
    if not kind: continue
    c=KIND.get(kind,'Businesses')
    if g.get('historic') and c=='Businesses': c='Sights'
    web=g.get('website') or g.get('contact:website') or g.get('url') or '';web=web if web.startswith('http') else ('https://'+web if re.match(r'^[\w-]+(\.[\w-]+)+',web) else '')
    shot=g.get('wikimedia_commons','') if str(g.get('wikimedia_commons','')).startswith('File:') else (g.get('image','') if str(g.get('image','')).startswith('https://upload.wikimedia.org') else '')
    adr=clean(', '.join(x for x in[' '.join(x for x in[g.get('addr:housenumber',''),g.get('addr:street','')] if x),g.get('addr:suburb') or g.get('addr:city') or ''] if x))
    b=g.get('brand:wikidata','')
    if b: brands[b]=clean(g.get('brand') or n)
    row=[t[0]+str(i),n,adr,NAMES.index(c),la,lo,clean(g.get('opening_hours'),60).replace(';',','),clean(g.get('phone') or g.get('contact:phone') or g.get('contact:mobile'),24),clean(web,120),clean(g.get('cuisine'),40).replace(';',', ').replace('_',' '),clean(shot,160),kind,b]
    cells[f'{round(la*4)}_{round(lo*4)}'][row[0]]=row
n=0
for k,v in cells.items():
    R=list(v.values());n+=len(R);json.dump({'c':NAMES,'r':R},open(f'{OUT}/places/{k}.json','w'),ensure_ascii=False,separators=(',',':'));search+=[[r[1],r[4],r[5],r[3]] for r in R]
D=lambda f,o:json.dump(o,open(f'{OUT}/{f}','w'),ensure_ascii=False,separators=(',',':'))
D('search.json',{'c':NAMES,'r':search});D('cells.json',sorted(cells));D('raw_tour.json',tour);D('raw_building.json',build);D('raw_brands.json',brands);D('raw_towns.json',towns)
D('raw_streets.json',{k:v[len(v)//2:len(v)//2+1] if len({(round(x[0]),round(x[1])) for x in v})==1 else [next(x for x in v if (round(x[0]),round(x[1]))==q) for q in sorted({(round(x[0]),round(x[1])) for x in v})] for k,v in streets.items()})
print('places',n,'cells',len(cells),'tour',len(tour),'building',len(build),'brands',len(brands),'towns',len(towns),'streets',len(streets))
if n<3000: raise SystemExit('Too few places, keeping the last good copy')
