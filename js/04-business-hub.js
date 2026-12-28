/* Business side (runners and stores). Shares S, the styles and the icons with the customer app. */
S.closed=S.closed||{};S.edits=S.edits||{};
const B=()=>S.biz;
const applyEdits=()=>{for(const [id,e] of Object.entries(S.edits)){const i=P.findIndex(p=>p.id===id);if(i<0)continue;if(e.hide)P.splice(i,1);else Object.assign(P[i],e)}};applyEdits();
const saveProducts=()=>{try{localStorage.setItem('mukotoBiz',JSON.stringify(P.filter(p=>p.id[0]==='z')))}catch(e){toast('Storage is full')}};
const bbtn=(act,v,label,cls='btn')=>`<button class="${cls}" data-b="${act}" data-v="${v}">${label}</button>`;
const head=(i,t)=>`<h1 class="tr"><span class="ht">${ic(i,24)}${t}</span></h1>`;
const none=t=>`<div class="empty">${t}</div>`;
const inp=(id,label,val='',type='text')=>`<label for="${id}">${label}</label><input id="${id}" class="f" type="${type}" value="${esc(val)}">`;
const sw=(on,act,label)=>`<div class="box row sp"><b>${label}</b><button class="tgl ${on?'on':''}" data-b="${act}" role="switch" aria-checked="${!!on}" aria-label="${label}"></button></div>`;
const maps=ll=>`<button class="btn g" data-bn="${ll.join()}">${ic('nav',16)}Directions</button>`;
const stat=(n,l)=>`<div class="box"><h2>${n}</h2><span class="sm mute">${l}</span></div>`;

function signup(){return `${head('store','Mukoto for business')}<p class="mute">Deliver as a runner, or sell as a store.</p>
<div class="box"><h3>Runner</h3>${inp('bn','Your name',B().name)}${inp('bc','Transport, for example Bicycle or Honda Fit',B().car)}<label for="bm">Transport type</label><select id="bm" class="f"><option value="walk">On foot</option><option value="bike">Bicycle</option><option value="car">Car</option><option value="truck">Van</option></select>${bbtn('asrunner','','Continue as runner','btn w')}</div>
<div class="box"><h3>Store</h3><label for="bs">Your store</label><select id="bs" class="f">${ST.map(s=>`<option value="${s.id}">${esc(s.n)} · ${esc(s.a)}</option>`).join('')}</select>${bbtn('asstore','','Continue as store','btn w')}</div><button class="btn g w" data-zout>Log out</button>`}

const mine=()=>({e:S.errands.filter(e=>rqMine(e)),o:S.orders.filter(o=>o.srv?o.run:o.runner&&o.runner===B().name)});
function runnerJobs(){const m=mine(),ae=m.e.filter(e=>e.s<4&&!old(e)),ao=m.o.filter(o=>!fin(o));
const re=S.errands.filter(e=>!e.carrier&&e.until>Date.now()),ro=S.orders.filter(o=>o.ful!=='collect'&&o.s===3&&!o.runner&&!old(o));
const active=ae.map(e=>`<div class="box"><b>${esc(e.c)}</b><span class="tg d">${ERRSTAT[e.s]}</span><p class="sm">From ${esc(e.pickName)}<br>To ${esc(e.name)}<br>${esc(e.d||'')}</p><b>${M(e.offer)} cash</b><div class="row">${maps(e.s<2?e.pickup:e.dest)}${bbtn('estep',e.id,['','Item collected','On the way','Complete'][e.s]||'Update')}</div></div>`).join('')
+ao.map(o=>`<div class="box"><b>${esc(o.store)} delivery</b><span class="tg d">${STAT[o.s]}</span><p class="sm">To ${esc(o.addr)}<br>${esc(o.name||'')} ${esc(o.phone)}</p><b>Collect ${M(o.total)} cash</b><div class="row">${maps(st(o.sid).ll)}${o.s<6?bbtn('ostep',o.id,o.s<5?'Picked up':'In transit'):''}</div>${o.s===6?inp('h'+o.id,'Customer handover code','','tel')+bbtn('handover',o.id,'Confirm delivery','btn w'):''}</div>`).join('');
return `${head('box','Jobs')}${onLine()}${active}
<div class="h">Requests</div>${rqOpen().map(reqCard).join('')+ro.map(o=>`<div class="box"><div class="row sp"><b>${esc(o.store)} order</b><b>${M(o.del)} delivery</b></div><p class="sm">To ${esc(o.addr)}</p>${bbtn('claim',o.id,'Accept delivery','btn w')}</div>`).join('')||none('No requests right now.')}`}
function runnerEarn(){const m=mine(),e=m.e.filter(x=>x.s>=4),o=m.o.filter(x=>x.s>=7),total=e.reduce((a,x)=>a+x.offer,0)+o.reduce((a,x)=>a+x.del,0);
return `${head('card','Earnings')}<div class="grid">${stat(M(total),'Total earned')}${stat(e.length+o.length,'Jobs completed')}</div>${[...e.map(x=>[x.c,x.offer]),...o.map(x=>[x.store,x.del])].map(([n,v])=>`<div class="box row sp"><span>${esc(n)}</span><b>${M(v)}</b></div>`).join('')||none('Completed jobs appear here.')}`}

const myOrders=()=>S.orders.filter(o=>o.sid===B().sid);
function storeJobs(){const L=myOrders().filter(o=>!fin(o));return `${head('ticket','Orders')}${L.map(o=>{const c=o.ful==='collect';return `<div class="box"><div class="row sp"><b>${esc(o.ref)}</b><span class="tg d">${SL(o)[o.s]}</span></div><p class="sm">${o.items.map(([n,q])=>q+' × '+esc(n)).join('<br>')}</p><div class="row sp"><span class="sm mute">${c?'Collection':'Delivery'} · ${esc(o.phone)}</span><b>${M(o.total)}</b></div>${o.s<3?bbtn('ostep',o.id,['Accept order','Start preparing','Mark ready'][o.s],'btn w'):c?inp('h'+o.id,'Customer code','','tel')+bbtn('handover',o.id,'Confirm collection','btn w'):ownDel(o)||`<p class="sm mute">${o.runner?'Runner: '+esc(o.runner):'Waiting for a runner.'}</p>`}</div>`}).join('')||none('New orders appear here.')}`}
function storeProducts(){const own=P.filter(p=>p.sid===B().sid);return `${head('grid','Products')}<div class="box"><h3>Add a product</h3>${inp('pn','Name')}${inp('pp','Price in USD','','number')}${inp('po','Special price (optional)','','number')}${bbtn('add','','Add product','btn w')}</div>${own.map(p=>`<div class="box"><b>${esc(p.n)}</b><div class="grid">${'<div>'+inp('ep'+p.id,'Price',p.p,'number')+'</div><div>'+inp('eo'+p.id,'Special',p.o||'','number')+'</div>'}</div><div class="row">${bbtn('price',p.id,'Save')}${bbtn('remove',p.id,'Remove','btn g')}</div></div>`).join('')||none('Customers see sample items until you add your own.')}`}
function storeSales(){const L=myOrders(),done=L.filter(o=>o.s>=SL(o).length-1);return `${head('card','Sales')}<div class="grid">${stat(M(done.reduce((a,o)=>a+o.sub,0)),'Item sales completed')}${stat(done.length,'Orders completed')}${stat(L.filter(o=>!fin(o)).length,'Open orders')}${stat(P.filter(p=>p.sid===B().sid).length,'Own products')}</div>`}

