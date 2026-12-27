"""Films a walkthrough of the real app, once for shoppers and once for businesses. Usage: film.py client|business <app url> <out folder>"""
import sys,json,time,base64,os,subprocess
from playwright.sync_api import sync_playwright
WHO,URL,OUT=sys.argv[1:4];W,H,S=390,780,2.0;K=2.5 # filmed in slow motion, then played at normal speed, so it is smooth
TMP=f'{OUT}/{WHO}_f';os.makedirs(TMP,exist_ok=True)
# two orders and one errand, so the demo shop has something to show
SETUP='''()=>{const n=Date.now(),mk=(i,ago,s,ful,who,it)=>{const sub=it.reduce((a,[p,q])=>a+pr(P.find(x=>x.id===p))*q,0),del=ful==='delivery'?2.5:0;S.orders.unshift({id:'o'+(n-ago*6e4),by:'c:demo-client',ref:'MK-'+String(n-ago*61e3).slice(-6),t:n-ago*6e4,hist:[n-ago*6e4],sid:B().sid,store:st(B().sid).n,ful,addr:ful==='delivery'?'14 King George Road, Avondale':'',name:who,phone:'0770 000 000',pids:it,items:it.map(([p,q])=>[P.find(x=>x.id===p).n,q,pr(P.find(x=>x.id===p))]),sub,del,fee:.3,total:sub+del+.3,s,method:'Cash on delivery',payref:'',code:'0000'})};mk(1,64,1,'collect','Demo customer',[['p3',2]]);mk(2,22,0,'delivery','Demo customer',[['p1',1],['p4',1]]);
S.errands.unshift({id:'e'+n,by:'c:demo-client',cust:'Demo customer',phone:'0770 000 000',ref:'ME-'+String(n).slice(-6),t:n-9e4,hist:[n-9e4],until:n+36e5,c:'Groceries',d:'Two bags of groceries from Avondale',km:4.2,min:11,offer:4,dest:[-17.7806,31.0530],name:'Mount Pleasant',pickup:st(B().sid).ll,pickName:st(B().sid).n,coords:null,offers:[],s:0});save();render()}'''
frames=[];caps=[];t0=None;skipped=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--force-device-scale-factor=2',f'--window-size={W},{H}','--hide-scrollbars','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);c=b.new_context(no_viewport=True,has_touch=True,geolocation={'latitude':-17.8290,'longitude':31.0520},permissions=['geolocation'],user_agent='Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Mobile Safari/537.36')
    c.add_init_script('''(()=>{let K=1,b=0,z=0;const p=performance.now.bind(performance),r=requestAnimationFrame.bind(window),t=setTimeout.bind(window),i=setInterval.bind(window),n=()=>b+(p()-z)/K;window.__slow=k=>{const v=n();z=p();b=v;K=k};performance.now=n;window.requestAnimationFrame=f=>r(()=>f(n()));window.setTimeout=(f,d,...a)=>t(f,(+d||0)*K,...a);window.setInterval=(f,d,...a)=>i(f,(+d||0)*K,...a)})()''')
    g=c.new_page();g.on('dialog',lambda d:d.dismiss());J=g.evaluate
    # videos inside Reels need TikTok and YouTube, which turn robots away, so their picture is shown instead
    c.route(lambda u:'youtube' in u or 'tiktok.com' in u or 'ytimg' in u,lambda r:r.abort())
    g.goto(URL);g.wait_for_timeout(3500)
    if g.locator('[data-g=skip]').count(): g.click('[data-g=skip]')
    g.click(f'[data-g=demo][data-v={WHO}]');g.wait_for_timeout(1500)
    J("()=>{S.me=[-17.829,31.052];S.located=true;AREA.at=null;document.querySelectorAll('#pop,#ask').forEach(e=>e.remove());render()}")
    # warm up, so the film never waits for a picture
    try: g.wait_for_function("()=>AREA.n>500&&EVD.some(e=>e.img)&&TOUR.length>100&&Object.keys(SIT).length>50",timeout=60000)
    except Exception: print('feeds slow')
    g.add_style_tag(content=":root,body{--font:Inter,'Inter Variable','DM Sans',sans-serif!important}"+'#fdot{position:fixed;z-index:99999;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#fff8;border:2px solid #0006;box-shadow:0 2px 14px #0004;pointer-events:none;opacity:0;transform:scale(1.5);transition:opacity .18s,transform .22s}#fdot.on{opacity:1;transform:scale(1)}*{scrollbar-width:none}');J("()=>document.body.insertAdjacentHTML('beforeend','<i id=\"fdot\"></i>')")
    cdp=c.new_cdp_session(g);cdp.send('Animation.enable')
    def fr(e):
        global t0
        ts=e['metadata']['timestamp']
        if t0 is None: t0=ts
        f=f'{TMP}/{len(frames):05d}.jpg';open(f,'wb').write(base64.b64decode(e['data']));frames.append(((ts-t0)/K,f));cdp.send('Page.screencastFrameAck',{'sessionId':e['sessionId']})
    cdp.on('Page.screencastFrame',fr)
    wait=lambda s:g.wait_for_timeout(int(s*1000*K))
    def cap(t,sub=''): caps.append((time.time(),t,sub))
    def scroll(to,s=1.2,sel=None):
        J("""([to,ms,sel])=>new Promise(ok=>{const e=sel?document.querySelector(sel):document.scrollingElement;if(!e)return ok();const a=e.scrollTop,b=typeof to==='string'?Math.max(0,a+document.querySelector(to).getBoundingClientRect().top-90):to,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms),q=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;e.scrollTop=a+(b-a)*q;k<1?requestAnimationFrame(f):ok()};requestAnimationFrame(f)})""",[to,s*1000,sel])
    def tap(sel,after=.9,n=0,quiet=False):
        try:
            l=g.locator(sel).nth(n);l.wait_for(state='visible',timeout=2500);bb=l.bounding_box()
            if bb and (bb['y']<70 or bb['y']+bb['height']>H-90) and not l.evaluate("e=>!!e.closest('#nav,#sh,#mapui,#ib,#ask,#reels')"): l.evaluate("e=>e.scrollIntoView({block:'center',behavior:'smooth'})");wait(.7);bb=l.bounding_box()
            elif bb and l.evaluate("e=>!!e.closest('#sh')") and (bb['y']<60 or bb['y']+bb['height']>H-20): l.evaluate("e=>e.scrollIntoView({block:'center',behavior:'smooth'})");wait(.7);bb=l.bounding_box()
            x,y=bb['x']+min(bb['width']/2,170),bb['y']+min(bb['height']/2,120);J("([x,y])=>{const d=document.getElementById('fdot');d.style.left=x+'px';d.style.top=y+'px';d.classList.add('on')}",[x,y]);wait(.28)
            l.evaluate("e=>e.click()");wait(.12);J("()=>document.getElementById('fdot')?.classList.remove('on')");wait(after);return True
        except Exception as e:
            skipped.append(sel) if not quiet else 0;return False
    def typ(sel,t,each=.09):
        try:
            g.locator(sel).first.focus();cur=''
            for ch in t: cur+=ch;g.locator(sel).first.evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}",cur);wait(each)
        except Exception: skipped.append('type '+sel)
    def home(): J("()=>{$('#sh')?.remove();$('#ib')?.remove();document.body.classList.remove('sx');S.coll=null;S.cat='All';S.q='';S.mode='st';S.show=null;S.tour=false;S.scope='near';const b=ACC.biz();if(b){B().tab='home'}else S.tab='home';render();scrollTo(0,0)}")
    def pre(js,s=1.5): J(js);g.wait_for_timeout(int(s*1000))
    # load the pictures of every screen once before filming
    for js in (["()=>scrollTo(0,99999)","()=>{S.tab='stores';S.cat='Restaurants';render()}","()=>{S.cat='Fuel';render()}","()=>{S.coll='travel';render()}","()=>{S.coll=null;S.tab='map';render()}","()=>{S.tab='home';render();document.querySelectorAll('.rail [data-a=prod]')[3].click()}","()=>document.querySelectorAll('.zth button')[1]?.click()","()=>document.querySelectorAll('.zth button')[2]?.click()","()=>{S.tab='home';S.cat='All';render();$('[data-evall]').click()}","()=>$('#sh')?.scrollTo(0,900)"] if WHO=='client' else ["()=>{B().tab='map';render()}","()=>{B().tab='hub';render()}","()=>{B().tab='home';render()}"]): pre(js,2.2)
    if WHO=='client': J("()=>{X.accept.s4={eco:1,cash:1};X.profile.s4=Object.assign({},X.profile.s4,{eco:'0770 000 000'})}")
    else: J(SETUP);wait(1)
    home();wait(2);J('k=>__slow(k)',K);cdp.send('Animation.setPlaybackRate',{'playbackRate':1/K});cdp.send('Page.startScreencast',{'format':'jpeg','quality':92,'maxWidth':W*4,'maxHeight':H*4,'everyNthFrame':1});wait(.4);T0=time.time()
    if WHO=='client':
        cap('Meet Mukoto','Everything around you, in one app');wait(1.4);scroll(480,1.5);wait(.6);scroll(1050,1.5);wait(.5);scroll(1650,1.5);wait(.5);scroll(2300,1.5);wait(.4);scroll(0,1.2)
        cap('One search finds everything','Shops, food, streets, events');typ('#q','total');wait(1.2);typ('#q','');typ('#q','pizza');wait(1.4);typ('#q','');J("()=>document.body.classList.remove('sx')");wait(.3)
        cap('Every place near you','With the real distance');tap('.cats [data-v=Fuel]',1.3);scroll(420,1.3);wait(.5);tap('.cats [data-v=Restaurants]',1.0);scroll(500,1.4);wait(.4)
        J("()=>{S.sid=(ST.filter(s=>/^nando|^chicken inn$|^kfc/i.test(s.n)&&near(s)).sort((a,b)=>km(a)-km(b))[0]||ST[0]).id}")
        cap('Real places, blue tick','With menus and prices before you leave home');J("()=>{S.tab='store';render();scrollTo(0,0)}");wait(1.4);scroll(700,1.6);wait(.9)
        cap('Shop from your phone','Pick a product, see it from every side');home();wait(.4);tap('.rail [data-a=prod]',1.2,3);tap('.zth button',.8,1);tap('.zth button',.7,2);scroll(330,1.1);wait(.4);tap('[data-pack]',1.1)
        cap('You choose how you get it','Delivery, a runner, or go yourself');J("()=>{document.querySelectorAll('#pop,#ask').forEach(e=>e.remove());S.tab='cart';render();scrollTo(0,0)}");wait(1);tap('.fop button',.9,1);tap('.fop button',.9,2);tap('.fop button',.8,0);scroll(260,1);wait(.5)
        cap('Find your way','The road, the time and the distance');J("()=>{S.tab='map';S.mode='st';render()}");wait(2.2);J("()=>goTo(ST.filter(s=>/^nando/i.test(s.n)&&!joined(s)&&near(s)).sort((a,b)=>km(b)-km(a))[0])");wait(4.2);J("()=>{S.mode='st';S.nav=null;S.tab='map';render()}");wait(.6)
        cap('Need a lift?','Plan it here, finish in inDrive or Bolt');J("()=>{S.mode='st';S.tab='map';render()}");wait(.8);tap('#mapui [data-ride]',.9);typ('#rdq','Sam Levy Village',.06);tap('[data-rdgo]',2.8);J("()=>$('#sh')?.remove()")
        cap('Send someone to fetch it','You set the price');J("()=>{S.tab='map';S.mode='err';S.show=null;render()}");wait(1.3);tap('#mapui .tier',.6,1,True);tap('[data-a=off][data-v=\".5\"]',.5,0,True);tap('[data-a=off][data-v=\".5\"]',.6,0,True);tap('#mapui .where',2.0,0,True);home();wait(.3)
        cap('What’s on','Real posters from every ticket seller');tap('#app [data-evall]',1.3);scroll(520,1.6,'#sh');wait(.5);scroll(0,.9,'#sh');tap('[data-evsr=\"263tickets\"]',1.2);tap('#evl .evc',1.6,1);scroll(330,1.1,'#sh');wait(.6)
        cap('Buy tickets without leaving','The ticket page opens inside the app');J("()=>{$('#sh')?.remove();evOpen(EVD.findIndex(e=>e.u.includes('megaticket')&&!e.x))}");wait(1.1);tap('#sh [data-web]',4.6);scroll(0,.1);J("()=>$('#ib')?.remove()");home();wait(.3)
        cap('Travel Zimbabwe','And hear the story behind the streets');tap('#app .va[data-coll=travel]',1.4);scroll(330,1.2);wait(.3);J("()=>trOpen(TOUR.find(t=>t.n==='Eastgate Centre')?.id||TOUR[0].id)");wait(1.8);tap('#sh [data-dth]',.7,1,True);tap('#sh [data-dth]',.6,2,True);J("()=>{$('#sh').remove();trOpen(TOUR.find(t=>t.n==='Samora Machel Avenue')?.id||TOUR[1].id)}");wait(1.2);scroll(420,1.4,'#sh');wait(1.2);J("()=>$('#sh').remove()");scroll(0,.5);tap('[data-tour=on]',4.0)
        cap('Book your trip','Tours, stays, flights and coaches');J("()=>{S.tour=false;S.coll='travel';S.tab='stores';render();scrollTo(0,0)}");wait(.4);tap('[data-trk=Book]',1.0);scroll(560,1.6);wait(.5)
        cap('See what is opening next','New malls and shops, added by themselves');home();J("()=>soonAll()");wait(2.2);scroll(360,1.4,'#sh');wait(.6)
        cap('Watch, then shop','Every video leads to the shop');J("()=>{$('#sh')?.remove();S.tab='reels';render();const e=[...document.querySelectorAll('.reel')].filter(x=>x.dataset.pid);$('#reelrail').scrollTo({top:e[1].offsetTop,behavior:'instant'})}");wait(2.2);J("()=>{const e=[...document.querySelectorAll('.reel')].filter(x=>x.dataset.pid);$('#reelrail').scrollTo({top:e[2].offsetTop,behavior:'smooth'})}");wait(2)
        home();cap('Mukoto','Find it. Get it. Go.');wait(2.6)
    else:
        cap('Mukoto for business','Your shop, in front of everyone nearby');wait(1.8);scroll(360,1.4);wait(1.2);scroll(900,1.5);wait(.5);scroll(0,1)
        cap('Your numbers every day','Sales, payments and orders');tap('#nav [data-v=hub]',1.6);scroll(380,1.3);wait(.7);scroll(980,1.6);wait(.7);scroll(1600,1.6);wait(.6);scroll(0,1)
        cap('Manage your products','Prices, photos and stock');tap('[data-ht=Products]',1.3);scroll(420,1.3);wait(.8);scroll(0,.7)
        cap('Bring your whole shop in','WhatsApp, Instagram, Facebook, TikTok or your website');tap('[data-ht=Import]',1.4);typ('#ac_ig','instagram.com/yourshop',.05);wait(.4);scroll(420,1.3);wait(.7);scroll(980,1.4);wait(.8)
        cap('See who is looking','Visitors on the map, and what they did');tap('#nav [data-v=map]',3.0);J("()=>{const s=document.querySelector('#mapui .sh');s&&s.scrollTo({top:260,behavior:'smooth'})}");wait(1.6)
        cap('Answer requests','People ask, you send your price');tap('[data-bmt=req]',2.0);cap('Take errands too','Earn by collecting and delivering');tap('[data-bmt=err]',2.0)
        cap('Runners customers can trust','ID, face, home and contacts are checked');J("()=>{B().tab='prof';render();scrollTo(0,0)}");wait(1);tap('[data-run=sec][data-v=run]',1.8);tap('[data-run=open]',2.0,0,True);J("()=>$('#sh')&&$('#sh').scrollTo({top:420,behavior:'smooth'})");wait(1.4);J("()=>$('#sh')?.remove()")
        cap('Your shop page','Looks like the apps people already know');J("()=>{psec='shop';B().tab='prof';render();scrollTo(0,0)}");wait(1.3);scroll(380,1.4);wait(.8);scroll(0,.7)
        cap('Sell with video','TikTok, Instagram or your own clip');J("()=>{B().tab='reels';render();const e=[...document.querySelectorAll('.reel')].filter(x=>x.dataset.pid);e[1]&&$('#reelrail').scrollTo({top:e[1].offsetTop,behavior:'instant'})}");wait(1.8);J("()=>{const e=[...document.querySelectorAll('.reel')].filter(x=>x.dataset.pid);e[2]&&$('#reelrail').scrollTo({top:e[2].offsetTop,behavior:'smooth'})}");wait(2.2)
        cap('Orders in one place','From new to delivered');J("()=>{B().tab='jobs';render();scrollTo(0,0)}");wait(2);scroll(260,1.2);wait(1)
        cap('Get paid your way','EcoCash, InnBucks, bank or cash');J("()=>{B().tab='hub';ht='Money';render();scrollTo(0,0)}");wait(1.6);scroll(420,1.4);wait(.8)
        cap('Know what works','Your busiest days and best sellers');J("()=>{ht='Analytics';render();scrollTo(0,0)}");wait(1.6);scroll(500,1.5);wait(.9)
        J("()=>{$('#sh')?.remove()}");home();cap('Mukoto for business','Open your shop today');wait(2.6)
    cdp.send('Page.stopScreencast');wait(.3);END=(time.time()-T0)/K;b.close()
from PIL import Image;print('footage',Image.open(frames[-1][1]).size)
print(WHO,'frames',len(frames),'length',round(END,1),'skipped',skipped)
caps=[(max(0,(t-T0)/K+.4),a,s) for t,a,s in caps]
json.dump({'end':END+.4,'caps':caps},open(f'{OUT}/{WHO}.json','w'))
with open(f'{OUT}/{WHO}.txt','w') as f:
    for i,(t,x) in enumerate(frames): f.write(f"file '{os.path.abspath(x)}'\nduration {max(.001,(frames[i+1][0] if i+1<len(frames) else END+.4)-t):.4f}\n")
    f.write(f"file '{os.path.abspath(frames[-1][1])}'\n")
