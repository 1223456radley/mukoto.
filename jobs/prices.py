"""Today's fuel prices from ZERA's own website, and the fixed prices in prices.json that places publish themselves."""
import json,os,re,html
def fuel(b):
    t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'(?is)<(script|style)\b.*?</\1>',' ',b))))
    def row(k):
        m=re.search(k+r'[^0-9]{0,40}(\d\.\d{2})[^0-9]{1,40}(\d{2,4}\.\d{2})',t)
        if not m or not .5<float(m[1])<5: raise ValueError('ZERA price not found: '+k)
        return float(m[1]),float(m[2])
    d=re.search(r'As of:?\s*(\d{1,2})[-/](\d{1,2})[-/](\d{4})',t)
    if not d or int(d[2])>12: raise ValueError('ZERA date not found')
    p,zp=row(r'E20\)?');q,zq=row(r'D50\)?')
    return {'petrol':p,'diesel':q,'zpetrol':zp,'zdiesel':zq,'d':f'{d[3]}-{int(d[2]):02d}-{int(d[1]):02d}'}
def run(get,load,save):
    o=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'prices.json')));was=(load('prices.json',{}) or {}).get('fuel')
    if was and was['d']>=o['fuel']['d']: o['fuel']=was
    save('prices.json',o)
    o['fuel']=fuel(get('https://www.zera.co.zw/'));save('prices.json',o)
    return len(o['places'])+2