function bizRender(){['#mapwrap','#mapui','#reels'].forEach(s=>$(s).style.display='none');$('#app').style.display='block';const b=B(),r=b.role;
const views=r==='runner'?{jobs:[runnerJobs,'box','Jobs'],money:[()=>runnerEarn(),'card','My statistics'],prof:[runnerProfile,'user','Profile']}:{jobs:[storeJobs,'ticket','Orders'],products:[storeProducts,'grid','Products'],money:[storeSales,'card','Sales']};
if(r&&!views[b.tab])b.tab='jobs';
$('#app').innerHTML=r?views[b.tab][0]():signup();
$('#nav').style.display=r?'flex':'none';$('#nav').innerHTML=r?Object.entries(views).map(([k,[,i,l]])=>`<button class="${b.tab===k?'on':''}" data-b="tab" data-v="${k}" aria-label="${l}">${ic(i,22)}</button>`).join(''):''}
function runnerProfile(){const u=ACC.get()||{},z=u.biz||{},r=(a,b)=>`<div class="box row sp"><span class="mute">${a}</span><b>${esc(b||'Not added')}</b></div>`;return `${head('user','Profile')}<div class="row" style="gap:14px"><span class="circ" style="width:76px;height:76px;font-size:28px;font-weight:800;background:#000;color:#fff">${esc((B().name||'R')[0].toUpperCase())}</span><div><h2>${esc(B().name)}</h2><span class="tg d acct">${ic('truck',14)}Business account</span></div></div><h3>Runner details</h3>${r('Transport',B().car)}${r('Number plate',z.plate)}${r('Area',z.area)}${r('Phone',u.phone)}${r('Email',u.email)}<button class="btn g w" data-zout>Log out</button>`}
const customerRender=render;
render=function(){if(S.tab==='biz')return bizRender();customerRender();if(S.tab==='home')$('#app').insertAdjacentHTML('beforeend',``)};
/* A closed store cannot take orders. */
document.addEventListener('click',ev=>{if(ev.target.closest('[data-a="place"]')&&S.closed[S.co]){ev.stopPropagation();toast('This store is closed right now')}},true);
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-b]');if(!t)return;const a=t.dataset.b,v=t.dataset.v,b=B(),val=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
const o=S.orders.find(x=>x.id===v),e=S.errands.find(x=>x.id===v),step=(x,n)=>{x.s=n;(x.hist=x.hist||[])[n]=Date.now()};
if(a==='enter'){S.tab='biz';scrollTo(0,0)}
else if(a==='exit')S.tab='home';
else if(a==='switch')b.role='';
else if(a==='tab'){b.tab=v;scrollTo(0,0)}
else if(a==='asrunner'){if(!val('bn')){toast('Add your name');return}Object.assign(b,{role:'runner',name:val('bn'),car:val('bc')||'On foot',mode:val('bm'),tab:'jobs'})}
else if(a==='asstore')Object.assign(b,{role:'store',sid:val('bs'),tab:'jobs'});
else if(a==='online')b.online=!b.online;
else if(a==='open')S.closed[b.sid]=!S.closed[b.sid];
else if(a==='offer'){const f=+val('f'+v);if(!(f>0)){toast('Enter a fare');return}if(!e||e.carrier||e.until<Date.now()){toast('This request has closed')}else{e.offers=(e.offers||[]).concat({id:'r'+Date.now(),real:1,name:b.name,rating:'New',rides:'',car:b.car,mode:b.mode,fare:f,eta:Math.max(2,Math.round(hv(S.me,e.pickup)*4))});toast('Offer sent')}}
else if(a==='claim'){if(o.runner)toast('Another runner took it');else{o.runner=b.name;step(o,4)}}
else if(a==='estep'){step(e,Math.min(4,e.s+1));if(e.s===4)toast('Job complete. Collect '+Mp(e.offer)+' in cash.')}
else if(a==='ostep')step(o,o.s+1);
else if(a==='handover'){if(val('h'+v)!==String(o.code)){toast('That code does not match');return}step(o,SL(o).length-1)}
else if(a==='add'){const p=+val('pp'),sp=+val('po');if(!val('pn')||!(p>0)){toast('Add a name and price');return}P.push({id:'z'+Date.now(),sid:b.sid,n:val('pn'),p,o:sp>0&&sp<p?sp:null,kw:''});saveProducts();toast('Product added')}
else if(a==='price'){const p=+val('ep'+v),sp=+val('eo'+v);if(!(p>0)){toast('Add a price');return}const c={p,o:sp>0&&sp<p?sp:null};Object.assign(pd(v),c);if(v[0]==='z')saveProducts();else S.edits[v]=c;toast('Price saved')}
else if(a==='remove'){const i=P.findIndex(p=>p.id===v);P.splice(i,1);delete S.cart[v];if(v[0]==='z')saveProducts();else S.edits[v]={hide:1}}
save();render()});
/* Keep a customer tab and a business tab on the same device in step. */
window.addEventListener('storage',ev=>{if(ev.key==='mukotoBiz'){try{const L=JSON.parse(ev.newValue||'[]');for(let i=P.length-1;i>=0;i--)if(P[i].id[0]==='z')P.splice(i,1);P.push(...L)}catch(e){}return}if(ev.key!=='mukoto4')return;let d;try{d=JSON.parse(ev.newValue)}catch(e){return}for(const k of ['orders','errands','closed','edits','msgs','rcom'])if(d[k])S[k]=d[k];applyEdits();
if(S.tab==='biz'){if(!/INPUT|SELECT/.test(document.activeElement.tagName))render()}else if(['orders','map','home'].includes(S.tab))render()});
/* Store owner experience: Home, Orders, Business Hub */
let X={stock:{},pay:{}};try{X=Object.assign(X,JSON.parse(localStorage.getItem('mukotoSeller')||'{}'))}catch(e){}
const oldBiz=bizRender,ownList=()=>P.filter(p=>p.sid===B().sid);
const pick=(kind,id,label,opts)=>`<label for="${kind+id}">${label}</label><select id="${kind+id}" class="f" data-x="${kind}" data-id="${id}">${opts.map(v=>`<option ${X[kind][id]===v?'selected':''}>${v}</option>`).join('')}</select>`;
const isLow=p=>X.stock[p.id]!==undefined&&X.stock[p.id]<=5;
bizRender=function(){
const wanted=B().tab;oldBiz();const b=B();if(b.role!=='store')return;b.tab=wanted;
if(!['home','jobs','hub','prof'].includes(b.tab)||b.fresh!==1){b.tab='home';b.fresh=1}
const L=myOrders(),open=L.filter(o=>!fin(o)),done=L.filter(o=>o.s>=SL(o).length-1),own=ownList(),low=own.filter(isLow);
const offers=own.filter(p=>p.o);
let x;
if(b.tab==='home')x=`<div class="row sp" style="margin-top:48px"><h2>${st(b.sid).n}</h2><button class="circ" data-b="tab" data-v="prof" aria-label="Profile">${avatar(b.sid,36)}</button></div>${sw(!S.closed[b.sid],'open',S.closed[b.sid]?'Closed':'Open')}
<div class="grid">${stat(open.length,'Open orders')}${stat(done.length,'Completed')}${stat(M(done.reduce((a,o)=>a+o.sub,0)),'Completed item sales')}${stat(low.length,'Low stock')}</div>
<h3>Today’s specials</h3>${offers.length?offers.map(p=>`<div class="box row sp"><b>${esc(p.n)}</b><span>${M(p.o)} <s class="mute">${M(p.p)}</s></span></div>`).join(''):none('Set a special price on a product below.')}
${storeProducts()}`;
else if(b.tab==='jobs')x=`${storeJobs()}<h3>Payments you’ve recorded</h3>${L.length?L.map(o=>`<div class="box"><div class="row sp"><b>${esc(o.ref)}</b><span>${M(o.sub)}</span></div>${pick('pay',o.id,'Payment status',['Not yet paid','Deposit paid','Partially paid','Paid','Refunded'])}</div>`).join(''):none('Orders from customers will appear here.')}`;
else if(b.tab==='prof')x=profilePage();
else x=`${head('grid','Business Hub')}<h3>Stock</h3>${own.length?own.map(p=>`<div class="box">${inp('st'+p.id,esc(p.n)+(isLow(p)?' (low)':''),X.stock[p.id]??'','number').replace('<input',`<input min="0" data-x="stock" data-id="${p.id}"`)}</div>`).join(''):none('Add a product on Home to track its stock.')}
<h3>Compare advertised prices</h3>${P.filter(p=>p.sid!==b.sid).slice(0,12).map(p=>`<div class="box row sp"><span>${esc(p.n)}</span><b>${M(p.o||p.p)}</b></div>`).join('')}`;
$('#app').innerHTML=x;
const tab=(k,i,l)=>`<button class="${b.tab===k?'on':''}" data-b="tab" data-v="${k}" aria-label="${l}">${ic(i,22)}</button>`;
$('#nav').innerHTML=tab('home','store','Store home')+tab('jobs','ticket','Orders')+tab('hub','grid','Business Hub')+`${tab('prof','user','Profile')}<button data-b="exit" aria-label="Back to shopping">${ic('home',22)}</button>`;
};
document.addEventListener('change',ev=>{const t=ev.target.closest('[data-x]');if(!t)return;const k=t.dataset.x,id=t.dataset.id;
if(k==='stock'){if(t.value==='')delete X.stock[id];else X.stock[id]=Math.max(0,Math.floor(+t.value))}else X[k][id]=t.value;
try{localStorage.setItem('mukotoSeller',JSON.stringify(X));toast('Saved')}catch(e){toast('Storage is full')}render()});
/* Business profile */
X.profile=X.profile||{};
let view='Products',editing=false;
let keep=()=>{try{localStorage.setItem('mukotoSeller',JSON.stringify(X));return true}catch(e){toast('Storage is full. Try a smaller photo.');return false}};
const applyProfile=()=>{for(const [id,f] of Object.entries(X.profile)){const s=st(id);if(s)for(const k of ['n','c','a','h'])if(f[k])s[k]=f[k]}};applyProfile();
const prof=id=>X.profile[id]||{};
const avatar=(id,size)=>`<span aria-hidden="true" style="width:${size}px;height:${size}px;flex:none;border-radius:50%;background:#000 center/cover;color:#fff;display:grid;place-items:center;font-weight:800;${prof(id).logo?`background-image:url(${prof(id).logo})`:''}">${prof(id).logo?'':st(id).n[0]}</span>`;
const cover=id=>prof(id).cover?`<div style="height:130px;border-radius:18px;background:url(${prof(id).cover}) center/cover"></div>`:'';
const about=(id,f=prof(id))=>`<div class="box"><p>${f.about||'No description yet.'}</p><p class="sm">${[st(id).a,st(id).h,f.phone&&'Phone '+f.phone,f.wa&&'WhatsApp '+f.wa,f.email,f.social,f.del&&'Delivery available',f.col&&'Collection available'].filter(Boolean).join('<br>')}</p></div>`;
const FIELDS=[['n','Store name'],['user','Username'],['about','Description'],['c','Category'],['a','Location'],['h','Opening hours'],['phone','Phone'],['wa','WhatsApp'],['email','Email'],['social','Social media link']];
function profilePage(){
const id=B().sid,s=st(id),f=prof(id),own=ownList();
if(editing)return `${head('user','Edit profile')}<div class="box">${FIELDS.map(([k,l])=>inp('f_'+k,l,f[k]??s[k]??'')).join('')}
<label for="logo">Logo</label><input id="logo" type="file" accept="image/*" data-img="logo"><label for="cover">Cover image</label><input id="cover" type="file" accept="image/*" data-img="cover">
${[['del','Delivery available'],['col','Collection available']].map(([k,l])=>`<label><input type="checkbox" id="f_${k}" ${f[k]?'checked':''}> ${l}</label>`).join('')}
<button class="btn w" data-p="save">Save profile</button><button class="btn g w" data-p="cancel">Cancel</button></div>`;
const list=a=>a.length?`<div class="grid">${a.map(p=>`<div class="box"><b>${esc(p.n)}</b><div>${M(p.o||p.p)}</div></div>`).join('')}</div>`:none(view==='Promotions'?'Set a special price on a product to show it here.':'Add products from your store home.');
const body=view==='Products'?list(own):view==='Promotions'?list(own.filter(p=>p.o)):view==='Reels'?none('Reel publishing for stores is not built yet.'):about(id);
return `${cover(id)}<div class="row">${avatar(id,76)}<div><h2>${s.n}</h2><span class="sm mute">${f.user?'@'+f.user+', ':''}${s.c}, ${s.a}${s.v?', verified':''}</span></div></div>
<p class="sm"><b>${own.length}</b> products</p><p>${f.about||''}</p>
<div class="fulrow"><button class="ftag" data-p="edit">Edit profile</button><button class="ftag" data-p="store">View store</button><button class="ftag" data-p="share">Share profile</button><button class="ftag" data-zout>Log out</button></div>
<div class="fulrow">${['Products','Reels','Promotions','About'].map(t=>`<button class="ftag" data-p="view" data-v="${t}" aria-pressed="${view===t}" style="${view===t?'background:#000;color:#fff':''}">${t}</button>`).join('')}</div>${body}
<h3>Settings</h3>${sw(!S.closed[id],'open','Store is open')}`}
const oldStore=storePage;
storePage=()=>oldStore()+(X.profile[S.sid]?about(S.sid):'');
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-p]');if(!t)return;const a=t.dataset.p,id=B().sid;if(!['edit','cancel','view','store','share','logout','save'].includes(a)||(a==='edit'&&B().tab!=='prof'))return;
if(a==='edit')editing=true;else if(a==='cancel')editing=false;else if(a==='view')view=t.dataset.v;
else if(a==='store'){S.sid=id;S.q='';S.tab='store';scrollTo(0,0)}
else if(a==='share'){const x=[st(id).n,st(id).a,prof(id).phone].filter(Boolean).join(', ');if(navigator.share)navigator.share({text:x}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(x).then(()=>toast('Store details copied'),()=>toast('Could not copy'));else toast('Sharing is not supported here');return}
else if(a==='logout'){ACC.clear();location.hash='';location.reload();return}
else if(a==='save'){const f=Object.assign({},prof(id));for(const [k] of FIELDS)f[k]=document.getElementById('f_'+k).value.replace(/[<>"]/g,'').trim();if(!f.n){toast('Add a store name');return}for(const k of ['del','col'])f[k]=document.getElementById('f_'+k).checked;X.profile[id]=f;if(!keep())return;applyProfile();editing=false;toast('Profile saved')}
render()});
/* Photos are resized before saving; the form keeps its typed values. */
document.addEventListener('change',ev=>{const t=ev.target,k=t.dataset&&t.dataset.img;if(!k||!t.files[0])return;const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,(k==='logo'?256:900)/im.width);c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const id=B().sid;(X.profile[id]=X.profile[id]||{})[k]=c.toDataURL('image/jpeg',.8);if(keep())toast('Photo saved')};im.onerror=()=>toast('Could not read that image');im.src=URL.createObjectURL(t.files[0])});
/* Business side v2: same five tabs as the customer side */
FIELDS.push(['mname','Merchant name'],['eco','EcoCash merchant code'],['inn','InnBucks number'],['bank','Bank name and account']);
for(const [id,f] of Object.entries(X.profile))if(f.ll&&st(id))st(id).ll=f.ll;
let manage=false,bmap=null;
const prevBiz=bizRender,row=(a,b)=>`<div class="box row sp"><span>${a}</span><b>${b}</b></div>`,title=(i,t)=>`<div class="h"><span class="ht">${ic(i,22)}${t}</span></div>`;
const bar=(l,v,max,txt)=>`<div style="margin:8px 0"><div class="row sp sm"><span>${l}</span><b>${txt}</b></div><div style="height:8px;border-radius:8px;background:#e8e8e8"><div style="height:8px;border-radius:8px;background:#000;width:${max?v/max*100:0}%"></div></div></div>`;
const bizTop=id=>`<div class="row sp hrow"><span></span><div class="row" style="gap:8px"><button class="circ" data-loc="open" aria-label="Location">${ic('pin')}</button><button class="circ" data-s="notes" aria-label="Notifications">${ic('bell')}</button><button class="circ" data-b="tab" data-v="prof" aria-label="Profile">${avatar(id,36)}</button></div></div>`;
function bizHome(id){const own=ownList(),sp=own.filter(p=>p.o),open=myOrders().filter(o=>!fin(o)).length;
return `${bizTop(id)}<h1 style="font-size:34px;margin-top:18px">${st(id).n}</h1>
<div class="rail"><button class="story you" data-p="manage"><div class="ring">${ic('plus',22)}</div>Add</button>${own.map(p=>`<button class="story" data-p="manage"><div class="ring"><b class="ph" style="${img(p.kw,120,120,p.id,COL[st(id).c])}"></b></div>${esc(p.n.split(' ')[0])}</button>`).join('')}</div>
<button class="up" data-b="tab" data-v="jobs"><div><span class="mute sm">Up next</span><h2>${open} open order${open===1?'':'s'}</h2></div></button>
${title('zap','Today’s specials')}<div class="rail">${sp.map(p=>`<button class="sc ph" data-p="manage" style="${img(p.kw,520,380,p.id,COL[st(id).c])}"><span class="b">Save ${M(p.p-p.o)}</span><h3>${esc(p.n)}</h3><span class="sm">${M(p.o)}</span></button>`).join('')||none('Set a special price to feature a product.')}</div>
${title('grid','My products')}<div class="grid">${own.map(p=>`<div class="pr" data-p="manage"><div class="e ph" style="${img(p.kw,360,260,p.id,COL[st(id).c])}"></div><b>${esc(p.n)}</b><div>${M(p.o||p.p)}</div></div>`).join('')}</div>
<button class="btn w" data-p="manage">${manage?'Close product editor':'Add or edit products'}</button>${manage?`<div id="editor">${storeProducts()}</div>`:''}`}
const openReqs=()=>S.errands.filter(e=>!e.carrier&&e.until>Date.now()&&e.pickup&&(isDemo()||hv(st(B().sid).ll,e.pickup)<=(prof(B().sid).radius||40)));
function bizMap(){const L=openReqs();return `${head('map','Customer requests')}<div id="bmap" style="height:45vh;border-radius:18px;overflow:hidden;background:#e8e8e8"></div>${L.map(e=>`<div class="box"><b>${esc(e.d||'Request')}</b><p class="sm mute">From ${esc(e.pickName||'nearby')}, customer offers ${Mp(e.offer||0)}</p>${inp('f'+e.id,'Your price','','number')}${bbtn('offer',e.id,'Send quote','btn w')}</div>`).join('')||none('No open requests. New customer errands appear here.')}`}
function drawMap(id){if(!window.maplibregl||!$('#bmap'))return;bmap=new maplibregl.Map({container:'bmap',style:STYLE,center:ll2(st(id).ll),zoom:12});new maplibregl.Marker({color:'#000'}).setLngLat(ll2(st(id).ll)).addTo(bmap);openReqs().forEach(e=>new maplibregl.Marker({color:'#888'}).setLngLat(ll2(e.pickup.map(n=>+n.toFixed(3)))).addTo(bmap))}
function bizHub(id){const L=myOrders(),done=L.filter(o=>o.s>=SL(o).length-1),total=done.reduce((a,o)=>a+o.sub,0),own=ownList(),f=prof(id);
const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5),k=d.toDateString();return [d.toLocaleDateString('en',{weekday:'short'}),done.filter(o=>new Date((o.hist&&o.hist[0])||o.t).toDateString()===k).reduce((a,o)=>a+o.sub,0)]});
const max=Math.max(...days.map(d=>d[1])),most=Math.max(1,...own.map(p=>X.stock[p.id]||0));
return `${bizTop(id)}${head('grid','Business Hub')}<div class="grid">${stat(M(total),'Completed sales')}${stat(L.length,'Orders')}${stat(M(done.length?total/done.length:0),'Average order')}${stat(own.filter(isLow).length,'Low stock')}</div>
${title('card','Sales, last 7 days')}<div class="box">${days.map(([d,v])=>bar(d,v,max,M(v))).join('')}</div>
${title('card','Payment methods')}${row('EcoCash',f.eco||'Not added')}${row('InnBucks',f.inn||'Not added')}${row('Bank',f.bank||'Not added')}<button class="btn g w" data-p="edit">Edit payment details</button>
<div class="box">${['Not yet paid','Deposit paid','Partially paid','Paid','Refunded'].map(s=>{const n=L.filter(o=>(X.pay[o.id]||'Not yet paid')===s).length;return bar(s,n,L.length,n)}).join('')}</div>
${title('box','Stock levels')}<div class="box">${own.map(p=>bar(esc(p.n),X.stock[p.id]||0,most,X.stock[p.id]??'Not counted')).join('')}</div>
${own.map(p=>`<div class="box">${inp('st'+p.id,'Count for '+esc(p.n),X.stock[p.id]??'','number').replace('<input',`<input min="0" data-x="stock" data-id="${p.id}"`)}</div>`).join('')}
${title('grid','Other stores’ prices')}${P.filter(p=>p.sid!==id).slice(0,6).map(p=>row(esc(p.n),M(p.o||p.p))).join('')}`}
function bizProfile(id){if(editing)return profilePage()+`<button class="btn g w" data-p="here">Set store location to where I am</button>`;
const s=st(id),f=prof(id),L=myOrders(),n=(v,l)=>`<div style="text-align:center;flex:1"><h2>${v}</h2><span class="sm">${l}</span></div>`;
return `${cover(id)}<div class="row" style="margin-top:56px">${avatar(id,86)}${n(ownList().length,'Products')}${n(L.length,'Orders')}${n(L.filter(o=>o.s>=SL(o).length-1).length,'Completed')}</div>
<h3>${s.n}</h3><p class="sm mute">${f.user?'@'+f.user+', ':''}${s.c}</p><span class="tg d acct">${ic('store',14)}Business account</span><p>${f.about||''}</p>
<div class="fulrow"><button class="ftag" data-p="edit">Edit profile</button><button class="ftag" data-p="share">Share profile</button><button class="ftag" data-zout>Log out</button></div>
<h3>Business details</h3>${row('Type of business',s.c)}${row('Location',s.a)}${row('Hours',s.h)}${row('Phone',f.phone||'Not added')}
<h3>Merchant details</h3>${row('Merchant name',f.mname||'Not added')}${row('EcoCash code',f.eco||'Not added')}${row('InnBucks',f.inn||'Not added')}${row('Bank',f.bank||'Not added')}
`}
bizRender=function(){const b=B();if(b.role!=='store')return prevBiz();
if(!['home','map','reels','jobs','hub','prof','edit'].includes(b.tab)||b.fresh!==1){b.tab='home';b.fresh=1}
const id=b.sid,t=b.tab,reels=t==='reels';if(bmap){bmap.remove();bmap=null}
$('#mapwrap').style.display=$('#mapui').style.display='none';$('#reels').style.display=reels?'block':'none';$('#app').style.display=reels?'none':'block';
if(reels)reelsMount();else{reelsUnmount();$('#app').innerHTML=t==='home'?bizHome(id):t==='map'?bizMap():t==='hub'?bizHub(id):t==='prof'?bizProfile(id):`${storeJobs()}<h3>Payment status</h3>${myOrders().map(o=>`<div class="box">${pick('pay',o.id,esc(o.ref),['Not yet paid','Deposit paid','Partially paid','Paid','Refunded'])}</div>`).join('')||none('No orders yet.')}`;if(t==='map')drawMap(id)}
$('#nav').style.display='flex';$('#nav').innerHTML=[['home','home','Home'],['map','map','Map'],['reels','play','Reels'],['jobs','ticket','Orders'],['hub','grid','Business Hub']].map(([k,i,l])=>`<button class="${t===k?'on':''}" data-b="tab" data-v="${k}" aria-label="${l}">${ic(i,22)}</button>`).join('')};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-p]');if(!t)return;const a=t.dataset.p,b=B();
if(a==='manage'){manage=t.classList.contains('btn')?!manage:true;render();const e=$('#editor');if(e)e.scrollIntoView()}
else if(a==='edit'&&b.tab!=='prof'){b.tab='prof';render();scrollTo(0,0)}
else if(a==='here'&&navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>{const ll=[p.coords.latitude,p.coords.longitude];(X.profile[b.sid]=X.profile[b.sid]||{}).ll=ll;st(b.sid).ll=ll;if(keep())toast('Location saved')},()=>toast('Allow location access and try again'))});
/* A business account stays on the business side: reel links into the shop are held back. */
document.addEventListener('click',ev=>{const t=ev.target.closest('#reels [data-a]');if(S.tab==='biz'&&t&&!/like|save|snd|share|feed|radd|comment|^cm/i.test(t.dataset.a)){ev.stopPropagation();toast('This link opens on the customer side')}},true);
if(ACC.biz())S.tab='biz';
/* v3: customer-style map, product editor with price guide, scrolling cards */
FIELDS.splice(-4);X.det=X.det||{};ownShot=i=>(X.det[i]||{}).photo||'';
let pid=null;
const det=i=>X.det[i]||{},rail=h=>`<div class="rail">${h}</div>`,card=(h,w=150)=>`<div class="box" style="flex:0 0 ${w}px;margin:0">${h}</div>`,mini=(a,b,c='')=>card(`<span class="sm mute">${a}</span><h2>${b}</h2><span class="sm">${c}</span>`);
const pimg=p=>det(p.id).photo?`background:url(${det(p.id).photo}) center/cover`:img(p.kw,520,380,p.id,COL[st(p.sid).c]);
const isPhone=n=>!/charger|case|cover|cable|holder|screen/i.test(n)&&/\b(iphone|smartphone|phone|galaxy|redmi|tecno|itel|pixel|infinix)\b/i.test(n);
const toks=n=>n.toLowerCase().match(/[a-z]+|\d+/g)||[],nums=n=>(n.match(/\d+/g)||[]).join();
const factor=d=>({'Like new':.85,Used:.7}[d.cond]||1)*(d.bat&&d.bat<80?.9:1);
function priceRange(name,id,d){const a=new Set(toks(name));const L=P.filter(p=>{if(p.sid===B().sid||p.id===id||nums(p.n)!==nums(name))return false;const b=new Set(toks(p.n)),n=[...a].filter(x=>b.has(x)).length;return n/(a.size+b.size-n)>=.6&&(!isPhone(name)||!det(p.id).storage||det(p.id).storage===d.storage)});
if(!a.size||!L.length)return null;const v=L.map(p=>(p.o||p.p)/factor(det(p.id))*factor(d));return {lo:Math.min(...v)*.85,hi:Math.max(...v)*1.2,n:L.length}}
const val=i=>{const e=document.getElementById(i);return e?e.value.trim():''};
const form=()=>({name:val('e_n').replace(/[<>"]/g,''),d:{storage:val('e_storage'),cond:val('e_cond'),bat:+val('e_bat')||0}});
function showRange(){const f=form(),r=priceRange(f.name,pid,f.d),e=$('#range');if(!e)return;e.innerHTML=r?`<b>Fair price: ${M(r.lo)} to ${M(r.hi)}</b><br>Based on ${r.n} similar listing${r.n>1?'s':''} on Mukoto.`:'No similar listing on Mukoto yet, so no price range can be shown.';const ph=$('#phone');if(ph)ph.hidden=!isPhone(f.name)}
function editor(){const p=P.find(x=>x.id===pid)||{n:'',p:'',o:''},d=det(pid),sel=(i,l,o,v)=>`<label for="${i}">${l}</label><select id="${i}" class="f">${o.map(x=>`<option value="${x}" ${v===x?'selected':''}>${x||'Choose'}</option>`).join('')}</select>`;
return `<div class="row sp" style="margin-top:56px"><button class="circ" data-b="tab" data-v="home" aria-label="Back">${ic('back')}</button><b>${p.id?'Edit product':'New product'}</b><span style="width:44px"></span></div>
<div class="row" style="align-items:stretch;gap:8px"><label id="phimg" aria-label="Change photo" style="display:block;flex:1;height:280px;border-radius:20px;margin:12px 0;cursor:pointer;${p.id?pimg(p):'background:#e8e8e8'}"><span class="tg">Change photo</span><input id="e_photo" type="file" accept="image/*" hidden></label><div style="display:flex;flex-direction:column;gap:8px;margin:12px 0;width:82px">${[['box',X.stock[pid]??'?','in stock'],['ticket',myOrders().reduce((a,o)=>a+o.items.reduce((c,[n,q])=>c+(n===p.n?q:0),0),0),'ordered'],['zap',p.o?'On':'Off','special']].map(([i,v,l])=>`<div class="box sm" style="flex:1;margin:0;padding:6px;text-align:center">${ic(i,22)}<br><b>${v}</b><br>${l}</div>`).join('')}</div></div>
${inp('e_n','Product name',p.n).replace('class="f"','class="f" style="font-size:24px;font-weight:800"')}${inp('e_tags','Short tags, separated by commas',d.tags||'')}
<div id="phone" hidden>${sel('e_storage','Storage',['','32GB','64GB','128GB','256GB','512GB'],d.storage)}${sel('e_cond','Condition',['','New','Like new','Used'],d.cond)}${inp('e_bat','Battery health (%)',d.bat||'','number')}</div>
<div class="grid"><div>${inp('e_p','Price (USD)',p.p,'number')}</div><div>${inp('e_o','Special price',p.o||'','number')}</div></div><p class="box sm" id="range"></p>
${[1,2,3].map(i=>inp('e_h'+i,'Highlight '+i,d['h'+i]||'')).join('')}${inp('e_desc','Description',d.desc||'')}${inp('e_st','Stock count',X.stock[pid]??'','number')}
<button class="btn w" style="border-radius:999px" data-p="psave">Save product</button>${p.id?`<button class="btn g w" data-b="remove" data-v="${p.id}">Remove product</button>`:''}`}
/* How products do across the whole app: sales first, then how many people saved or carted them. */
const market=()=>{const n={},w={},k=(sid,nm)=>sid+'|'+nm;S.orders.forEach(o=>(o.items||[]).forEach(([nm,q])=>{n[k(o.sid,nm)]=(n[k(o.sid,nm)]||0)+q}));(S.favs||[]).forEach(v=>w[v]=(w[v]||0)+1);Object.keys(S.cart||{}).forEach(v=>w[v]=(w[v]||0)+1);return P.filter(p=>st(p.sid)&&!p.hold).map(p=>({p,n:Math.max(n[k(p.sid,p.n)]||0,typeof SOLD==='object'&&SOLD[p.sid+'|'+p.n]||0),w:(w[p.id]||0)+(p.o?.5:0)})).sort((a,b)=>b.n-a.n||b.w-a.w||a.p.p-b.p.p)};
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-mkp]');if(!b)return;const p=pd(b.dataset.v),o=P.filter(x=>x.id!==p.id&&norm(x.n)===norm(p.n)).map(x=>x.o||x.p),m=market().find(x=>x.p.id===p.id);sheet('Market',`<div class="ph" style="${pimg(p)};height:240px;border-radius:26px"></div><h1 style="margin:16px 0 4px">${esc(p.n)}</h1><p class="mute" style="margin:0 0 14px">${esc(st(p.sid).n)}</p><div class="box"><div class="row sp"><span>Price</span><b>${M(p.o||p.p)}</b></div><div class="row sp" style="margin-top:10px"><span>Sold in the app</span><b>${m.n}</b></div>${o.length?`<div class="row sp" style="margin-top:10px"><span>Same item elsewhere</span><b>from ${M(Math.min(...o))}</b></div>`:''}</div>`)});
bizHome=id=>{const own=ownList(),m=new Date().toISOString().slice(0,7),sold={};
myOrders().filter(o=>{const t=(o.hist&&o.hist[0])||o.t;return t&&new Date(t).toISOString().slice(0,7)===m}).forEach(o=>o.items.forEach(([n,q])=>sold[n]=(sold[n]||0)+q));
const best=own.filter(p=>sold[p.n]).sort((a,b)=>sold[b.n]-sold[a.n]),open=myOrders().filter(o=>!fin(o)).length,tile=p=>`<button class="pr" data-p="open" data-v="${p.id}"><div class="e" style="${pimg(p)}"></div><b>${esc(p.n)}</b><div>${M(p.o||p.p)}</div></button>`;
return `${bizTop(id)}<h1 style="font-size:34px;margin-top:18px">${st(id).n}</h1>
<div class="rail"><button class="story you" data-p="open" data-v=""><div class="ring">${ic('plus',22)}</div>Add</button>${own.map(p=>`<button class="story" data-p="open" data-v="${p.id}"><div class="ring"><b style="${pimg(p)}"></b></div>${esc(p.n.split(' ')[0])}</button>`).join('')}</div>
<button class="up" data-b="tab" data-v="jobs"><div><span class="mute sm">Up next</span><h2>${open} open order${open===1?'':'s'}</h2></div></button>
${title('zap','Best sellers on Mukoto')}<p class="sm mute" style="margin:-4px 0 12px">Every product in the app, best sellers first. ${best.length?'Yours sold '+best.reduce((a,p)=>a+sold[p.n],0)+' this month.':''}</p><div class="rail">${market().slice(0,40).map(({p,n})=>`<button class="sc mktc ph" ${p.sid===id?`data-p="open"`:'data-mkp'} data-v="${p.id}" style="${pimg(p)}"><span class="b">${n?n+' sold':p.o?'On special':'Listed'}</span><h3>${esc(p.n)}</h3><span class="sm">${M(p.o||p.p)} · ${p.sid===id?'Yours':esc(st(p.sid).n)}</span></button>`).join('')}</div>
${title('grid','My products')}<div class="pg2">${own.map(x=>mpCard(x,id)).join('')}</div>`};
const payForm=id=>{const f=prof(id);return `<h3 id="payform">Payment details</h3><div class="box">${inp('pay_mname','Merchant name',f.mname||'')}${inp('pay_eco','EcoCash merchant code',f.eco||'')}${inp('pay_inn','InnBucks number',f.inn||'')}${inp('pay_bank','Bank name and account',f.bank||'')}<button class="btn w" data-p="paysave">Save payment details</button></div>`};
const oldP=bizProfile;bizProfile=id=>editing?oldP(id):oldP(id).replace(/<h3>Merchant details[\s\S]*?(?![\s\S])/,()=>payForm(id));
bizHub=id=>{const L=myOrders(),done=L.filter(o=>o.s>=SL(o).length-1),total=done.reduce((a,o)=>a+o.sub,0),own=ownList(),f=prof(id);
const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-i*864e5),l=done.filter(o=>new Date((o.hist&&o.hist[0])||o.t).toDateString()===d.toDateString());return mini(i?d.toLocaleDateString('en',{weekday:'short',day:'numeric',month:'short'}):'Today',M(l.reduce((a,o)=>a+o.sub,0)),l.length+' orders')});
return `${bizTop(id)}${head('grid','Business Hub')}<div class="grid">${stat(M(total),'Completed sales')}${stat(L.length,'Orders')}${stat(M(done.length?total/done.length:0),'Average order')}${stat(own.filter(isLow).length,'Low stock')}</div>
${title('card','Sales')}${rail(days.join(''))}
${title('card','Payment methods')}${rail([['EcoCash',f.eco],['InnBucks',f.inn],['Bank',f.bank]].map(([a,v])=>card(`<b>${a}</b><p class="sm">${v||'Not added'}</p>`)).join(''))}${payForm(id)}
${title('box','Stock levels')}${rail(own.map(p=>card(`<b>${esc(p.n)}</b>${isLow(p)?'<span class="tg d">Low</span>':''}${inp('st'+p.id,'In stock',X.stock[p.id]??'','number').replace('<input',`<input min="0" data-x="stock" data-id="${p.id}"`)}`,170)).join(''))}
${title('grid','Other stores’ prices')}${rail(P.filter(p=>p.sid!==id).slice(0,12).map(p=>mini(st(p.sid).n,M(p.o||p.p),esc(p.n))).join(''))}`};
function mapSheet(){initMap();if(!map){$('#mapwrap').style.display='none';$('#app').style.display='block';$('#app').innerHTML=none('The map needs an internet connection.');$('#mapui').innerHTML='';return}
const L=openReqs(),id=B().sid;$('#mapui').innerHTML=`<div class="mtop"><button class="circ" data-b="tab" data-v="home" aria-label="Back">${ic('back')}</button><button class="circ" data-s="notes" aria-label="Notifications">${ic('bell')}</button></div><div class="sh ${S.low?'low':''}"><button class="grab" aria-label="Expand or collapse"></button><div class="row sp"><b>Customer requests</b><span class="sm mute">${L.length} open</span></div>${L.map(e=>`<div class="box"><b>${esc(e.d||'Request')}</b><p class="sm mute">From ${esc(e.pickName||'nearby')}, offers ${Mp(e.offer||0)}</p>${inp('f'+e.id,'Your price','','number')}${bbtn('offer',e.id,'Send quote','btn w')}</div>`).join('')||none('No open requests right now.')}</div>`;
map.resize();drop();spot(st(id).ll,st(id),st(id).n);repin()}
const v2=bizRender;bizRender=function(){const b=B();if(b.role!=='store')return v2();const t=b.tab;
if(t==='edit'||t==='map'){b.tab='home';v2();b.tab=t;if(t==='edit'){$('#app').innerHTML=editor();showRange()}else{$('#app').style.display='none';$('#mapwrap').style.display=$('#mapui').style.display='block';mapSheet();$('#nav [data-v="home"]').classList.remove('on');$('#nav [data-v="map"]').classList.add('on')}}else v2()};
document.addEventListener('input',ev=>{if(/^e_(n|storage|cond|bat)$/.test(ev.target.id))showRange()});
document.addEventListener('change',ev=>{const t=ev.target;if(t.id!=='e_photo')return;const files=[...t.files],room=20-shots.length;if(files.length>room)toast('A product can have up to 20 photos');files.slice(0,room).forEach(file=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),r=Math.min(1,500/im.width);c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);shots.push(c.toDataURL('image/jpeg',.7));fade($('#phimg'),shots[shots.length-1]);dots(shots.length-1)};im.src=URL.createObjectURL(file)});t.value=''});
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-p]');if(!t)return;const a=t.dataset.p,b=B();
if(a==='open'){pid=t.dataset.v||'z'+Date.now();b.tab='edit';render();scrollTo(0,0)}
else if(a==='paysave'){const f=X.profile[b.sid]=X.profile[b.sid]||{};for(const k of ['mname','eco','inn','bank'])f[k]=val('pay_'+k).replace(/[<>"]/g,'');if(keep()){success('Your payment details are saved.');render()}}
else if(a==='psave'){const {name,d}=form(),price=+val('e_p'),sp=+val('e_o');if(!name||!(price>0)){toast('Add a name and price');return}
if(isPhone(name)&&!(d.storage&&d.cond&&d.bat>0&&d.bat<=100)){toast('Add storage, condition and battery health');return}
const r=priceRange(name,pid,d);if(r&&price>+r.hi.toFixed(2)){toast('Price is above the fair limit of '+M(r.hi));return}
const c={n:name,p:price,o:sp>0&&sp<price?sp:null};let p=P.find(x=>x.id===pid);if(!p){p={id:pid,sid:b.sid,kw:''};P.push(p)}Object.assign(p,c);delete X.drafts[pid];
if(pid[0]==='z')saveProducts();else S.edits[pid]=Object.assign({},S.edits[pid],c);
X.det[pid]=Object.assign({},det(pid),d,{tags:val('e_tags'),hl:val('e_hl')},shots.length?{photos:shots,photo:shots[0]}:{});
if(val('e_st')!=='')X.stock[pid]=Math.max(0,Math.floor(+val('e_st')));if(keep()){save();success('Your product is saved.');b.tab='home';render()}}});
/* Product editor laid out like the reference */
let shots=[];
const hl=d=>d.hl??[d.h1,d.h2,d.h3,d.desc].filter(Boolean).join('\n');
const bare='border:0;background:transparent;padding:4px 0;width:100%;box-sizing:border-box';
editor=function(){const p=P.find(x=>x.id===pid)||X.drafts[pid]||{n:'',p:'',o:'',sid:B().sid},d=det(pid);shots=d.photos?d.photos.slice():d.photo?[d.photo]:[];
const sold=myOrders().reduce((a,o)=>a+o.items.reduce((c,[n,q])=>c+(n===p.n?q:0),0),0);
const sel=(i,l,o,v)=>`<div><label for="${i}">${l}</label><select id="${i}" class="f">${o.map(x=>`<option value="${x}" ${v===x?'selected':''}>${x||'Choose'}</option>`).join('')}</select></div>`;
const tile=(i,id,l)=>`<div style="flex:1;background:#e9e9e9;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:12px">${ic(i,26)}<b id="${id}"></b><span>${l}</span></div>`;
const bg=shots[0]?`background:url(${shots[0]}) center/cover`:p.id?pimg(p):'background:#fff';
return `<div class="row sp hrow"><span></span><b>${p.id?'Edit product':'New product'}</b><button class="circ" data-b="tab" data-v="home" aria-label="Back">${ic('back')}</button></div>
<div style="display:flex;gap:8px;margin-top:12px;height:300px"><div id="phimg" style="flex:1;position:relative;border-radius:14px;${bg}">${sold?'<span class="tg" style="position:absolute;top:10px;left:10px">'+ic('zap',12)+' Bestseller</span>':''}<label class="tg" style="position:absolute;bottom:10px;right:10px;margin:0;cursor:pointer">Add photo<input id="e_photo" type="file" accept="image/*" multiple hidden></label></div>
<div style="width:80px;display:flex;flex-direction:column;gap:6px">${tile('box','t_st','in stock')}${tile('ticket','t_or','ordered')}${tile('zap','t_sp','special')}</div></div>
<div id="dots" style="display:flex;justify-content:center;gap:2px;min-height:28px"></div>
<div class="sm mute">${stars(0)} No ratings yet</div>
<span hidden id="t_sold">${sold}</span>
<input id="e_n" aria-label="Product name" placeholder="Product name" value="${esc(p.n)}" style="${bare};font:800 28px var(--font)">
<div id="chips" class="fulrow" style="flex-wrap:wrap"></div><input id="e_tags" class="f" aria-label="Short tags" placeholder="#fresh #local" value="${esc(d.tags||'')}">
<div id="phone" hidden><div class="grid">${sel('e_storage','Storage',['','32GB','64GB','128GB','256GB','512GB'],d.storage)}${sel('e_cond','Condition',['','New','Like new','Used'],d.cond)}</div>${inp('e_bat','Battery health (%)',d.bat||'','number')}</div>
<div id="pview" class="row" style="gap:10px;margin-top:12px;align-items:center"></div>
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${[['e_p','Price USD',p.p],['e_o','Special price',p.o||''],['e_st','Stock',X.stock[pid]??'']].map(([i,l,v])=>`<div><label for="${i}">${l}</label><input id="${i}" class="f" type="number" min="0" value="${v}" style="width:100%;box-sizing:border-box"></div>`).join('')}</div>
<div id="bul" style="margin-top:12px"></div><label for="e_hl">Highlights, one per line</label><textarea id="e_hl" class="f" rows="3" style="width:100%;box-sizing:border-box">${esc(hl(d))}</textarea>
<div style="display:flex;gap:8px;margin-top:14px"><button data-p="psave" style="flex:2;display:flex;justify-content:space-between;align-items:center;gap:8px;background:#000;color:#fff;border-radius:999px;padding:16px 18px;font-weight:800;white-space:nowrap">Save<span id="bprice"></span></button>${p.id?`<button data-b="remove" data-v="${p.id}" style="flex:1;border:1px solid #000;border-radius:999px;font-weight:800;background:transparent">Remove</button>`:''}</div>
${P.some(x=>x.id===pid)?'':'<button class="btn g w" data-s="savedraft">Save as draft</button>'}<p class="sm" id="range" style="text-align:center"></p>`};
function live(){if(!$('#pview'))return;const n=+val('e_p'),o=+val('e_o'),on=o>0&&o<n,off=on?Math.round((1-o/n)*100):0,s=val('e_st');
$('#t_st').textContent=s===''?'?':s;$('#t_or').textContent=$('#t_sold').textContent;$('#t_sp').textContent=on?off+'%':'No';
$('#pview').innerHTML=n>0?(on?`<s class="mute" style="font-size:20px">${M(n)}</s><b style="font-size:24px">${M(o)}</b><span class="tg d">Save ${off}%</span>`:`<b style="font-size:24px">${M(n)}</b>`):'';
$('#bprice').innerHTML=n>0?(on?`${M(o)} <s style="opacity:.6">${M(n)}</s>`:M(n)):'';
$('#chips').innerHTML=tagsOf(val('e_tags')).map(x=>`<span class="tg">#${esc(x)}</span>`).join('');
$('#bul').innerHTML=val('e_hl').split('\n').filter(x=>x.trim()).map(x=>`<div class="row" style="gap:10px;margin:6px 0">${ic('check',18)}<span>${esc(x)}</span></div>`).join('')}
function dots(i=0){const e=$('#dots');if(e)e.innerHTML=shots.length>1?shots.map((_,k)=>`<button data-shot="${k}" aria-label="Photo ${k+1}" style="padding:8px 4px;background:none"><span style="display:block;width:8px;height:8px;border-radius:8px;background:${k===i?'#000':'#bbb'}"></span></button>`).join(''):''}
const baseRange=showRange;showRange=()=>{baseRange();live();dots()};
document.addEventListener('input',ev=>{if(/^e_/.test(ev.target.id))live()});
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-shot]');if(!t)return;const i=+t.dataset.shot;$('#phimg').style.background=`url(${shots[i]}) center/cover`;dots(i)});
/* Location picker with a radius, for shoppers and stores */
let lpm=null,sel=null;
const isBiz=()=>S.tab==='biz';
const zoomFor=()=>{const b=$('#pmap');return Math.log2(78271.5*Math.cos(sel.ll[0]*Math.PI/180)*(Math.min(b.clientWidth,b.clientHeight)*.4)/(sel.r*1000))};
function closePicker(){if(lpm){lpm.remove();lpm=null}const e=$('#picker');if(e)e.remove()}
function moveTo(ll){sel.ll=ll;if(lpm)lpm.jumpTo({center:ll2(ll),zoom:zoomFor()})}
function openPicker(){closePicker();const b=B();sel=isBiz()?{ll:st(b.sid).ll.slice(),r:prof(b.sid).radius||40}:{ll:S.me.slice(),r:S.radius||40};
document.body.insertAdjacentHTML('beforeend',`<div id="picker" role="dialog" aria-modal="true" aria-label="Choose location" style="position:fixed;inset:0;z-index:3000;background:#fff;color:#000;display:flex;flex-direction:column;gap:10px;padding:max(14px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom));box-sizing:border-box">
<div class="row sp shh"><span class="logo" role="img" aria-label="Mukoto"></span><div class="row"><b>${isBiz()?'Service area':'Location'}</b><button class="circ" data-loc="close" aria-label="Close">${ic('x',20)}</button></div></div>
<input id="pq" class="f" type="search" placeholder="Search a suburb or town, then press enter" aria-label="Search location" style="margin:0">
<button class="btn g w" data-loc="me">${ic('nav',16)} Allow access to my current location</button>
<div style="position:relative;flex:1;min-height:200px;margin:0 -16px;overflow:hidden;background:#e8e8e8"><div id="pmap" style="position:absolute;inset:0"></div><div id="pring" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;border:2px solid #000;background:#0001;pointer-events:none;display:grid;place-items:center">${ic('pin',30)}</div></div>
<div class="row sp"><label for="pr">Radius</label><b id="pkm">${sel.r} km</b></div><input id="pr" type="range" min="1" max="60" value="${sel.r}" style="accent-color:#000">
<button class="btn w" data-loc="apply">Apply</button></div>`);
const box=$('#pmap'),d=Math.min(box.clientWidth,box.clientHeight)*.8;$('#pring').style.width=$('#pring').style.height=d+'px';
if(window.maplibregl){lpm=new maplibregl.Map({container:box,style:STYLE,center:ll2(sel.ll),zoom:zoomFor(),scrollZoom:false,doubleClickZoom:false,touchZoomRotate:false});lpm.on('moveend',()=>{const c=lpm.getCenter();sel.ll=[c.lat,c.lng]})}else box.innerHTML=none('The map needs an internet connection.')}
document.addEventListener('input',ev=>{if(ev.target.id!=='pr')return;sel.r=+ev.target.value;$('#pkm').textContent=sel.r+' km';if(lpm)lpm.setZoom(zoomFor())});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closePicker();if(ev.target.id!=='pq'||ev.key!=='Enter')return;fetch(`https://photon.komoot.io/api/?limit=1&lat=${sel.ll[0]}&lon=${sel.ll[1]}&q=${encodeURIComponent(ev.target.value)}`).then(r=>r.json()).then(j=>{const f=j.features[0];if(!f){toast('No place found');return}sel.name=f.properties.name;moveTo([f.geometry.coordinates[1],f.geometry.coordinates[0]])}).catch(()=>toast('Search needs an internet connection'))});
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-loc]');if(!t)return;const a=t.dataset.loc;
if(a==='open')openPicker();else if(a==='close')closePicker();
else if(a==='me'){if(!navigator.geolocation){toast('Location is not available on this device');return}navigator.geolocation.getCurrentPosition(p=>{if($('#picker'))moveTo([p.coords.latitude,p.coords.longitude])},()=>toast('Allow location access in your browser, then try again'))}
else if(a==='apply'){if(isBiz()){const id=B().sid,f=X.profile[id]=X.profile[id]||{};f.ll=sel.ll;f.radius=sel.r;st(id).ll=sel.ll;if(sel.name){f.a=sel.name.replace(/[<>"]/g,'');st(id).a=f.a}if(!keep())return}
else{S.me=sel.ll;S.located=true;S.radius=sel.r;S.place={me:S.me,radius:S.radius};save()}
closePicker();success('Your location is updated.');render()}});
/* v4: success sheet, photo fade, hashtags, price wheel, product page, hub and orders */
function success(msg){$('#ok')?.remove();document.body.insertAdjacentHTML('beforeend',`<div id="ok" style="position:fixed;inset:0;z-index:3500;background:#0006;display:flex;align-items:flex-end;padding:12px"><div role="alertdialog" aria-label="Successful" style="background:#fff;color:#000;border-radius:32px;width:100%;max-width:440px;margin:auto auto 0;padding:32px 24px;text-align:center"><div style="width:88px;height:88px;border-radius:50%;background:#000;color:#fff;display:grid;place-items:center;margin:auto">${ic('check',44)}</div><h2>Successful</h2><p class="mute">${esc(msg)}</p><button class="btn w" data-ok>Done</button></div></div>`);$('[data-ok]').focus()}
document.addEventListener('click',ev=>{if(ev.target.closest('[data-ok]'))$('#ok').remove()});
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-b="offer"],[data-a="place"]');if(!t)return;const snap=()=>JSON.stringify(t.dataset.b?S.errands:S.orders.length),was=snap();setTimeout(()=>{if(snap()!==was&&S.mode!=='err')success(t.dataset.b?'Your quote was saved.':'Your order was placed.')},50)},true);
const tagsOf=v=>(v||'').split(/[\s,#]+/).filter(Boolean);
let shotsOf=p=>det(p.id).photos||(det(p.id).photo?[det(p.id).photo]:[]);
const fade=(el,u)=>{el.style.background=`url(${u}) center/cover`;el.animate?.([{opacity:.2},{opacity:1}],600)};
let at=0;setInterval(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const el=$('#phimg')||$('#pmain');if(!el||!el.offsetParent)return;const L=el.id==='phimg'?shots:shotsOf(pd(S.pid));if(L.length<2)return;at=(at+1)%L.length;fade(el,L[at]);if(el.id==='phimg')dots(at)},3500);
document.addEventListener('change',ev=>{if(ev.target.id==='e_tags'){ev.target.value=tagsOf(ev.target.value).map(x=>'#'+x).join(' ');live()}});
/* customer product page: large photo, thumbnails on the right */
const oldProduct=product;product=function(){const h=oldProduct(),p=pd(S.pid),s=st(p.sid),d=det(p.id),L=shotsOf(p),f=prof(s.id),price=pr(p),opts=(h.match(/<div class="row popts">[\s\S]*?<\/div>(?=\r?\n<h3>)/)||[''])[0];
const acc=(a,b)=>`<details style="border-top:1px solid #ddd;padding:12px 0"><summary><b>${a}</b></summary><p class="sm mute">${b}</p></details>`;
const perk=(i,l)=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px" class="sm">${ic(i,22)}<span>${l}</span></div>`;
return `<div class="row sp hrow"><span></span><div class="row" style="gap:8px"><button class="circ" data-a="fav" data-v="${p.id}" aria-label="Favourite" style="${S.favs.includes(p.id)?'background:#000;color:#fff':''}">${ic('heart')}</button><button class="circ" data-a="pback" aria-label="Back">${ic('back')}</button></div></div>
<div style="display:flex;gap:8px;margin-top:14px;height:320px"><div id="pmain" style="flex:1;border-radius:16px;${L[0]?`background:url(${L[0]}) center/cover`:img(p.kw,800,800,p.id,COL[s.c])}"></div>${L.length>1?`<div style="width:58px;overflow-y:auto;display:flex;flex-direction:column;gap:8px">${L.map((u,i)=>`<button data-th="${i}" aria-label="Photo ${i+1}" style="flex:0 0 58px;border-radius:10px;background:url(${u}) center/cover"></button>`).join('')}</div>`:''}</div>
<p class="sm mute">${stars(0)} No reviews yet</p><h2>${p.n}</h2><p class="mute">${INFO[p.base||p.id]||''}</p>
<div class="fulrow" style="flex-wrap:wrap">${tagsOf(d.tags).map(x=>`<span class="tg">#${esc(x)}</span>`).join('')}</div>
<div class="row" style="gap:4px">${perk('store',s.v?'Verified store':'Local store')}${perk('truck','Delivery or collection')}${perk('card','Pay the seller')}</div>
<div class="row" style="gap:10px;margin:14px 0"><b class="pprice">${M(price)}</b>${p.o?`<s class="old">${M(p.p)}</s><span class="tg d">${Math.round((1-p.o/p.p)*100)}% off</span>`:''}</div>${opts}
<h3>Choose quantity</h3>${[1,2,3].map(n=>`<label class="box row sp"><span><input type="radio" name="pack" value="${n}" ${n===1?'checked':''}> ${n} × ${p.n}</span><b>${M(price*n)}</b></label>`).join('')}
<button class="btn w" data-pack="${p.id}">Add to cart${S.cart[p.id]?' ('+S.cart[p.id]+' in cart)':''}</button><button class="btn g w" data-a="buynow" data-v="${p.id}">Buy now</button>
${acc('Product details',esc(hl(d)).replace(/\n/g,'<br>')||`Sold by ${s.n} in ${s.a}.`)}${acc('Delivery and collection',f.del||f.col?[f.del&&'Delivery available',f.col&&'Collection available'].filter(Boolean).join('. '):'Choose delivery or collection at checkout.')}${acc('Common questions','Payment is arranged with the seller. Mukoto does not process it.')}`};
document.addEventListener('click',ev=>{const th=ev.target.closest('[data-th]');if(th){at=+th.dataset.th;fade($('#pmain'),shotsOf(pd(S.pid))[at]);return}const t=ev.target.closest('[data-pack]');if(!t)return;S.cart[t.dataset.pack]=(S.cart[t.dataset.pack]||0)+ +$('input[name=pack]:checked').value;save();render();success('Added to your cart.')});
/* hub: sales trend */
const oldHub=bizHub;bizHub=id=>{const done=myOrders().filter(o=>o.s>=SL(o).length-1),sum=i=>done.filter(o=>new Date((o.hist&&o.hist[0])||o.t).toDateString()===new Date(Date.now()-i*864e5).toDateString()).reduce((a,o)=>a+o.sub,0);
const w=[6,5,4,3,2,1,0].map(sum),now=w.reduce((a,b)=>a+b,0),was=[13,12,11,10,9,8,7].map(sum).reduce((a,b)=>a+b,0),max=Math.max(1,...w),pts=w.map((v,i)=>`${10+i*50},${100-v/max*85}`).join(' ');
const chart=`<div class="box"><span class="sm mute">Total sales, last 7 days</span><div class="row" style="gap:10px"><h1>${M(now)}</h1>${was?`<span class="tg d">${now>=was?'↑':'↓'} ${Math.round(Math.abs(now-was)/was*100)}%</span>`:''}</div><svg viewBox="0 0 320 110" width="100%" role="img" aria-label="Daily sales for the last 7 days"><polygon points="10,105 ${pts} 310,105" fill="#0001"/><polyline points="${pts}" fill="none" stroke="#000" stroke-width="2"/>${pts.split(' ').map(q=>`<circle cx="${q.split(',')[0]}" cy="${q.split(',')[1]}" r="3" fill="#fff" stroke="#000"/>`).join('')}</svg></div>`;
return oldHub(id).replace('<div class="grid">',()=>chart+'<div class="grid">')};
/* orders: tabs, search and progress */
let ot='Live';
function ordersPage(){const L=myOrders(),gone=o=>/cancel|declin|reject/i.test(SL(o)[o.s]||''),done=o=>o.s>=SL(o).length-1;
const sets={Live:L.filter(o=>!fin(o)),Completed:L.filter(o=>done(o)&&!gone(o)),Cancelled:L.filter(o=>gone(o)||(fin(o)&&!done(o)))};
const extra=o=>`${o.payref?`<p class="sm"><b>${esc(o.method)} reference ${esc(o.payref)}</b><br>Check it has arrived, then mark the order Paid.</p>`:''}${pick('method',o.id,'Paid with',['Not recorded','EcoCash','InnBucks','Bank transfer','Cash'])}<p class="sm mute">${esc(o.name||'Customer')}, ${new Date(o.t).toLocaleString('en',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</p><div style="height:4px;border-radius:4px;background:#ddd;margin:8px 0"><div style="height:4px;background:#000;width:${(o.s+1)/SL(o).length*100}%"></div></div>${pick('pay',o.id,'Payment status',['Not yet paid','Deposit paid','Partially paid','Paid','Refunded'])}`;
$('#app').innerHTML=`${ot==='Live'?storeJobs():head('ticket','Orders')+(sets[ot].map(o=>`<div class="box"><div class="row sp"><b>${esc(o.ref)}</b><b>${M(o.sub)}</b></div><p class="sm">${o.items.map(([n,q])=>q+' × '+esc(n)).join('<br>')}</p>${extra(o)}</div>`).join('')||none('Nothing here yet.'))}`;
if(ot==='Live')[...$('#app').querySelectorAll('.box')].filter(b=>sets.Live.some(o=>b.textContent.includes(o.ref))).forEach(b=>b.insertAdjacentHTML('beforeend',extra(sets.Live.find(o=>b.textContent.includes(o.ref)))));
$('#app').firstElementChild.insertAdjacentHTML('afterend',`<div class="fulrow">${Object.keys(sets).map(k=>`<button class="ftag" data-ot="${k}" style="${k===ot?'background:#000;color:#fff':''}">${k} ${sets[k].length}</button>`).join('')}</div><input id="oq" class="f" type="search" placeholder="Search order number or item" aria-label="Search orders">`)}
const v3=bizRender;bizRender=function(){v3();if(B().role==='store'&&B().tab==='jobs')ordersPage()};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-ot]');if(t){ot=t.dataset.ot;render()}});
document.addEventListener('input',ev=>{if(ev.target.id!=='oq')return;const q=ev.target.value.toLowerCase();$('#app').querySelectorAll('.box').forEach(b=>{if(myOrders().some(o=>b.textContent.includes(o.ref)))b.hidden=!b.textContent.toLowerCase().includes(q)})});
document.head.insertAdjacentHTML('beforeend','<style>.f,.f:focus,textarea.f{border:0!important;outline:0!important}.f:focus-visible{background:#ececec}textarea.f{resize:none}</style>');
/* v5: payment options, notifications, customers, reels, drafts and promotions */
X.accept=X.accept||{};X.crm=X.crm||{};X.drafts=X.drafts||{};X.ends=X.ends||{};
const today=()=>new Date().toLocaleDateString('en-CA');
for(const [i,d] of Object.entries(X.ends)){const p=P.find(x=>x.id===i);if(p&&d<today())p.o=null}
const PAY=[['eco','EcoCash','EcoCash merchant code'],['inn','InnBucks','InnBucks number'],['bank','Bank transfer','Bank name and account'],['cash','Cash','Where customers pay cash']];
function sheet(title,html){$('#sh')?.remove();document.body.insertAdjacentHTML('beforeend',`<div id="sh" role="dialog" aria-modal="true" aria-label="${title}" style="position:fixed;inset:0;z-index:2900;background:#f2f2f2;color:#000;overflow:auto;padding:max(12px,env(safe-area-inset-top)) 16px 32px"><div class="row sp shh"><span class="logo" role="img" aria-label="Mukoto"></span><div class="row"><b>${title}</b><button class="circ" data-s="close" aria-label="Close">${ic('x',20)}</button></div></div>${html}</div>`)}
const payments=()=>{const id=B().sid,f=prof(id),on=X.accept[id]||{};sheet('Payment options',`${PAY.map(([k,n,l])=>`<div class="box payc"><label class="row sp"><span class="row" style="gap:12px"><span class="ini">${ic({eco:'mob',inn:'wal',bank:'bnk',cash:'csh'}[k],22)}</span><span><b>${n}</b><br><span class="sm mute">${f[k]?esc(f[k]):k==='cash'?'Paid on delivery or collection':'Not added'}</span></span></span><input type="checkbox" role="switch" class="sw2" data-acc="${k}" aria-label="Accept ${n}" ${on[k]?'checked':''}></label>${on[k]&&!f[k]&&k!=='cash'?'<p class="sm mute" style="margin:10px 0 0">Add your details so customers can choose this at checkout.</p>':''}<details><summary>${ic('plus',15)}${f[k]?'Edit':'Add'} details</summary>${inp('m_'+k,l,f[k]||'')}<button class="btn w" data-s="paysave" data-v="${k}">Save</button></details></div>`).join('')}<p class="sm mute">Customers pay you directly. Mukoto does not process payments.</p>`)};
let notes=()=>{const L=[...myOrders().filter(o=>!fin(o)).map(o=>['ticket','Order '+o.ref,SL(o)[o.s],'jobs']),...openReqs().map(e=>['map','Customer request',e.d||'',"map"]),...ownList().filter(isLow).map(p=>['box','Low stock',p.n,'hub'])];sheet('Notifications',inboxHTML()+L.map(([i,a,b,t])=>`<button class="box row" style="width:100%;text-align:left;gap:12px" data-s="go" data-v="${t}">${ic(i,22)}<span><b>${esc(a)}</b><br><span class="sm mute">${esc(b)}</span></span></button>`).join('')||none('You’re all caught up.'))};
const customers=()=>{const id=B().sid,C={};myOrders().forEach(o=>{const k=(o.phone||o.name||'').replace(/\s/g,'');if(!k)return;const c=C[k]=C[k]||{name:o.name,phone:o.phone,n:0,total:0};c.n++;c.total+=o.sub});sheet('Customers',Object.entries(C).map(([k,c])=>{const key=id+':'+k,r=X.crm[key]||{};return `<div class="box"><div class="row sp"><b>${esc(c.name||'Customer')}</b><b>${M(c.total)}</b></div><p class="sm mute">${esc(c.phone||'')}, orders: ${c.n}</p><label>Stage<select class="f" data-crm="${esc(key)}" data-k="stage">${['New','Contacted','Qualified','Negotiating','Converted','Lost'].map(v=>`<option ${r.stage===v?'selected':''}>${v}</option>`).join('')}</select></label><label>Notes<textarea class="f" data-crm="${esc(key)}" data-k="note" rows="2" style="width:100%">${esc(r.note||'')}</textarea></label><label>Follow up on<input class="f" type="date" data-crm="${esc(key)}" data-k="due" value="${r.due||''}"></label></div>`}).join('')||none('Customers appear here after their first order.'))};
const promos=()=>{const D=Object.entries(X.drafts).filter(([,d])=>d.sid===B().sid);sheet('Drafts and promotions',`<h3>Drafts</h3>${D.map(([i,d])=>`<button class="box row sp" style="width:100%" data-s="draft" data-v="${i}"><b>${esc(d.n||'Untitled')}</b><span>Continue</span></button>`).join('')||none('No drafts.')}<h3>Special prices</h3>${ownList().filter(p=>p.o).map(p=>`<div class="box"><b>${esc(p.n)}</b> ${M(p.o)}<label>Ends on<input class="f" type="date" min="${today()}" data-end="${p.id}" value="${X.ends[p.id]||''}"></label></div>`).join('')||none('No special prices running.')}`)};
/* reel videos are kept in IndexedDB, which holds far more than localStorage */
const idb=(mode,fn)=>new Promise((ok,no)=>{const r=indexedDB.open('mukotoReels',1);r.onupgradeneeded=()=>r.result.createObjectStore('r',{autoIncrement:true});r.onerror=no;r.onsuccess=()=>{const t=r.result.transaction('r',mode),q=fn(t.objectStore('r'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=no}});
const clips=sid=>idb('readonly',s=>s.getAll()).then(a=>a.filter(c=>c.sid===sid));
const video=c=>`<div class="box"><video src="${URL.createObjectURL(c.file)}" controls playsinline style="width:100%;max-height:420px;border-radius:14px"></video><p>${esc(c.text)}</p></div>`;
let studio=()=>{sheet('Your reels',`<div class="box"><label for="rv">Video, up to 30 MB</label><input id="rv" type="file" accept="video/*">${inp('rt','Caption')}<button class="btn w" data-s="publish">Publish to your store page</button></div><div id="rl"></div>`);clips(B().sid).then(a=>{const e=$('#rl');if(e)e.innerHTML=a.map(video).join('')||none('No reels yet.')}).catch(()=>toast('Videos cannot be saved in this browser'))};
const sp=storePage;storePage=function(){const id=S.sid,on=X.accept[id]||{},acc=PAY.filter(([k])=>on[k]).map(x=>x[1]).join(', ');clips(id).then(a=>{const e=$('#sclips');if(e&&S.sid===id)e.innerHTML=a.map(video).join('')}).catch(()=>{});return sp()+(acc?`<p class="box sm">Accepts: ${acc}</p>`:'')+'<div id="sclips"></div>'};
const hub=bizHub;bizHub=id=>hub(id).replace('<div class="box">',()=>[['card','Payment options','pay'],['user','Customers','crm'],['play','Your reels','reels'],['grid','Drafts and promotions','promos']].map(([i,l,v])=>`<button class="box row sp" style="width:100%" data-s="${v}"><span class="row" style="gap:10px">${ic(i,22)}<b>${l}</b></span><span>›</span></button>`).join('')+'<div class="box">').replace(/(data-x="stock" data-id="([^"]+)"[^>]*>)/g,(m,a,i)=>a+`<div style="height:6px;background:#ddd;border-radius:6px;margin-top:8px"><div style="height:6px;background:#000;border-radius:6px;width:${Math.min(100,(X.stock[i]||0)*2)}%"></div></div>`);
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-s]');if(!t)return;const a=t.dataset.s,v=t.dataset.v,id=B().sid,close=()=>$('#sh')?.remove();
if(a==='close'){close();render()}else if(a==='pay')payments();else if(a==='notes')notes();else if(a==='crm')customers();else if(a==='promos')promos();else if(a==='reels')studio();
else if(a==='go'){close();B().tab=v;render()}else if(a==='draft'){close();pid=v;B().tab='edit';render()}
else if(a==='paysave'){(X.profile[id]=X.profile[id]||{})[v]=val('m_'+v).replace(/[<>"]/g,'');if(keep()){payments();success('Your payment details are saved.')}}
else if(a==='publish'){const file=$('#rv').files[0];if(!file||file.size>3e7){toast('Choose a video under 30 MB');return}idb('readwrite',s=>s.add({sid:id,file,text:val('rt')})).then(()=>{studio();success('Your reel is on your store page.')}).catch(()=>toast('Could not save that video'))}
else if(a==='savedraft'){const f=form();X.drafts[pid]={sid:id,n:f.name,p:+val('e_p')||'',o:+val('e_o')||''};X.det[pid]=Object.assign({},det(pid),f.d,{tags:val('e_tags'),hl:val('e_hl')},shots.length?{photos:shots,photo:shots[0]}:{});if(keep()){B().tab='home';render();success('Your draft is saved.')}}});
document.addEventListener('change',ev=>{const d=ev.target.dataset,v=ev.target.type==='checkbox'?ev.target.checked:ev.target.value;if(d.acc){const id=B().sid;(X.accept[id]=X.accept[id]||{})[d.acc]=v;keep();payments();return}else if(d.crm)(X.crm[d.crm]=X.crm[d.crm]||{})[d.k]=v;else if(d.end)X.ends[d.end]=v;else return;keep()});
/* Business Hub v6 */
let ht='Overview',per=7,pf='All',pq='';
const DAY=864e5,when=o=>(o.hist&&o.hist[0])||o.t;
const isDemo=()=>(ACC.get()||{}).email==='business@demo.mukoto';
/* The demo account shows labelled sample orders, never saved, so the charts can be judged. */
const sample=own=>own.length?[0,0,1,1,2,3,3,4,5,6,8,9,11,13,16,19,23].map((d,i)=>{const p=own[i%own.length],q=1+i%3;return {ref:'SAMPLE-'+(101+i),name:['Tariro M','Kuda N','Rudo C','Farai D'][i%4],t:Date.now()-d*DAY,ful:i%3===1?'collect':'delivery',sub:(p.o||p.p)*q,items:[[p.n,q]],paid:i%4?'Paid':'Not yet paid',method:['EcoCash','Cash','InnBucks','Bank transfer'][i%5%4],done:d>0}}):[];
const h=(t,extra='')=>`<div class="row sp"><b>${t}</b>${extra}</div>`;
const chip=(t,k)=>`<span class="chip ${k}">${t}</span>`;
let CH=[],live4=[],ALLTX='';
const line=(v,hgt,labels,sets)=>{const n=CH.push({labels:labels||v.map((_,i)=>i),sets:sets||[['Sales',v,'#000']],mini:!labels,legend:!!sets})-1;return `<div style="position:relative;height:${hgt}px"><canvas data-c="${n}" role="img" aria-label="${labels?'Chart over the selected days':'Trend'}"></canvas></div>`};
function drawCharts(){live4.forEach(c=>c.destroy());live4=[];$('#app').querySelectorAll('canvas[data-c]').forEach(el=>{const c=CH[el.dataset.c];if(!window.Chart){el.parentNode.innerHTML='<p class="sm mute">Charts need an internet connection.</p>';return}
live4.push(new Chart(el,{type:'line',data:{labels:c.labels,datasets:c.sets.map(([label,data],j)=>{const col=HUES[(+el.dataset.c+j)%HUES.length];return{label,data,borderColor:col,backgroundColor:c.legend?col:col+'1f',fill:!c.legend,cubicInterpolationMode:'monotone',borderWidth:2,pointRadius:c.mini?0:2}})},options:{responsive:true,maintainAspectRatio:false,layout:{padding:{top:8,right:8}},interaction:{mode:'index',intersect:false},plugins:{legend:{display:c.legend,position:'bottom',labels:{boxWidth:10}},tooltip:{enabled:!c.mini}},scales:{x:{display:!c.mini,grid:{display:false},ticks:{maxTicksLimit:6}},y:{display:!c.mini,beginAtZero:true}}}}))})}
const v7=bizRender;bizRender=function(){v7();if(B().role==='store'&&B().tab==='hub')drawCharts()};
bizHub=id=>{CH=[];const own=ownList(),real=myOrders(),demo=!real.length&&isDemo(),L=demo?sample(own):real;
const paid=o=>o.paid||X.pay[o.id]||'Not yet paid',isDone=o=>demo?o.done:o.s>=SL(o).length-1,sum=a=>a.reduce((s,o)=>s+o.sub,0);
const day=i=>L.filter(o=>new Date(when(o)).toDateString()===new Date(Date.now()-i*DAY).toDateString());
const range=(a,n)=>[...Array(n)].map((_,i)=>day(a+n-1-i));
const now=range(0,per),was=range(per,per),cur=now.flat(),old=was.flat();
const delta=(a,b)=>b?chip(`${a>=b?'↑':'↓'} ${Math.round(Math.abs(a-b)/b*100)}%`,a>=b?'ok':'bad'):'';
const units=a=>a.reduce((s,o)=>s+o.items.reduce((c,i)=>c+i[1],0),0),avg=a=>a.length?sum(a)/a.length:0;
const stock=p=>X.stock[p.id],state=p=>stock(p)===0?['Out of stock','bad']:isLow(p)?['Low stock','warn']:['Active','ok'];
const ini=n=>`<span class="ini">${esc((n||'C').split(' ').map(w=>w[0]).join('').slice(0,2))}</span>`;
const tx=o=>`<div class="li">${ini(o.name)}<div style="flex:1"><b>${esc(o.ref)}</b><div class="sm mute">${esc(o.name||'Customer')}, ${units([o])} items</div></div><div style="text-align:right"><b>${M(o.sub)}</b><div>${chip(paid(o),paid(o)==='Paid'?'ok':paid(o)==='Refunded'?'bad':'warn')}</div></div></div>`;
let body='';
if(ht==='Overview'){const labels=now.map((_,i)=>new Date(Date.now()-(per-1-i)*DAY).toLocaleDateString('en',{day:'numeric',month:'short'}));
const kpi=(t,v,a,b,series)=>`<div class="hc" role="button" tabindex="0" data-mkd="${t}"><span class="sm mute">${t}</span><div class="row sp"><h2>${v}</h2>${delta(a,b)}</div>${line(series,70)}</div>`;
const low=own.filter(isLow),todo=[[real.filter(o=>!fin(o)).length,'open orders','data-b="tab" data-v="jobs"','ticket'],[openReqs().length,'customer requests','data-b="tab" data-v="map"','map'],[low.length,'products low on stock','data-hp="Low"','box']].filter(x=>x[0]);
body=`<div class="hc dark" data-mkd="Sales"><span class="sm">Sales, last ${per} days</span><div class="row sp"><h1>${M(sum(cur))}</h1>${delta(sum(cur),sum(old))}</div><div class="two"><div><span class="sm">Paid</span><b>${M(sum(cur.filter(o=>paid(o)==='Paid')))}</b></div><div><span class="sm">Awaiting payment</span><b>${M(sum(cur.filter(o=>paid(o)!=='Paid'&&paid(o)!=='Refunded')))}</b></div></div><div class="two three"><button data-p="open" data-v="">+ Add product</button><button data-s="pay">Payments</button><button data-grow>Get packs</button></div></div>
${title('card','Day by day')}<div class="rail">${[...Array(7)].map((_,i)=>`<div class="hc" role="button" tabindex="0" data-mkd="day:${i}" style="flex:0 0 130px;margin:0"><span class="sm mute">${i?new Date(Date.now()-i*DAY).toLocaleDateString('en',{weekday:'short',day:'numeric'}):'Today'}</span><h2>${M(sum(day(i)))}</h2><span class="sm">${day(i).length} orders</span></div>`).join('')}</div>
${title('zap','Needs you today')}<div class="hc">${todo.map(([n,l,a,i])=>`<button class="li" ${a}><span class="ini">${ic(i,18)}</span><b style="flex:1">${n} ${l}</b>›</button>`).join('')||'<p class="mute">Nothing is waiting for you.</p>'}</div>
<div class="hc" role="button" tabindex="0" data-mkd="Sales">${h('Sales trend',`<span class="htags" style="margin:0">${[7,30].map(n=>`<button data-per="${n}" class="${per===n?'on':''}">${n}D</button>`).join('')}</span>`)}${line(now.map(sum),170,labels)}</div>
${title('ticket','Orders at a glance')}<div class="rail kgr">${kpi('Orders',cur.length,cur.length,old.length,now.map(d=>d.length))}${kpi('Average order',M(avg(cur)),avg(cur),avg(old),now.map(avg))}${kpi('Items sold',units(cur),units(cur),units(old),now.map(units))}${kpi('Completed',cur.filter(isDone).length,cur.filter(isDone).length,old.filter(isDone).length,now.map(d=>d.filter(isDone).length))}</div>
`}
else if(ht==='Products'){const sold={};L.forEach(o=>o.items.forEach(([n,q])=>sold[n]=(sold[n]||0)+q));
let list=own.filter(p=>p.n.toLowerCase().includes(pq));if(pf==='Low')list=list.filter(isLow);if(pf==='Top selling')list=list.filter(p=>sold[p.n]).sort((a,b)=>sold[b.n]-sold[a.n]);
body=`<div class="row" style="gap:8px"><input id="hq" class="f" type="search" placeholder="Search for a product" aria-label="Search products" value="${esc(pq)}" style="flex:1;margin:0"><button class="circ" data-p="open" data-v="" aria-label="Add product">${ic('plus')}</button></div><div class="tabs">${['All','Top selling','Low'].map(t=>`<button data-hp="${t}" class="${pf===t?'on':''}">${t==='Low'?'Low stock':t}</button>`).join('')}</div>
${title('grid','Other stores’ prices')}<div class="rail">${P.filter(p=>p.sid!==id).slice(0,12).map(p=>`<div class="hc" style="flex:0 0 150px;margin:0"><span class="sm mute">${st(p.sid).n}</span><h2>${M(p.o||p.p)}</h2><span class="sm">${esc(p.n)}</span></div>`).join('')}</div>
${title('box','Your products')}${list.map(p=>`<div class="hc hprod"><div class="li"><span class="ini" style="${pimg(p)}"></span><button data-p="open" data-v="${p.id}" style="flex:1;text-align:left;background:none"><b>${esc(p.n)}</b><div class="sm mute">${esc(st(id).c)}</div></button>${chip(...state(p))}</div><div class="row sp"><span><span class="mute">Price</span> <b>${M(p.o||p.p)}</b></span><span><span class="mute">Sold</span> <b>${sold[p.n]||0} units</b></span></div><div class="row sp sm"><span>Stock</span><span class="row" style="gap:10px"><button class="st" data-step="-1" data-v="${p.id}" aria-label="Less stock">−</button><b>${stock(p)??'–'}</b><button class="st" data-step="1" data-v="${p.id}" aria-label="More stock">+</button></span></div><div class="track"><i style="width:${Math.min(100,(stock(p)||0)*2)}%"></i></div></div>`).join('')||none('No products match.')}
`}
else if(ht==='Money'){const kinds=[['Paid','#16a34a'],['Deposit paid','#f59e0b'],['Partially paid','#eab308'],['Not yet paid','#111'],['Refunded','#dc2626']].map(([k,c])=>[k,c,sum(L.filter(o=>paid(o)===k))]),total=sum(L);let at=0;
const ring=kinds.map(([,c,v])=>{const a=at;at+=total?v/total*100:0;return `${c} ${a}% ${at}%`}).join(',');
const all=[...L].sort((a,b)=>when(b)-when(a)),dayName=o=>{const d=new Date(when(o)).toDateString();return d===new Date().toDateString()?'Today':d===new Date(Date.now()-DAY).toDateString()?'Yesterday':d.slice(0,10)};
const list=a=>a.map((o,i)=>(i&&dayName(a[i-1])===dayName(o)?'':`<div class="sm mute grp">${dayName(o)}</div>`)+tx(o)).join('')||'<p class="mute">No transactions yet.</p>';ALLTX=`<div class="hc">${list(all)}</div>`;
const method=o=>o.method||X.method[o.id]||'Not recorded',f0=prof(id);
let names=PAY.filter(([k])=>f0[k]||(X.accept[id]||{})[k]).map(x=>x[1]);if(!names.length)names=PAY.map(x=>x[1]);
const used=[...new Set([...names,...L.map(method)])],COLS={EcoCash:'#2563eb',InnBucks:'#f59e0b','Bank transfer':'#000',Cash:'#16a34a','Not recorded':'#999'};
const labs=[...Array(7)].map((_,i)=>new Date(Date.now()-(6-i)*DAY).toLocaleDateString('en',{weekday:'short'}));
body=`<div class="hc">${h('Money received, last 7 days')}${line(null,220,labs,used.map(n=>[n,labs.map((_,i)=>sum(day(6-i).filter(o=>method(o)===n&&!['Not yet paid','Refunded'].includes(paid(o))))),COLS[n]]))}</div>
${title('card','Payment methods')}<div class="rail">${PAY.map(([k,n])=>`<div class="hc" style="flex:0 0 150px;margin:0">${ic({eco:'mob',inn:'wal',bank:'bnk',cash:'csh'}[k],26)}<br><b>${n}</b><p class="sm mute">${prof(id)[k]||'Not added'}</p><label class="row" style="gap:8px"><input type="checkbox" role="switch" class="sw2" data-mka="${k}" aria-label="Accept ${n}" ${(X.accept[id]||{})[k]?'checked':''}><b class="sm">${(X.accept[id]||{})[k]?'On':'Off'}</b></label></div>`).join('')}</div>
${title('ticket','Transactions')}<div class="hc">${list(all.slice(0,10))}${all.length?`<button class="btn g w" data-s="alltx">View all ${all.length}</button>`:''}</div>`}
else{const row=([i,l,a])=>`<button class="li set" ${a}>${ic(i,22)}<span style="flex:1">${l}</span>›</button>`,grp=(t,r)=>`<div class="sm mute grp">${t}</div><div class="hc">${r.map(row).join('')}</div>`,pg=(i,l,k)=>[i,l,`data-info="${k}"`];
body=grp('Your account',[['store','Business profile','data-b="tab" data-v="prof"'],['card','Payment options','data-s="pay"'],['pin','Location and service area','data-loc="open"'],['truck','How you deliver','data-ship="open"'],['bell','Notifications','data-s="notes"']])+grp('Your business',[['user','Customers','data-s="crm"'],['play','Your reels','data-s="reels"'],['zap','Drafts and promotions','data-s="promos"']])+grp('Support',[pg('user','Help','help'),pg('card','How payments work','pay')])+grp('About and policies',[pg('store','About Mukoto','about'),pg('check','Privacy policy','privacy'),pg('ticket','Terms of use','terms'),pg('box','Seller rules','rules')])+'<button class="btn g w" data-p="logout">Log out</button>'}
return `${bizTop(id)}<h1>Business Hub</h1><div class="htags">${['Overview','Products','Money','More'].map(t=>`<button data-ht="${t}" class="${ht===t?'on':''}">${t==='Money'?'Payments':t}</button>`).join('')}</div>${demo?'<p class="sm mute">Sample figures for the demo account. Real stores see their own orders.</p>':''}${body}`};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-ht],[data-per],[data-hp],[data-step],[data-pt]');if(!t)return;const d=t.dataset;
if(d.pt){$('#tip').textContent=d.pt;return}
if(d.ht)ht=d.ht;else if(d.per)per=+d.per;else if(d.hp){pf=d.hp;ht='Products'}else{X.stock[d.v]=Math.max(0,(X.stock[d.v]||0)+ +d.step);keep()}render()});
document.addEventListener('input',ev=>{if(ev.target.id!=='hq')return;pq=ev.target.value.toLowerCase();$('#app').querySelectorAll('.hprod').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(pq))});
document.head.insertAdjacentHTML('beforeend',`<style>.hc{display:block;background:#fff;color:#000;border-radius:20px;padding:16px;margin:10px 0;box-shadow:0 1px 4px #0000000f;min-width:0}.hc[hidden]{display:none}.hc.dark{background:#000;color:#fff}.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.dark .two div{background:#1f1f1f;border-radius:14px;padding:10px;display:flex;flex-direction:column}.dark .two button{background:#fff;color:#000;border-radius:99px;padding:11px;font-weight:800}.kg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.kg .hc{margin:0}.seg{display:inline-flex;background:#e9e9e9;border-radius:12px;padding:3px}.seg.full{display:flex;margin:8px 0}.seg button{flex:1;padding:8px 12px;border-radius:10px;font-weight:700;background:none}.seg button.on{background:#fff;box-shadow:0 1px 4px #0002}.tabs{display:flex;gap:18px;border-bottom:1px solid #ddd;margin-top:10px}.tabs button{background:none;padding:10px 0;color:#777;font-weight:700}.tabs button.on{color:#000;border-bottom:2px solid #000}.chip{font-size:11px;font-weight:800;border-radius:8px;padding:3px 8px}.chip.ok{background:#dcfce7;color:#166534}.chip.warn{background:#fef3c7;color:#92400e}.chip.bad{background:#fee2e2;color:#991b1b}.li{display:flex;align-items:center;gap:12px;padding:9px 0;width:100%;background:none;text-align:left;color:inherit}.ini{width:40px;height:40px;flex:none;border-radius:12px;background:#f0f0f0;display:grid;place-items:center;font-weight:800;font-size:13px}.ini.inv{background:#000;color:#fff}.track{height:6px;border-radius:6px;background:#eee;margin-top:8px}.track i{display:block;height:6px;border-radius:6px;background:#000}.st{width:30px;height:30px;border-radius:50%;background:#f0f0f0;font-weight:800}.donut{width:120px;height:120px;flex:none;border-radius:50%;display:grid;place-items:center}.donut div{width:92px;height:92px;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center}.dot{display:inline-block;width:8px;height:8px;border-radius:8px;margin-right:6px}.grp{margin:12px 0 4px}</style>`);
document.head.insertAdjacentHTML('beforeend',`<style id="spacing">#app{padding-bottom:120px!important}#app *+h1{margin:14px 0 12px!important}#app h3{margin:20px 0 10px}#app .box+.box,#app .box+.btn,#app .btn+.btn,#app .grid+.box,#app .grid+.btn,#app .rail+.box,#app .rail+.btn,#app .fulrow+*,#app .box+.fulrow,#sh .box+.box{margin-top:12px}#app .grid{gap:12px}#app .fulrow,#sh .fulrow{gap:8px;flex-wrap:wrap}#app .box label,#sh label{display:block;margin:10px 0 6px}#sh label.row{display:flex}#app .box .f,#sh .f{width:100%;box-sizing:border-box}#sh h2{margin:20px 0 8px}#sh h3{margin:20px 0 8px}#oq{width:100%;box-sizing:border-box;margin:12px 0}#app>:first-child+.box{margin-top:14px}.box .f,.hc .f,#sh .f{background:#f1f1f1!important}.box .f:focus-visible,#sh .f:focus-visible{background:#e6e6e6!important}.ci{gap:12px}.ci .th{display:block;width:64px;height:64px;flex:none;border-radius:14px}.ci>div:nth-child(2){display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0}.ci .cr{display:flex;flex-direction:column;align-items:flex-end;gap:12px}</style>`);
X.method=X.method||{};
const INFO_PAGES={help:['Help','Add products from Home. Track orders under Orders. Change your location with the pin at the top.'],pay:['How payments work','Customers pay your business directly. Mukoto does not process or hold money. You record each payment on the order.'],about:['About Mukoto','Mukoto brings a town’s shops and runners together in one place.'],privacy:['Privacy policy','Draft, to be reviewed before launch. This version keeps your account, products and orders in this browser. The map and search use outside services that receive the location or text you look up.'],terms:['Terms of use','Draft, to be reviewed before launch. Sellers are responsible for their listings, prices, stock and fulfilment. Payment is agreed between buyer and seller.'],rules:['Seller rules','Draft, to be reviewed before launch. List only goods you can supply. Use your own photos. Price fairly and describe condition honestly.']};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-info],[data-s="alltx"]');if(!t)return;if(t.dataset.info){const [a,b]=INFO_PAGES[t.dataset.info];sheet(a,`<p style="margin-top:20px;line-height:1.6">${b}</p>`)}else sheet('All transactions',ALLTX)});
/* keep the page from zooming: pinch, double tap and focusing a field */
document.querySelector('meta[name=viewport]').content='width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover';
['gesturestart','gesturechange'].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
document.head.insertAdjacentHTML('beforeend','<style>html,body{touch-action:pan-x pan-y}input,select,textarea{font-size:16px!important}#e_n{font-size:28px!important}.htags{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.htags button{border:1px solid #ddd;background:#fff;border-radius:99px;padding:8px 12px;font-weight:800;font-size:13px}.htags button.on{background:#000;color:#fff;border-color:#000}.li.set{padding:13px 0}</style>');
/* v8: product page as the reference, analytics, audience map, import */
X.reviews=X.reviews||{};X.views=X.views||[];X.costs=X.costs||[];
const stars=r=>`<span class="str">${[1,2,3,4,5].map(i=>`<i class="${i<=Math.round(r)?'on':''}">${ic('star',15)}</i>`).join('')}</span>`;
let rate=5;
product=function(){const p=pd(S.pid),s=st(p.sid),d=det(p.id),L=shotsOf(p),price=pr(p),off=p.o?Math.round((1-p.o/p.p)*100):0,o=OPT[p.base||p.id]||{},R=X.reviews[p.id]||[],avg=R.length?R.reduce((a,r)=>a+r.r,0)/R.length:0;
const sold={};S.orders.filter(x=>x.sid===s.id).forEach(x=>x.items.forEach(([n,q])=>sold[n]=(sold[n]||0)+q));const best=sold[p.n]&&sold[p.n]===Math.max(...Object.values(sold));
const main=L[0]?`background:url(${L[0]}) center/cover`:img(p.kw,800,800,p.id,COL[s.c]),th=u=>`background:url(${u}) center/cover`,n=Object.values(S.cart).reduce((a,b)=>a+b,0),tags=tagsOf(d.tags),hi=hl(d).split('\n').filter(Boolean);
const perks=(hi.length?hi:['Sold by '+s.a,s.v?'Verified store':'Local store','Delivery or collect','Pay the seller']).slice(0,4);
const acc=(a,b)=>`<details class="acc"><summary>${a}<span>›</span></summary><p class="sm mute">${b}</p></details>`;
return `<div class="row sp hrow"><span></span><div class="row" style="gap:8px"><button class="circ" data-a="pback" aria-label="Back">${ic('back')}</button><button class="circ" data-zgo="home" data-zq aria-label="Search">${ic('search')}</button><button class="circ ${S.favs.includes(p.id)?'fv':''}" data-a="fav" data-v="${p.id}" aria-label="Favourite">${ic('heart')}</button><button class="circ" data-zcart aria-label="Cart">${ic('bag')}${n?`<i>${n}</i>`:''}</button></div></div>
<div class="zp"><div class="zbar">${ic('truck',16)}<span>Free delivery on orders over ${M(FREE_AT)}</span></div>
<div class="zgal"><div id="pmain" style="${main}">${tags.length?`<span class="zcap">${esc(tags.slice(0,3).join(' • '))}</span>`:''}</div>${L.length>1?`<div class="zth">${L.map((u,i)=>`<button data-th="${i}" aria-label="Photo ${i+1}" style="${th(u)}"></button>`).join('')}</div>`:''}</div>
<div class="row sm" style="gap:6px"><b class="zs">${stars(avg)}</b><span class="mute">(${R.length})</span>${R.length?`<b>${avg.toFixed(1)}/5</b>`:''}${best?'<span class="zpill">#1 Best Seller</span>':''}</div>
<h2>${p.n}</h2><p class="mute">${esc(d.desc||INFO[p.base||p.id]||'')}</p>
<div class="zperks">${perks.map((t,i)=>`<div>${ic(['check','heart','zap','store'][i],20)}<span>${esc(t)}</span></div>`).join('')}</div>
<div class="row" style="gap:12px"><b class="pprice">${M(price)}</b>${off?`<s class="old">${M(p.p)}</s><span class="tg d">${off}% OFF</span>`:''}</div>
${Object.keys(o).map(k=>`<p><b>${k}:</b> ${picked(p.id,k)?CN[picked(p.id,k)]||picked(p.id,k):''}</p><div class="row popts">${o[k].map(v=>`<button class="${k==='Color'?'sw':'szb'} ${picked(p.id,k)===v?'on':''}" data-a="opt" data-k="${k}" data-v="${v}" aria-label="${CN[v]||v}" ${k==='Color'?`style="background:${v}"`:''}>${k==='Color'?'':v}</button>`).join('')}</div>`).join('')}
<div style="margin-top:14px"><b>Choose your package</b></div><div class="zpk">${[1,2,3].map(q=>`<label><input type="radio" name="pack" value="${q}" ${q===1?'checked':''}><span class="zt" style="${main}"></span><span style="flex:1"><b class="sm">${q} × ${p.n}</b><br><b>${M(price*q)}</b> ${off?`<s class="old sm">${M(p.p*q)}</s>`:''}</span>${off?`<span class="zpill">Save ${off}%</span>`:''}</label>`).join('')}</div>
<div class="zbuy"><button class="btn w" data-pack="${p.id}">${ic('bag',18)} Add to cart</button>
<button class="btn g w" data-zbuy="${p.id}">Buy now</button></div>
<div class="ztrust">${[['truck','Free delivery','over '+M(FREE_AT)],['check',s.v?'Verified':'Direct',s.v?'store':'to seller'],['card','Pay the','seller']].map(([i,a,b])=>`<div>${ic(i,22)}<span><b>${a}</b><br>${b}</span></div>`).join('')}</div>
${acc('Product details',hi.map(esc).join('<br>')||'Sold by '+s.n+' in '+s.a+'.')}${acc('Delivery and returns','Delivery or collection is chosen at checkout. Ask the seller about returns before paying.')}${acc('Frequently asked questions','Payment is arranged directly with the seller.')}
<div class="zrev">${R.length?R.slice(-2).reverse().map(r=>`<div class="row" style="gap:12px;align-items:flex-start"><span class="ini">${esc(r.n[0])}</span><div><b class="zs">${stars(r.r)}</b><p>“${esc(r.t)}”</p><i class="sm">— ${esc(r.n)}</i></div></div>`).join(''):'<p class="mute">No reviews yet. Be the first.</p>'}<div class="row" style="gap:4px">${[1,2,3,4,5].map(i=>`<button data-rate="${i}" aria-label="${i} stars" style="background:none;" class="rsb ${i<=rate?'on':''}">${ic('star',26)}</button>`).join('')}</div><input id="rvt" class="f" placeholder="Write a review" aria-label="Your review"><button class="btn g w" data-review="${p.id}">Post review</button></div></div>`};
const me=()=>(ACC.get()||{}).name||'Shopper';
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-rate],[data-review],[data-zcart],[data-a="prod"],[data-a="store"]');if(!t)return;
if(t.dataset.rate){rate=+t.dataset.rate;t.parentNode.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i<rate))}
else if(t.dataset.review){const text=val('rvt').replace(/[<>]/g,'');if(!text){toast('Write a few words first');return}(X.reviews[t.dataset.review]=X.reviews[t.dataset.review]||[]).push({n:me().replace(/[<>]/g,''),r:rate,t:text});if(keep()){render();success('Your review is posted.')}}
else if('zcart' in t.dataset){S.tab='cart';render()}
},true);
document.addEventListener('click',ev=>{if(ev.target.closest('[data-a="place"]'))setTimeout(()=>{const o=S.orders[0];if(o&&!o.ll&&S.located){o.ll=S.me.map(n=>+n.toFixed(2));save()}},60)},true);
const rr=render;render=function(){rr();};
/* hub: analytics, audience and import */
const bar2=(l,v,max,t)=>`<div style="margin:10px 0"><div class="row sp sm"><span>${esc(l)}</span><b>${t??v}</b></div><div class="track"><i style="width:${max?v/max*100:0}%"></i></div></div>`;
const near2=ll=>ll?ST.reduce((b,s)=>hv(ll,s.ll)<hv(ll,b.ll)?s:b).a:'Area not shared';
let GEO=[];
const oh=bizHub;bizHub=id=>{const extra=['Analytics','Audience','Import'],cur=ht;if(extra.includes(cur))ht='More';let h=oh(id);ht=cur;
h=h.replace(/(<div class="htags">)([\s\S]*?)(<\/div>)/,(m,a,b,c)=>a+b.replace(/ class="on"/g,extra.includes(cur)?'':' class="on"')+extra.filter(t=>t!=='Audience').map(t=>`<button data-ht="${t}" class="${cur===t?'on':''}">${t}</button>`).join('')+c);
h=h.replace(/(<button data-ht="More"[^>]*>More<\/button>)((?:<button data-ht="[^"]*"[^>]*>[^<]*<\/button>)+)/,'$2$1');

if(!extra.includes(cur))return h;const head_=h.slice(0,h.indexOf('</div>',h.indexOf('class="htags"'))+6);
const demo=!myOrders().length&&isDemo(),L=demo?sample(ownList()):myOrders(),now=Date.now();
const tot=L.reduce((a,o)=>a+o.sub,0),group=f=>L.reduce((m,o)=>{const k=f(o);m[k]=(m[k]||0)+1;return m},{});
const views=visits(id);
if(cur==='Analytics'){const who=group(o=>o.phone||o.name),ret=Object.values(who).filter(n=>n>1).length,all=Object.keys(who).length,vals=L.map(o=>o.sub).sort((a,b)=>a-b),units={};L.forEach(o=>o.items.forEach(([n,q])=>units[n]=(units[n]||0)+q));
const hours=Array(8).fill(0);L.forEach(o=>hours[Math.floor(new Date(when(o)).getHours()/3)]++);const ways=group(o=>o.ful==='collect'?'Collection':'Delivery'),costs=X.costs.filter(c=>c.sid===id),spent=costs.reduce((a,c)=>a+c.v,0),pct=all?Math.round(ret/all*100):0,top=Object.entries(units).sort((a,b)=>b[1]-a[1]).slice(0,5);
const trio=a=>`<div class="row sp">${a.map(([v,l])=>`<div><h2>${v}</h2><span class="sm mute">${l}</span></div>`).join('')}</div>`;
return head_+`${h_('Top products')}<div class="rail">${top.map(([n,q])=>`<div class="hc mini"><b>${esc(n)}</b><h2>${q}</h2><span class="sm mute">sold</span></div>`).join('')||'<p class="mute">No sales yet.</p>'}</div>
${h_('Delivery and collection')}<div class="kg">${['Delivery','Collection'].map(k=>`<div class="hc"><span class="sm mute">${k}</span><h2>${ways[k]||0}</h2></div>`).join('')}</div>
<div class="hc">${h_('Average order value')}<h1>${M(L.length?tot/L.length:0)}</h1>${trio([[L.length?(Object.values(units).reduce((a,b)=>a+b,0)/L.length).toFixed(1):0,'Items per order'],[M(vals[vals.length>>1]||0),'Median'],[M(vals[vals.length-1]||0),'Largest']])}</div>
<div class="hc">${h_('Profit and expenses')}<div class="row sp">${[['Sales',tot],['Expenses',spent],['Profit',tot-spent]].map(([l,v])=>`<div><h2>${M(v)}</h2><span class="sm mute">${l}</span></div>`).join('')}</div>${(()=>{const d=[...Array(7)].map((_,i)=>new Date(now-(6-i)*DAY)),on=(a,f)=>d.map(x=>a.filter(o=>new Date(f(o)).toDateString()===x.toDateString()).reduce((t,o)=>t+(o.sub??o.v),0));return line(null,170,d.map(x=>x.toLocaleDateString('en',{weekday:'short'})),[['Sales',on(L,when),'#000'],['Expenses',on(costs,c=>c.t||now),'#999']])})()}<div class="kg">${inp('xk','Expense')}${inp('xv','Amount','','number')}</div><button class="btn w" data-cost>Add expense</button></div>
<div class="hc">${h_('Returning customers')}<div class="kg">${[['Returning',ret],['First time',all-ret]].map(([l,v])=>`<div><h2>${v}</h2><span class="sm mute">${l}</span></div>`).join('')}</div></div>
<div class="hc" role="button" tabindex="0" data-mkd="time">${h_('Orders by time of day')}${line(hours,150,['00','03','06','09','12','15','18','21'])}</div>
<div class="hc">${h_('Conversion')}${trio([[views.length,'Views'],[L.length,'Orders'],[views.length?(L.length/views.length*100).toFixed(1)+'%':'–','Rate']])}</div>
`}
if(cur==='Audience'){const A={};const add=(ll,k)=>{const n=near2(ll),a=A[n]=A[n]||{ll,orders:0,views:0};a[k]++};L.forEach((o,i)=>add(o.ll||(demo?ST[i%3].ll:null),'orders'));views.forEach(v=>add(v.ll,'views'));
GEO=Object.entries(A).filter(x=>x[1].ll);const rows=Object.entries(A).sort((a,b)=>b[1].orders-a[1].orders||b[1].views-a[1].views),max=Math.max(1,...rows.map(r=>r[1].orders));
return head_+`<div class="amw"><div id="amap"></div><div class="amtop"><span><i class="dot" style="background:#000"></i>${L.length} orders</span><span><i class="dot" style="background:#8a8a8a"></i>${views.length} visitors</span></div></div><div class="amsheet"><i class="grab"></i><b>Recent visitors</b><div class="rail">${views.slice().sort((a,b)=>b.t-a.t).slice(0,10).map(v=>`<div class="sty"><span><i>${ic('user',26)}</i></span><b>${esc(near2(v.ll))}</b><small>${new Date(v.t).toLocaleString('en',{hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')||'<p class="mute">No visitors yet.</p>'}</div><b>Where your orders come from</b><p class="sm mute">Orders placed, and store or product views, by nearest area.</p><div class="rail">${rows.map(([n,a],i)=>`<div class="hc mini"><span class="sm mute">${i+1}</span><br><b>${esc(n)}</b><h2>${a.orders}</h2><span class="sm mute">orders, ${a.views} views</span></div>`).join('')||'<p class="mute">No visits yet.</p>'}</div></div>
`}
return head_+importUI()};
const h_=t=>`<div class="row sp"><b>${t}</b></div>`;
document.addEventListener('click',ev=>{const c=ev.target.closest('[data-a=inc],[data-a=buy]');if(c&&!ACC.biz()){const id=c.dataset.v.split(':')[0];if(X.stock[id]===0&&!/:-/.test(c.dataset.v)){ev.stopPropagation();toast('Sold out for now')}}},true);
const strip=h=>{const d=new DOMParser().parseFromString(String(h||''),'text/html');return d.body.textContent.trim()};
const say=t=>{const e=$('#sh #imsg')||$('#imsg');if(e)e.textContent=t};
document.head.insertAdjacentHTML('beforeend',`<style>.dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px}
.zp{padding-bottom:30px!important;--pu:#000;--ink:#000;background:#fff;color:var(--ink);margin:-8px -16px 0;padding:0 16px 20px}
.zp .zbar{background:var(--pu);margin:0 -16px;border-radius:0}.zp .zhead{color:var(--pu)}.zp .zhead i{background:var(--pu)}
.zp .zgal{height:290px;gap:8px}.zp #pmain{border-radius:8px}.zp .zth{width:52px}.zp .zth button{flex:0 0 51px;border:1px solid #ddd}
.zp .zcap{background:#000b;text-align:center;font-weight:700}.zp .zs,.zp h2,.zp .pprice{color:var(--pu)}.zp h2{color:var(--ink);font-size:21px;margin:6px 0}
.zp .zpill,.zp .zmore{color:var(--pu)}.zp .zpill{background:#eee}.zp .tg.d{background:var(--pu);color:#fff;border-radius:8px}
.zp .zperks div{flex-direction:row;text-align:left;font-size:10px;color:var(--ink)}.zp .zperks svg{flex:none;color:var(--pu)}
.zp .sw.on{outline:2px solid var(--pu);outline-offset:2px}.zp .zpk{border-color:#ddd}.zp .zpk input{accent-color:var(--pu)}
.zp .zpk label:has(:checked){background:#f4f4f4}.zp .btn.g.w{background:#fff;color:#000;border:2px solid #000;margin-top:8px}.zp .btn.w:not(.g){background:var(--pu);color:#fff;border-radius:8px}
.zp .ztrust svg{color:var(--pu)}.zp .acc{border-top:1px solid #e5e5e5;padding:10px 0;font-weight:800}.zp .acc summary{display:flex;justify-content:space-between}
.zp .zrev{background:#eee}.zp .zrev .ini{background:var(--pu);color:#fff;border-radius:50%;width:56px;height:56px;flex:none}</style>`);
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-zbuy]');if(!t)return;S.cart[t.dataset.zbuy]=(S.cart[t.dataset.zbuy]||0)+ +$('input[name=pack]:checked').value;save();S.tab='cart';scrollTo(0,0);render()});
let meOn=false;
const meUser=()=>ACC.get()||{};
function mePage(){const u=meUser(),row=(l,v)=>`<div class="box row sp"><span class="mute">${l}</span><b>${esc(v||'Not added')}</b></div>`,n=(v,l)=>`<div style="text-align:center;flex:1"><h2>${v}</h2><span class="sm">${l}</span></div>`;
return `<h1 class="tr"><span class="ht">${ic('user',24)}Profile</span></h1>
<div class="row" style="margin-top:12px"><label class="circ" style="width:86px;height:86px;cursor:pointer;background-size:cover;background-position:center;${pic()?`background-image:url('${pic()}')`:''}" aria-label="Set profile photo">${pic()?'':ic('user',32)}<input id="av" type="file" accept="image/*" hidden></label>${n(myO().length,'Orders')}${n(S.favs.length,'Favourites')}${n(Object.values(S.cart).reduce((a,b)=>a+b,0),'In cart')}</div>
<h3>${esc(u.name||'Shopper')}</h3><p class="sm mute">${u.user?'@'+esc(u.user):''}</p><span class="tg d acct">${ic('user',14)}Personal account</span>
<div class="fulrow"><button class="ftag" data-meedit>Edit profile</button><button class="ftag" data-meshare>Share profile</button><button class="ftag" data-zout>Log out</button></div>
<h3>My details</h3>${row('Email',u.email)}${row('Phone',u.phone)}${row('Delivery address',u.addr)}
<h3>Favourites</h3>${S.favs.map(i=>pd(i)).filter(Boolean).map(x=>`<button class="box row sp" style="width:100%" data-a="prod" data-v="${x.id}"><span>${esc(x.n)}</span><b>${M(pr(x))}</b></button>`).join('')||'<p class="mute">No favourites yet.</p>'}
<h3>Shortcuts</h3><button class="box row sp" style="width:100%" data-a="tab" data-v="orders"><b>My orders</b><span>›</span></button><button class="box row sp" style="width:100%" data-a="tab" data-v="cart"><b>My cart</b><span>›</span></button>`}
const meR=render;render=function(){meR();if(S.tab!=='home')meOn=false;if(S.tab==='biz')return;const nav=$('#nav');
nav.insertAdjacentHTML('beforeend',`<button data-me aria-label="Profile">${ic('user',22)}</button>`);
if(meOn){$('#app').innerHTML=mePage();nav.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.hasAttribute('data-me')))}};
document.addEventListener('click',ev=>{if(ev.target.closest('[data-me]')){$('#sh')?.remove();meOn=true;S.tab='home';scrollTo(0,0);render()}else if(ev.target.closest('#nav button,[data-zgo],[data-a="tab"]'))meOn=false},true);
document.addEventListener('click',ev=>{const u=meUser();
if(ev.target.closest('[data-meedit]'))sheet('Edit profile',`${[['name','Name'],['bio','Bio'],['phone','Phone'],['addr','Delivery address']].map(([k,l])=>`<label>${l}<input class="f" id="me_${k}" value="${esc(u[k]||'').replace(/"/g,'&quot;')}"></label>`).join('')}<button class="btn w" data-mesave>Save changes</button>`);
else if(ev.target.closest('[data-mesave]')){['name','bio','phone','addr'].forEach(k=>u[k]=val('me_'+k).replace(/[<>"]/g,''));try{ACC.set(u);const L=JSON.parse(localStorage.getItem('mukotoAccounts')||'[]'),i=L.findIndex(a=>ACC.uid(a)===ACC.uid(u));if(i>=0){L[i]=u;localStorage.setItem('mukotoAccounts',JSON.stringify(L))}$('#sh').remove();render();toast('Changes saved')}catch(e){toast('Could not save on this device')}}
else if(ev.target.closest('[data-meshare]'))copyShare([u.name,u.user&&'@'+u.user].filter(Boolean).join(' ')+' on Mukoto',location.origin)});
document.addEventListener('click',ev=>{if(!ev.target.closest('[data-zout]'))return;save();ACC.clear();location.hash='';location.reload()});
const art='<svg viewBox="0 0 140 130" width="130" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M32 54h76l-8 66H40zM52 62V46c0-24 36-24 36 0v16M50 100l15-15 11 9 17-20M82 74h11v11M22 34l-10-7M28 18l-4-12M118 34l10-7M112 18l4-12"/></svg>';
I.t1='<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>';I.t2='<path d="M12 3l2.8 5.7 6.2.9-4.500 4.400 1.1 6.200L12 17.300 6.400 20.200 7.500 14 3 9.600l6.200-.9z"/>';I.t3='<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5z"/>';
function packs(title,sub,kind,list){sheet(title,`<div class="pkhead">${art}<h2>${title}</h2><p>${sub}</p></div><div class="pktog" role="group" aria-label="Pack type">${[['sales','Store'],['runner','Runner'],['joint','Joint']].map(([k,l])=>`<button data-pk="${k}" class="${k===kind?'on':''}" aria-pressed="${k===kind}">${l}</button>`).join('')}</div><div class="pkrail">${list.map(([n,c,f],i)=>`<div class="pkc"><h3>${ic('t'+(i+1),22)} ${n}</h3><p class="mute sm">One pack, no renewal</p><ul>${f.map(x=>`<li>${x}</li>`).join('')}</ul><hr><p><b class="pkp">${M(c)}</b> /pack</p><button class="${i?'dk':''}" data-buy="${n} ${kind} pack">Choose ${n}</button></div>`).join('')}</div><div class="pkfoot"><button data-info="terms">Terms</button><p>Example prices. Nothing is charged yet, and a pack does not guarantee sales.</p></div>`);$('#sh').classList.add('pk');}
const SALEPK=[['Standard',150,25,5,2],['Premium',400,60,12,5],['Platinum',1000,140,40,35]];
function grow(kind='sales'){const S1=kind!=='runner',R1=kind!=='sales';
packs(kind==='sales'?'Sell more.':kind==='runner'?'Run more.':'Sell and deliver.',kind==='joint'?'For stores that also run their own deliveries.':kind==='runner'?'Pick the pack that fits your week.':'Pick the pack that fits your store.',kind,SALEPK.map(([n,v,c,j,r])=>[n,(S1?c:0)+(R1?r:0),[...(S1?[`Covers ${M(v)} of sales`,`Sell about ${M(Math.ceil(c/.3))} to make back the ${M(c)} sales fee, if 30% of each sale is profit`]:[]),...(R1?[`${j} delivery jobs`]:[])]]))}
document.addEventListener('click',ev=>{const k=ev.target.closest('[data-pk]');if(k)grow(k.dataset.pk);else if(ev.target.closest('[data-grow]'))grow();else if(ev.target.closest('[data-runpk]'))grow('runner');
const b=ev.target.closest('[data-buy]');if(b){X.pack={id:B().sid,n:b.dataset.buy,t:Date.now()};keep();success('Your choice of '+b.dataset.buy+' is saved. Nothing has been charged.')}});
const gR=render;render=function(){gR();if(S.tab==='biz'&&S.biz.role==='runner')$('#app').insertAdjacentHTML('beforeend',API.on?'':'<button class="btn w" data-runpk>Runner packages</button>')};
function mpCard(p,id){const q=X.stock[p.id],n=S.orders.filter(o=>o.sid===id).reduce((a,o)=>a+o.items.reduce((c,[k,v])=>c+(k===p.n?v:0),0),0);
return `<div class="hc hprod"><div class="li"><span class="ini" style="${pimg(p)}"></span><button data-p="open" data-v="${p.id}" style="flex:1;text-align:left;background:none"><b>${esc(p.n)}</b><div class="sm mute">${esc(st(id).c)}</div></button>${q==null?chip('Not counted','warn'):q>0?chip('In stock','ok'):chip('Out','warn')}</div><div class="row sp"><span><span class="mute">Price</span> <b>${M(p.o||p.p)}</b></span><span><span class="mute">Sold</span> <b>${n} units</b></span></div><div class="row sp sm"><span>Stock</span><span class="row" style="gap:10px"><button class="st" data-step="-1" data-v="${p.id}" aria-label="Less stock">−</button><b>${q??'–'}</b><button class="st" data-step="1" data-v="${p.id}" aria-label="More stock">+</button></span></div><div class="track"><i style="width:${Math.min(100,(q||0)*2)}%"></i></div></div>`}
let bmt='aud';const ms0=mapSheet;mapSheet=function(){const y=$('#mapui .sh')?$('#mapui .sh').scrollTop:0;ms0();const id=B().sid,keep=ht;ht='Audience';const d=new DOMParser().parseFromString(bizHub(id),'text/html');ht=keep;
const tags=`<div class="htags">${[['aud','Audience'],['req','Requests'],['err','Errands']].map(([k,l])=>`<button data-bmt="${k}" class="${bmt===k?'on':''}">${l}${k==='req'&&rqOpen().length?` <u>${rqOpen().length}</u>`:k==='err'&&rqJobs().length?` <u>${rqJobs().length}</u>`:''}</button>`).join('')}</div>`,aud=d.querySelector('.amsheet');aud.querySelector('.grab')?.remove();
const sh=map&&$('#mapui .sh');if(!sh){$('#app').innerHTML=head('map',({aud:'Audience',req:'Requests',err:'Errands'})[bmt])+tags+(bmt==='aud'?audAll(id,aud):bmt==='err'?errUI():reqUI());return}
[...sh.children].forEach(c=>{if(!c.matches('.grab'))c.remove()});if(bmt==='aud'){sh.insertAdjacentHTML('beforeend',tags+audAll(id,aud));
GEO.forEach(([n,a])=>mark(a.ll,`<div class="amdot" title="${esc(n)}">${a.orders||a.views}</div>`))}else{bp=null;sh.insertAdjacentHTML('beforeend',tags+(bmt==='err'?errUI():reqUI()));rqPins()}sh.scrollTop=S.low?0:y;if(bp)bizPlace(sh);if(bizAt!==id){bizAt=id;padMap();map.jumpTo({center:ll2(st(id).ll),zoom:12});hubPhotos()}};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-bmt]');if(t){bmt=t.dataset.bmt;S.low=false;const h=$('#mapui .sh');if(h)h.scrollTop=0;render()}});
/* Audience: what shoppers actually did on this store's page. A visit is one shopper's activity with no gap over 30 minutes. */
const trk=()=>{try{return JSON.parse(localStorage.getItem('mukotoTrack'))||[]}catch(e){return[]}};
const putTrk=L=>{try{localStorage.setItem('mukotoTrack',JSON.stringify(L.slice(-2000)))}catch(e){}};
if(X.views&&X.views.length){putTrk(X.views.map(v=>({k:'store',sid:v.sid,t:v.t,ll:v.ll,u:''})).concat(trk()));X.views=[];keep()}
function track(k,sid){if(!ACC.get()||ACC.biz()||!ST.some(s=>s.id===sid))return;const L=trk();L.push({k,sid,t:Date.now(),u:ACC.uid(),ll:S.located?S.me.map(n=>+n.toFixed(2)):null});putTrk(L)}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-a],[data-pack],[data-zbuy]');if(!t||S.tab==='biz')return;const a=t.dataset.a,v=t.dataset.v,own=i=>{const p=pd(i);return p&&p.sid};
if(t.dataset.pack||t.dataset.zbuy)track('cart',own(t.dataset.pack||t.dataset.zbuy));
else if(a==='inc'||a==='buy'||a==='buynow')track('cart',own(v));
else if(a==='dir'&&(t.dataset.live||P.some(p=>p.sid===v)))track('dir',v);
else if(a==='store')setTimeout(()=>{if(S.tab==='store')track('store',S.sid)});
else if(a==='prod')setTimeout(()=>{if(S.tab==='product')track('prod',own(S.pid))})},true);
const STAGE={store:0,prod:1,dir:1,cart:2,order:3};
function visits(id){const L=trk().filter(e=>e.sid===id).sort((a,b)=>a.t-b.t),last={},out=[];
L.forEach(e=>{const k=e.u||'x',v=last[k];if(v&&e.t-v.end<18e5){v.end=e.t;v.s=Math.max(v.s,STAGE[e.k]||0);v.ll=v.ll||e.ll}else out.push(last[k]={t:e.t,end:e.t,ll:e.ll,s:STAGE[e.k]||0})});
/* Only the demo store, and only until it has real visits, shows labelled sample figures. */
if(!out.length&&isDemo()){[10,12,9,11,7,8,6,7,9,6,8,4,7,5].forEach((n,d)=>{for(let i=0;i<n;i++)out.push({t:Date.now()-d*DAY-i*36e5/2-6e4,ll:ST[i*i%4].ll,s:i%8===3?3:i%4===1?2:i%2?1:0})});out.sample=true}
return out}
let aday=null;
/* Recent visitors come first, then the page figures. */
function audAll(id,a){const h=[...a.children].find(e=>/^Recent visitors/.test(e.textContent)),r=h&&h.nextElementSibling;let top='';if(r){top=h.outerHTML+r.outerHTML;h.remove();r.remove()}return top+audStats(id)+a.innerHTML}
function audStats(id){const V=visits(id),now=new Date();now.setHours(0,0,0,0);const at=i=>{const d=new Date(now);d.setDate(d.getDate()-i);return d},on=i=>V.filter(v=>new Date(v.t).toDateString()===at(i).toDateString());
if(!V.length)return `<div class="aue"><span class="ini">${ic('user',20)}</span><div style="flex:1"><b>No visits yet</b><p class="sm mute">When shoppers open your page, visits and clicks show here.</p></div><button class="ftag" data-p="share">${ic('share',15)}Share</button></div>`;
const days=[6,5,4,3,2,1,0].map(i=>{const d=on(i);return{d:at(i),n:d.length,c:d.filter(v=>v.s>0).length}}),W=days.map((_,i)=>on(i)).flat(),B4=[7,8,9,10,11,12,13].flatMap(on),clk=a=>a.filter(v=>v.s>0).length,rate=a=>a.length?Math.round(clk(a)/a.length*100):0;
const dl=(a,b,u='%')=>{if(!b)return'';const x=u==='%'?Math.round((a-b)/b*100):a-b;return `<small>${x>0?'↑':x<0?'↓':''} ${Math.abs(x)}${u}</small>`},max=Math.max(1,...days.map(d=>d.n)),sel=aday==null?null:days[aday];
const fn=[['Visited',0],['Clicked through',1],['Added to cart',2],['Ordered',3]].map(([l,s])=>[l,W.filter(v=>v.s>=s).length]);
return `<div class="row sp auh"><b>Your page</b><span class="sm mute">${V.sample?'Sample figures · ':''}Last 7 days</span></div>
<div class="auk">${[['Visits',W.length,dl(W.length,B4.length)],['Clicked through',clk(W),dl(clk(W),clk(B4))],['Click rate',rate(W)+'%',B4.length?dl(rate(W),rate(B4),' pts'):'']].map(([l,v,d])=>`<div><span>${l}</span><b>${v}</b>${d}</div>`).join('')}</div>
<div class="rail aur"><div class="auc"><div class="row sp sm"><b>${sel?sel.d.toLocaleDateString('en',{weekday:'long',day:'numeric',month:'short'}):'Visits and clicks'}</b><span class="lg"><i></i>${sel?sel.n+' ':''}Visits <i class="k"></i>${sel?sel.c+' ':''}Clicks</span></div><div class="aub">${days.map((d,i)=>`<button data-aday="${i}" class="${aday===i?'on':''}" aria-label="${d.d.toLocaleDateString('en',{weekday:'long'})}: ${d.n} visits, ${d.c} clicked through"><span><i style="height:${d.n/max*100}%"></i><i class="k" style="height:${d.c/max*100}%"></i></span>${d.d.toLocaleDateString('en',{weekday:'short'}).slice(0,2)}</button>`).join('')}</div></div>
<div class="auc"><b class="sm">What visitors did</b>${fn.map(([l,n])=>`<div class="auf"><span>${l}</span><u><i style="width:${W.length?n/W.length*100:0}%"></i></u><b>${n}</b></div>`).join('')}</div></div>`}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-aday]');if(!t)return;const i=+t.dataset.aday,r=$('.aur'),x=r?r.scrollLeft:0;aday=aday===i?null:i;const o=document.createElement('div');o.innerHTML=audStats(B().sid);r.replaceWith(o.querySelector('.aur'));$('.aur').scrollLeft=x});

/* Requests: the other side of "Choose a runner". Customers' live requests come in, and the business takes the fare or names its own. */
let rawS='';function sync(){let r;try{r=localStorage.getItem('mukoto4')}catch(e){return}if(!r||r===rawS)return;rawS=r;try{const d=JSON.parse(r);for(const k of ['orders','errands','closed','edits','msgs','rcom','myreels','socs'])if(d[k])S[k]=d[k]}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;sync();if(S.tab==='biz'||S.tab==='map'||S.tab==='orders')render()});
const RQ={sel:null,own:null,amt:0,sent:{},no:{},at:null};
const isStore=()=>B().role==='store',rqAt=()=>isStore()?st(B().sid).ll:S.me,rqName=()=>(isStore()?st(B().sid).n:B().name||'Runner').replace(/[<>"&]/g,'');
const rqOpen=()=>(isStore()?openReqs():S.errands.filter(e=>!e.carrier&&e.until>Date.now()&&e.pickup)).filter(e=>!RQ.no[e.id]&&(e.ride==='hire'?hMine().includes((e.hire||{}).k):!e.ride||!isStore()&&canDrive())).sort((a,b)=>b.t-a.t);
const rqMine=e=>e.carrierBy?e.carrierBy===ACC.uid():!!e.carrier&&e.carrier===B().name,rqJobs=()=>S.errands.filter(e=>rqMine(e)&&e.s<4&&!old(e));
const myOff=e=>(e.offers||[]).find(o=>o.real&&o.by===ACC.uid());
const rqKm=e=>+(hv(rqAt(),e.pickup)*1.3).toFixed(1),rqEta=e=>Math.max(2,Math.round(rqKm(e)*(B().mode==='walk'&&!isStore()?12:3)));
const rqWho=e=>e.cust||'Customer';
const rqTrip=e=>isH(e)&&!hMove(e.hire.k)?`<div class="rqp2"><span><i class="k"></i><em>${esc(e.pickName==='My location'?'Customer’s location':e.pickName||'')}</em></span></div>${e.d?`<p class="rqd">“${esc(e.d)}”</p>`:''}`:`<div class="rqp2"><span><i></i><em>${esc(e.pickName||'Pickup')}</em></span><span><i class="k"></i><em>${esc(e.name==='My location'?'Customer’s location':e.name||'Drop-off')}</em></span></div>${e.d?`<p class="rqd">“${esc(e.d)}”</p>`:''}`;
const rqTop=(e,fare)=>`<div class="row" style="gap:12px;align-items:flex-start"><span class="rqa">${esc(rqWho(e)[0].toUpperCase())}</span><div style="flex:1;min-width:0"><b class="rqn">${esc(rqWho(e))}</b><div class="sm mute">${esc(e.c)}${e.paid==='goods'?' · already paid':''}</div>${repLine(ex(e))}</div><div style="text-align:right"><b class="rqf">${Mp(fare)}</b><div class="sm mute">cash</div></div></div>`;
function reqCard(e){const o=myOff(e),l=left(e),gone=!o&&RQ.sent[e.id],on=RQ.sel===e.id;
return `<div class="rqc ${on?'on':''}" data-rq="sel" data-v="${e.id}">${rqTop(e,e.offer)}<div class="rqm"><span>${ic('pin',14)}${kmF(rqKm(e))} away</span>${e.km?`<span>${ic('nav',14)}${kmF(e.km)} · ${dur(e.min||1)}</span>`:''}<span class="rqt" data-t="${e.id}">${ic('clock',14)}<b>${mmss(l)}</b></span></div>${rqTrip(e)}${isH(e)?`<p class="sm" style="margin:8px 0 0"><b>${hWhen(e.hire)}</b> · ${hLong(e.hire)}</p>`:''}<div class="rqb" ${isH(e)?'hidden':''}><i data-t="${e.id}" style="width:${l/.9}%"></i></div>
${o?`<div class="rqw"><span class="rqdots"><i></i><i></i><i></i></span><div style="flex:1"><b>Your offer of ${Mp(o.fare)} is with ${esc(rqWho(e))}</b><div class="sm mute">Waiting for them to choose</div></div><button class="ftag" data-rq="undo" data-v="${e.id}">Withdraw</button></div>`
:RQ.own===e.id?`<div class="offer"><button data-rq="amt" data-n="${isH(e)?-5:-.5}" data-v="${e.id}" aria-label="Lower fare">${ic('minus')}</button><div class="of-mid"><b>${Mp(RQ.amt)}</b></div><button data-rq="amt" data-n="${isH(e)?5:.5}" data-v="${e.id}" aria-label="Raise fare">${ic('plus')}</button></div><div class="row" style="gap:8px;margin-top:10px"><button class="btn g" style="flex:1" data-rq="own" data-v="">Back</button><button class="btn lime" style="flex:2" data-rq="bid" data-n="${RQ.amt}" data-v="${e.id}">Offer ${Mp(RQ.amt)}</button></div>`
:`${gone?`<p class="sm mute" style="margin:10px 0 0">Your ${Mp(gone)} offer is no longer active. You can send another.</p>`:''}<button class="btn lime rqy" data-rq="bid" data-n="${e.offer}" data-v="${e.id}">${ic('check',18)}Accept for ${Mp(e.offer)}</button><div class="sm mute" style="margin:12px 0 6px">Or offer your fare</div><div class="rqx">${(isH(e)?[5,10,20]:[.5,1,2]).map(n=>`<button data-rq="bid" data-n="${+(e.offer+n).toFixed(2)}" data-v="${e.id}">${Mp(e.offer+n)}</button>`).join('')}<button data-rq="own" data-v="${e.id}">Other</button></div><button class="rqs" data-rq="no" data-v="${e.id}">Skip this request</button>`}</div>`}
let jobCard=e=>`<div class="rqc job" data-rq="sel" data-v="${e.id}">${rqTop(e,e.offer)}<div class="steps">${ERRSTAT.slice(1).map((_,k)=>`<span class="${k+1<=e.s?'d':''}"></span>`).join('')}</div><b class="sm">${['','Go and collect the item','Item collected','On the way to the customer'][e.s]||ERRSTAT[e.s]}</b>${rqTrip(e)}<div class="row" style="gap:8px;margin-top:12px"><button class="btn g" style="flex:1" data-rq="go" data-v="${e.id}">${ic('nav',16)}Route</button>${e.phone?`<a class="btn g" style="flex:1;text-decoration:none" href="tel:${esc(e.phone.replace(/[^\d+]/g,''))}">${ic('mob',16)}Call</a>`:''}</div><button class="btn lime rqy" data-b="estep" data-v="${e.id}">${['','Item collected','On the way','Complete'][e.s]||'Update'}</button></div>`;
const rqEmpty=()=>`<div class="rqe"><div class="rqr"><i></i><i></i><span>${ic('user',24)}</span></div><b>Looking for customers nearby</b><p class="sm mute">New requests appear here the moment they are sent.</p></div>`;
function reqUI(){const J=rqJobs(),L=rqOpen();return `${J.length?`<div class="row sp auh"><b>Your job${J.length>1?'s':''}</b></div>${J.map(jobCard).join('')}`:''}${L.length?`<div class="row sp auh"><b>Customers near you</b><span class="sm mute">${L.length} waiting</span></div>${L.map(reqCard).join('')}`:J.length?'':rqEmpty()}`}
const rqSig=()=>rqOpen().map(e=>[e.id,e.offer,(myOff(e)||{}).fare].join()).join('|')+'#'+rqJobs().map(e=>e.id+e.s).join();
let rqLast='',rqN=-1;
/* Fare bubbles on the map; the chosen request shows its trip. */
function rqPins(){[...rqJobs(),...rqOpen()].filter(e=>!(RQ.leg&&RQ.leg.id===e.id)).forEach(e=>{const el=mark(e.pickup,`<button class="rqpin ${RQ.sel===e.id||rqMine(e)?'on':''}" data-rq="sel" data-v="${e.id}" aria-label="${esc(rqWho(e))}, ${Mp(e.offer)}">${Mp(e.offer)}</button>`).getElement();el.style.zIndex=7});
const e=S.errands.find(x=>x.id===RQ.sel);if(!e||!(rqMine(e)||rqOpen().includes(e))){RQ.sel=RQ.leg=null;return}
if(RQ.leg&&RQ.leg.id===e.id){spot(RQ.leg.to,null,e.s<2?'Pickup':'Customer');drawRoute(RQ.leg.c)}else{if(e.dest)spot(e.dest,null,'Drop-off');drawRoute(e.coords||[e.pickup,e.dest].filter(Boolean))}}
function rqFit(){const e=S.errands.find(x=>x.id===RQ.sel);if(!e||!map)return;fitCoords(RQ.leg&&RQ.leg.id===e.id?RQ.leg.c:[...(e.coords||[e.pickup,e.dest||e.pickup]),rqAt()])}
function rqGo(e){bizNav(e.s<2?e.pickup:e.dest||e.pickup,e.s<2?'Collect from '+(e.pickName||'pickup'):'Deliver to '+rqWho(e),e.d||e.c)}
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-bn]');if(t)bizNav(t.dataset.bn.split(',').map(Number),t.dataset.t||'Destination','')});
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-rq]');if(!t||ev.target.closest('a,[data-b]'))return;const a=t.dataset.rq,v=t.dataset.v;sync();const e=S.errands.find(x=>x.id===v),n=+t.dataset.n;
if(a==='own'){RQ.own=v||null;if(e)RQ.amt=e.offer+.5}
else if(!e)return;
else if(a==='amt'){RQ.amt=Math.max(1,+(RQ.amt+n).toFixed(2))}
else if(a==='bid'){if(e.carrier||e.until<Date.now()){toast('This request has closed');render();return}
e.offers=(e.offers||[]).filter(o=>!(o.real&&o.by===ACC.uid()));e.offers.push({id:'r'+Date.now(),real:1,by:ACC.uid(),name:rqName(),ph:pic(),tel:(ACC.get()||{}).phone||'',...(r=>({rating:r.avg||'New',rides:r.done?r.done+' done':''}))(repOf(ACC.uid())),car:isStore()?'Store · '+st(B().sid).a.replace(/[<>"&]/g,''):(B().car||'On foot').replace(/[<>"&]/g,''),mode:isStore()?'truck':B().mode,fare:n,eta:rqEta(e)});
RQ.sent[e.id]=n;RQ.own=null;save();toast(n===e.offer?'You accepted '+Mp(n)+'. Waiting for the customer.':'Offer of '+Mp(n)+' sent')}
else if(a==='undo'){e.offers=e.offers.filter(o=>!(o.real&&o.by===ACC.uid()));delete RQ.sent[e.id];save()}
else if(a==='no'){RQ.no[e.id]=1;if(RQ.sel===e.id)RQ.sel=null}
else if(a==='go'){rqGo(e);return}
else if(a==='sel'){if(!isStore())return;RQ.leg=null;RQ.sel=RQ.sel===v?null:v;mapSheet();rqFit();return}
rqLast=rqSig();if(isStore())mapSheet();else render()});
setInterval(()=>{if(S.tab==='map'&&S.mode==='err'){sync();return}if(S.tab!=='biz'||!B().role)return;sync();
for(const id in RQ.sent){const e=S.errands.find(x=>x.id===id);if(!e){note('Request cancelled','The customer cancelled their request',{icon:'x',go:()=>{}});delete RQ.sent[id]}else if(e.carrier){delete RQ.sent[id];if(rqMine(e)){RQ.sel=id;bmt='req';success(rqWho(e)+' chose you for '+Mp(e.offer)+(isH(e)?'. See the job for where and when.':'. Go and collect the item.'))}else toast(rqWho(e)+' chose another runner')}else if(e.until<Date.now()){toast('Time ran out on that request');delete RQ.sent[id]}}
const n=rqOpen().length;if(n!==rqN){if(rqN>=0&&n>rqN)note('New customer request','Tap to see what they need',{icon:'truck',go:()=>{}});rqN=n;const b=$('[data-bmt="req"]');if(b)b.innerHTML='Requests'+(n?` <u>${n}</u>`:'')}
const here=isStore()?B().tab==='map'&&bmt==='req':B().tab==='jobs';if(!here)return;const g=rqSig();if(g!==rqLast){rqLast=g;if(isStore())mapSheet();else if(!/INPUT|SELECT/.test(document.activeElement.tagName))render();return}
document.querySelectorAll('[data-t]').forEach(x=>{const e=S.errands.find(q=>q.id===x.dataset.t);if(!e)return;const l=left(e);if(x.tagName==='I')x.style.width=l/.9+'%';else x.querySelector('b').textContent=mmss(l)})},1000);
