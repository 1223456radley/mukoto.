/* Start screen, onboarding and sign-in. This is a prototype sign-in: nothing is verified on a server. */
(()=>{const G=$('#gate');let U=null,seen=false,step='start',n=0,type='client',role='runner',D={};I.eye='<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" /> <circle cx="12" cy="12" r="3" />';I.eyeoff='<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" /> <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" /> <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" /> <path d="m2 2 20 20" />';
/* Brand marks: Simple Icons 13.0.0. */
const BR={"google": ["Google", "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"], "apple": ["Apple", "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"], "facebook": ["Facebook", "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"], "whatsapp": ["WhatsApp", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"]};
try{U=ACC.get();seen=!!localStorage.getItem('mukotoSeen')}catch(e){}
let A=[];try{A=JSON.parse(localStorage.getItem('mukotoAccounts'))||[]}catch(e){}
const key=v=>v.includes('@')?v.toLowerCase():v.replace(/\D/g,'').replace(/^263/,'0');if(U&&!A.some(a=>key(a.phone)===key(U.phone)))A.push(U);
const put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const SL=[['map','Shops near you','See stores around you and order for delivery or collection.'],['truck','Send a runner','Name your fare, then choose who carries your errand.'],['play','Shop from reels','Watch what local sellers have and add it to your cart.']];
const btn=(g,t,c='btn')=>`<button class="${c}" data-g="${g}">${t}</button>`;
function draw(){G.hidden=!step;if(!step)return;let x;
if(step==='start'){x=`<div class="gw dark"><div class="gmid"><span class="logo splash" role="img" aria-label="Mukoto"></span></div></div>`;setTimeout(()=>{if(step!=='start')return;step=U?null:seen?'login':'tour';n=0;draw()},2600)}
else if(step==='tour'){const [i,t,d]=SL[n];x=`<div class="gw"><span class="logo top" role="img" aria-label="Mukoto"></span><button class="va" data-g="skip" style="align-self:flex-end">Skip</button><div class="gmid"><span class="gic">${ic(i,64)}</span><h1>${t}</h1><p class="mute">${d}</p></div><div class="dots">${SL.map((_,k)=>`<i class="${k===n?'on':''}"></i>`).join('')}</div>${btn('next',n<2?'Next':'Continue','btn w')}</div>`}
else{const up=step==='signup',biz=type==='business';
const tags=(g,cur,list)=>`<div class="fulrow">${list.map(([k,i,l])=>`<button class="ftag ${cur===k?'on':''}" data-g="${g}" data-v="${k}" aria-pressed="${cur===k}">${ic(i,16)}${l}</button>`).join('')}</div>`;
const f=(id,label,ph,t='text',ac='off')=>`<label for="${id}">${label}</label><input id="${id}" class="f" type="${t}" placeholder="${ph}" autocomplete="${ac}">`;
const pw=(id,label,ac)=>`<label for="${id}">${label}</label><div class="pw"><input id="${id}" class="f" type="password" autocomplete="${ac}"><button data-g="eye" data-v="${id}" aria-label="Show password">${ic('eye',18)}</button></div>`;
const sel=(id,label,list)=>`<label for="${id}">${label}</label><select id="${id}" class="f">${list.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select>`;
const extra=!biz?'':tags('role',role,[['store','store','Store'],['runner','truck','Errand runner']])+(role==='runner'
?sel('gmode','Transport type',[['walk','On foot'],['bike','Bicycle'],['car','Car'],['truck','Van']])+f('gcar','Vehicle make and colour','Honda Fit, white')+f('gplate','Number plate, if you drive','ABC 1234')+f('garea','Area you work in','Avondale')
:f('gshop','Store name','Your shop’s name')+sel('gcat','Category',Object.keys(TPL).map(c=>[c,c==='All'?'All categories':c]))+f('gaddr','Street address','12 First Street')+f('gcity','City or town','Harare')+f('ghours','Opening hours','8am to 6pm')+f('greg','Business registration number (optional)',''));
x=`<div class="gw lg"><div class="gmid" style="align-items:stretch;text-align:left"><span class="logo" role="img" aria-label="Mukoto"></span>
${up?`<p class="mute" style="text-align:center">How will you use Mukoto?</p>${tags('type',type,[['client','user','Client'],['business','store','Business']])}${f('gn',biz?'Contact person':'Full name','Tariro Moyo','text','name')}${f('gu','Username','tariro','text','username')}${f('ge','Email address','you@example.com','email','email')}${f('gp','Phone number','0771 234 567','tel','tel')}${extra}${pw('gw','Password (8 characters or more)','new-password')}${pw('gw2','Confirm password','new-password')}`
:f('gid','Username or email','Username or email','text','username')+pw('gw','Password','current-password')}
${up||API.on?'':`<div class="gdemo" style="border:1px solid #ddd"><b>Demo accounts</b><p class="sm mute">Client: client@demo.mukoto / demo1234<br>Business: business@demo.mukoto / demo1234</p><div class="fulrow"><button class="ftag" data-g="demo" data-v="client">Use client demo</button><button class="ftag" data-g="demo" data-v="business">Use business demo</button></div></div>`}<p id="gerr" role="alert"></p>${btn(up?'signup':'login',up?'Create account':'Log in','btn w')}
<p style="text-align:center;margin-top:18px">${up?'Already have an account?':'New to Mukoto?'} <button class="va" data-g="swap">${up?'Log in':'Sign up'}</button></p></div></div>`}
G.innerHTML=x;for(const [id,v] of Object.entries(D)){const e=G.querySelector('#'+id);if(e)e.value=v}}
window.gateDraw=()=>{if(step&&step!=='start')draw()};G.addEventListener('input',ev=>{if(!/^gw/.test(ev.target.id))D[ev.target.id]=ev.target.value});
/* Passwords are stored only as a salted PBKDF2 hash. A real launch must check them on a server. */
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const hash=async(p,salt)=>{const c=window.crypto&&window.crypto.subtle;if(!c){let x=2166136261;const s=salt+p;for(let r=0;r<500;r++)for(let i=0;i<s.length;i++)x=Math.imul(x^s.charCodeAt(i),16777619)>>>0;return'f'+x.toString(16)}const k=await c.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return hex(await c.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:100000},k,256))};
const demo=k=>{const biz=k==='business';U={name:biz?'Demo Store Owner':'Demo Client',user:'demo-'+k,email:k+'@demo.mukoto',phone:'0770 000 000',type:k,biz:biz?{role:'store'}:undefined};enter()};
const enter=()=>{try{ACC.set(U)}catch(e){}loadMe();const b=U.biz;if(U.type==='business'&&b){S.biz.fresh=0;Object.assign(S.biz,{role:b.role,name:U.name,car:b.car||'On foot',mode:b.mode||'walk',tab:b.role==='store'?'home':'jobs'});if(b.store){if(!st(b.store.id)){ST.push(b.store);(S.xst=S.xst||[]).push(b.store)}S.biz.sid=b.store.id}}save();D={};open()};
async function submit(up){const toast=m=>{const e=G.querySelector('#gerr');if(e){e.textContent=m;e.scrollIntoView&&e.scrollIntoView({block:'center'})}};toast('');const v=id=>{const e=G.querySelector('#'+id);return e?e.value.trim():''},pass=G.querySelector('#gw').value,low=s=>(s||'').toLowerCase();
if(!up){const id=low(v('gid'));if(API.on){U=await srvLogin(id,pass);enter();window.srvGo&&srvGo();return}if(pass==='demo1234'&&(id==='client@demo.mukoto'||id==='business@demo.mukoto')){demo(id.split('@')[0]);return}const a=A.find(a=>a.hash&&(low(a.user)===id||low(a.email)===id));if(!a||await hash(pass,a.salt)!==a.hash){toast('Wrong username, email or password');return}U=a;enter();return}
const need=['gn','gu','ge','gp',...(type!=='business'?[]:role==='runner'?['garea']:['gshop','gaddr','gcity','ghours'])];
if(need.some(id=>!v(id))){toast('Fill in all the required fields');return}
if(!/^\S+@\S+\.\S+$/.test(v('ge'))){toast('Enter a valid email address');return}
if(v('gp').replace(/\D/g,'').length<9){toast('Enter a valid phone number');return}
if(pass.length<8){toast('Use at least 8 characters for your password');return}
if(pass!==G.querySelector('#gw2').value){toast('The passwords do not match');return}
if(/@/.test(v('gu'))){toast('A username cannot contain @');return}
if(API.on){U=await srvSignup({name:v('gn'),user:v('gu'),email:v('ge'),phone:v('gp'),pass,type,biz:type!=='business'?undefined:role==='runner'?{role,mode:v('gmode'),car:v('gcar'),plate:v('gplate'),area:v('garea')}:{role,reg:v('greg'),store:{n:v('gshop'),c:v('gcat'),a:v('gaddr')+', '+v('gcity'),h:v('ghours'),ll:S.me}}});enter();window.srvGo&&srvGo();return}
if(A.some(a=>a.hash&&(low(a.user)===low(v('gu'))||low(a.email)===low(v('ge'))))){toast('That username or email is taken');return}
const salt=window.crypto&&window.crypto.getRandomValues?hex(window.crypto.getRandomValues(new Uint8Array(16))):Date.now().toString(36)+Math.random().toString(36).slice(2);U={name:v('gn'),user:v('gu'),email:v('ge'),phone:v('gp'),type,salt,hash:await hash(pass,salt)};
if(type==='business')U.biz=role==='runner'?{role,mode:v('gmode'),car:v('gcar'),plate:v('gplate'),area:v('garea')}:{role,reg:v('greg'),store:{id:'u'+Date.now(),n:v('gshop'),c:v('gcat'),a:v('gaddr')+', '+v('gcity'),ll:[...S.me],h:v('ghours'),r:0,v:false}};
A.push(U);put('mukotoAccounts',JSON.stringify(A));enter()}
const open=()=>{S.tab=U.type==='business'?'biz':'home';render();step=null;draw()};
document.addEventListener('click',ev=>{const t=ev.target.closest('[data-g]');if(!t)return;const g=t.dataset.g;
if(g==='go'){step='tour';n=0}
else if(g==='next'&&n<2)n++;
else if(g==='next'||g==='skip'){step='login';seen=true;put('mukotoSeen','1')}
else if(g==='type')type=t.dataset.v;
else if(g==='demo'){demo(t.dataset.v);return}
else if(g==='eye'){const i=G.querySelector('#'+t.dataset.v),show=i.type==='password';i.type=show?'text':'password';t.innerHTML=ic(show?'eyeoff':'eye',18);t.setAttribute('aria-label',show?'Hide password':'Show password');return}
else if(g==='role'||g==='swap'){if(g==='role')role=t.dataset.v;else step=step==='signup'?'login':'signup'}
else if(g==='social'){toast(t.dataset.v+' sign-in is not connected yet. Use your username and password.');return}
else if(g==='login'||g==='signup'){submit(g==='signup').catch(e=>{const m=G.querySelector('#gerr');if(m)m.textContent=e.message});return}
else if(g==='logout'){U=null;ACC.clear();step='login'}
draw()});
const tone=()=>$('#brand').classList.toggle('dk',S.tab==='reels'||(S.tab==='map'&&!!document.querySelector('#mapui .choose, #mapui .dim')));
const prevMap=mapUI;mapUI=function(){prevMap();tone()};
const prev=render;render=function(){/* A business account only ever sees the business side, a shopper only the shopping side. */
if(NV.on&&!(S.mode==='nav'&&S.nav&&(S.tab==='map'||S.tab==='biz')))stopLive();if(ACC.get()){if(ACC.biz())S.tab='biz';else if(S.tab==='biz')S.tab='home'}prev();const br=$('#brand');br.style.position=S.tab==='map'||S.tab==='reels'?'fixed':'absolute';tone();};
if(location.hash==='#business')type='business';
if(U){type=U.type;if(U.user)D.gid=U.user}draw();render()})();
addEventListener('DOMContentLoaded',()=>window.mkMapOn&&mkMapOn());
