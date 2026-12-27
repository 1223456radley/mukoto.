-- Mukoto database. Money is always whole US cents (bigint). Times are UTC.
create extension if not exists pgcrypto;

create table users(
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('client','business')),
  username text not null, email text not null, name text not null, phone text not null,
  pass text not null, role text not null default 'user' check (role in ('user','staff','admin')),
  status text not null default 'active' check (status in ('active','suspended')),
  biz jsonb, state jsonb not null default '{}', created_at timestamptz not null default now());
create unique index users_username on users(lower(username));
create unique index users_email on users(lower(email));

create table sessions(token bytea primary key, user_id uuid not null references users on delete cascade,
  created_at timestamptz not null default now(), expires_at timestamptz not null);
create index sessions_user on sessions(user_id);
create table rate(k text not null, w bigint not null, n int not null default 1, primary key(k,w));

create table stores(
  id text primary key check (id ~ '^u[0-9a-z]{6,30}$'), owner uuid not null unique references users,
  name text not null, category text not null default 'All', lat double precision, lng double precision,
  open boolean not null default true, data jsonb not null default '{}',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table store_staff(store_id text references stores on delete cascade, user_id uuid references users on delete cascade,
  perms text[] not null default '{orders}', created_at timestamptz not null default now(), primary key(store_id,user_id));

create table products(
  id text not null, store_id text not null references stores on delete cascade,
  name text not null, price bigint not null check (price>0), special bigint check (special>0 and special<price),
  stock int check (stock>=0), hold text, data jsonb not null default '{}',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), primary key(store_id,id));

-- Settings and plans, all editable from the CRM
create table settings(k text primary key, v jsonb not null, updated_at timestamptz not null default now());
insert into settings(k,v) values
 ('lead_fees','{"enquiry":25,"contact":25,"quote":50,"checkin":10}'),
 ('commission_bps','500'),('free_sale_max','10000'),('dedupe_hours','24'),('customer_leads_per_day','20'),
 ('grace_days','5'),('expired_listings','0'),('credit_limit','0'),('low_balance','200'),('min_topup','100'),
 ('checkin_metres','150'),('support_whatsapp','""'),('pay_to','""');
create table plans(code text primary key, name text not null, price bigint not null check (price>=0), leads int not null, free_sales int not null,
  listings int not null, staff int not null, branches int not null, features jsonb not null default '[]', custom boolean not null default false, active boolean not null default true, sort int not null);
insert into plans values
 ('starter','Starter',500,5,2,25,1,1,'["Business storefront","Product and order management","Performance reports","Customer enquiries","Cash and direct payments"]',false,true,1),
 ('small','Small',1500,20,10,150,2,1,'["Everything in Starter","Stock management","Customer management","Sales reports","Promotions"]',false,true,2),
 ('professional','Professional',3500,60,30,1000,5,1,'["Everything in Small","Advanced stock management","Advanced sales analytics","Marketing campaigns","Automated orders"]',false,true,3),
 ('enterprise','Enterprise',7500,150,75,10000,25,10,'["Everything in Professional","Multiple branches","Central stock","Staff permissions","Priority support"]',false,true,4),
 ('custom','Custom',0,0,0,0,0,0,'["Terms agreed with Mukoto"]',true,true,5);

create table subscriptions(
  store_id text primary key references stores, plan text not null references plans, next_plan text references plans,
  status text not null check (status in ('pending','active','grace','expired','suspended')),
  custom jsonb, anchor timestamptz, months int not null default 0, period_start timestamptz, period_end timestamptz, grace_until timestamptz,
  auto_renew boolean not null default true, spend_cap bigint check (spend_cap>=0), agreed_at timestamptz, created_at timestamptz not null default now());
create table cycles(id bigserial primary key, store_id text not null references stores, plan text not null references plans,
  starts_at timestamptz not null, ends_at timestamptz not null, terms jsonb not null,
  leads_used int not null default 0, sales_used int not null default 0, sales_done int not null default 0, unique(store_id,starts_at));

create table leads(id uuid primary key default gen_random_uuid(), event_key text not null unique, store_id text not null references stores,
  customer uuid not null references users, product_id text, kind text not null check (kind in ('enquiry','contact','quote','checkin')),
  fee bigint not null default 0, status text not null check (status in ('included','billable','duplicate','held','review','rejected','unbilled','reversed')),
  dedupe_ref uuid references leads, cycle_id bigint references cycles, dispute text check (dispute in ('open','approved','rejected')),
  note text, created_at timestamptz not null default now());
create index leads_dedupe on leads(store_id,customer,created_at desc);
create index leads_store on leads(store_id,created_at desc);
create index leads_customer on leads(customer,created_at desc);

create table orders(id text primary key, ref text not null, buyer uuid not null references users, store_id text not null references stores,
  items jsonb not null, subtotal bigint not null check (subtotal>=0), delivery bigint not null check (delivery>=0), service bigint not null check (service>=0),
  refunded bigint not null default 0 check (refunded>=0), ful text not null check (ful in ('delivery','collect')), method text, payref text,
  step int not null default 0, status text not null default 'open' check (status in ('open','completed','cancelled')),
  code text not null, hist jsonb not null, data jsonb not null default '{}', completed_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), check (refunded<=subtotal));
create index orders_buyer on orders(buyer,created_at desc);
create index orders_store on orders(store_id,created_at desc);

create table commissions(id bigserial primary key, order_id text not null unique references orders, store_id text not null references stores, cycle_id bigint references cycles,
  base bigint not null, bps int not null, amount bigint not null, free boolean not null, reason text not null, status text not null default 'charged' check (status in ('charged','free','refunded','reversed')),
  dispute text check (dispute in ('open','approved','rejected')), created_at timestamptz not null default now());
create index commissions_store on commissions(store_id,created_at desc);

-- The ledger: positive = the shop owes Mukoto, negative = credit to the shop. Rows are never changed or removed.
create table ledger(id bigserial primary key, store_id text not null references stores, cycle_id bigint references cycles,
  kind text not null check (kind in ('subscription','lead','commission','payment','credit','refund','reversal','adjustment')),
  amount bigint not null, ref text, idem text not null unique, note text not null default '', by_user uuid references users, created_at timestamptz not null default now());
create index ledger_store on ledger(store_id,id desc);

create table payments(id uuid primary key default gen_random_uuid(), store_id text not null references stores, amount bigint not null check (amount>0),
  method text not null, reference text, status text not null default 'pending' check (status in ('pending','confirmed','failed','rejected')),
  provider text not null default 'manual', provider_ref text unique, poll_url text, note text, by_user uuid references users,
  created_at timestamptz not null default now(), settled_at timestamptz);
create index payments_store on payments(store_id,created_at desc);
create unique index payments_manual_ref on payments(method,lower(reference)) where provider='manual' and reference is not null and status<>'rejected';

create table disputes(id bigserial primary key, store_id text not null references stores, target text not null check (target in ('lead','commission')), target_id text not null,
  reason text not null, status text not null default 'open' check (status in ('open','approved','rejected')), resolution text, by_user uuid references users,
  created_at timestamptz not null default now(), resolved_at timestamptz);
create unique index disputes_open on disputes(target,target_id) where status='open';

create table offline_sales(id text primary key, store_id text not null references stores, ref text not null, item text not null, amount bigint not null check (amount>0),
  method text not null, sold_at timestamptz not null, customer uuid references users, status text not null default 'reported' check (status in ('reported','confirmed','disputed')),
  created_at timestamptz not null default now(), unique(store_id,ref));
create table purchase_reports(id text primary key, customer uuid not null references users, store_id text not null references stores, product_id text, item text, amount bigint, pay text,
  bought boolean not null, week date not null, answer text check (answer in ('yes','no')), created_at timestamptz not null default now(), answered_at timestamptz);
create index reports_store on purchase_reports(store_id,created_at desc);

create table messages(id bigserial primary key, cid text not null unique, store_id text not null references stores, customer uuid not null references users,
  from_store boolean not null, body text not null, lead_id uuid references leads, seen boolean not null default false, created_at timestamptz not null default now());
create index messages_store on messages(store_id,id); create index messages_customer on messages(customer,id);

create table errands(id text primary key, customer uuid not null references users, carrier uuid references users, step int not null default 0,
  data jsonb not null, until timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index errands_open on errands(until) where carrier is null;

create table store_links(store_id text not null references stores on delete cascade, platform text not null, handle text not null,
  status text not null default 'claimed' check (status in ('claimed','asked','approved','rejected')), code text, note text, by_user uuid references users,
  created_at timestamptz not null default now(), decided_at timestamptz, primary key(store_id,platform));
create unique index store_links_owner on store_links(platform,handle) where status='approved';

create table notifications(id bigserial primary key, user_id uuid not null references users on delete cascade, kind text not null, title text not null, body text not null,
  dedupe text not null, seen boolean not null default false, created_at timestamptz not null default now(), unique(user_id,dedupe));
create table audit(id bigserial primary key, actor uuid references users, action text not null, target text not null, before jsonb, after jsonb, created_at timestamptz not null default now());
create index audit_target on audit(target,id desc);

create function no_change() returns trigger language plpgsql as $$ begin raise exception 'This record cannot be changed or removed'; end $$;
create trigger ledger_fixed before update or delete or truncate on ledger for each statement execute function no_change();
create trigger audit_fixed before update or delete or truncate on audit for each statement execute function no_change();

-- Helpers
create function cfg(key text) returns jsonb language sql stable as $$ select v from settings where k=key $$;
create function cfgn(key text) returns bigint language sql stable as $$ select (v#>>'{}')::bigint from settings where k=key $$;
create function balance(sid text) returns bigint language sql stable as $$ select -coalesce(sum(amount),0)::bigint from ledger where store_id=sid $$;
create function money(c bigint) returns text language sql immutable as $$ select '$'||to_char(c/100.0,'FM999999990.00') $$;
create function pct(base bigint,bps int) returns bigint language sql immutable as $$ select (greatest(base,0)*bps+5000)/10000 $$;
create function lock_store(sid text) returns void language sql as $$ select pg_advisory_xact_lock(hashtextextended(sid,7)) $$;
create function notify_store(sid text,kd text,t text,b text,dd text) returns void language sql as $$
  insert into notifications(user_id,kind,title,body,dedupe) select owner,kd,t,b,dd from stores where id=sid on conflict do nothing $$;
create function log_act(who uuid,act text,tgt text,b jsonb,a jsonb) returns void language sql as $$ insert into audit(actor,action,target,before,after) values(who,act,tgt,b,a) $$;
create function post(sid text,cyc bigint,kd text,amt bigint,rf text,idm text,nt text,who uuid) returns bigint language plpgsql as $$
declare i bigint; begin insert into ledger(store_id,cycle_id,kind,amount,ref,idem,note,by_user) values(sid,cyc,kd,amt,rf,idm,nt,who) on conflict(idem) do nothing returning id into i; return i; end $$;

-- The rules a shop is on for a billing month, copied so later price changes never touch it
create function terms_of(pl text,cu jsonb) returns jsonb language sql stable as $$
  select jsonb_build_object('plan',code,'name',name,'price',price,'leads',leads,'free_sales',free_sales,'listings',listings,'staff',staff,'branches',branches)
   || case when custom then coalesce(cu,'{}') else '{}'::jsonb end from plans where code=pl $$;
create function cycle_now(sid text) returns cycles language sql stable as $$ select * from cycles where store_id=sid order by starts_at desc limit 1 $$;
create function rate_of(sid text,key text) returns jsonb language sql stable as $$
  select coalesce((select s.custom->key from subscriptions s join plans p on p.code=s.plan where store_id=sid and p.custom),cfg(key)) $$;

create function start_cycle(sid text,at timestamptz) returns boolean language plpgsql as $$
declare s subscriptions; t jsonb; pr bigint; e timestamptz; cid bigint; pl text; first boolean;
begin select * into s from subscriptions where store_id=sid for update; pl:=coalesce(s.next_plan,s.plan); t:=terms_of(pl,s.custom); pr:=(t->>'price')::bigint;
 if balance(sid)+cfgn('credit_limit')<pr then return false; end if;
 first:=s.anchor is null or at<>s.period_end; if first then s.anchor:=at; s.months:=0; end if;
 e:=s.anchor+make_interval(months=>s.months+1);
 insert into cycles(store_id,plan,starts_at,ends_at,terms) values(sid,pl,at,e,t) on conflict(store_id,starts_at) do nothing returning id into cid;
 if cid is null then return true; end if;
 if pr>0 then perform post(sid,cid,'subscription',pr,cid::text,'sub:'||cid,(t->>'name')||' plan, '||to_char(at,'DD Mon YYYY')||' to '||to_char(e,'DD Mon YYYY'),null); end if;
 update subscriptions set plan=pl,next_plan=null,status='active',anchor=s.anchor,months=s.months+1,period_start=at,period_end=e,grace_until=null where store_id=sid;
 perform notify_store(sid,'subscription',(t->>'name')||' plan is active','Your plan runs until '||to_char(e,'DD Mon YYYY')||'.','subon:'||cid);
 if s.next_plan is not null and s.next_plan<>s.plan then perform notify_store(sid,'subscription','Your plan changed','You are now on '||(t->>'name')||'.','subch:'||cid); end if;
 return true; end $$;

-- Renewals, grace and expiry. Safe to run as often as you like.
create function tick_store(sid text,at timestamptz) returns text language plpgsql as $$
declare s subscriptions; n int:=0; begin perform lock_store(sid);
 loop select * into s from subscriptions where store_id=sid; if not found or s.status in ('suspended','expired') then return coalesce(s.status,'none'); end if;
  if s.status='pending' then perform start_cycle(sid,at); select status into s.status from subscriptions where store_id=sid; return s.status; end if;
  if at<s.period_end then
   if s.period_end-at<interval '3 days' then perform notify_store(sid,'subscription',case when s.auto_renew then 'Your plan renews soon' else 'Your plan ends soon' end,
     to_char(s.period_end,'DD Mon YYYY')||'. Your balance is '||money(balance(sid))||'.','ren:'||s.period_end); end if;
   return s.status; end if;
  if not s.auto_renew then update subscriptions set status='expired' where store_id=sid; perform notify_store(sid,'subscription','Your plan has ended','Your products and records are kept. Choose a plan to show your shop again.','end:'||s.period_end); return 'expired'; end if;
  if start_cycle(sid,s.period_end) then n:=n+1; if n>24 then return 'active'; end if; continue; end if;
  if s.status<>'grace' then update subscriptions set status='grace',grace_until=s.period_end+make_interval(days=>cfgn('grace_days')::int) where store_id=sid returning * into s;
   perform notify_store(sid,'payment','Your plan could not renew','Add money by '||to_char(s.grace_until,'DD Mon YYYY')||' to keep your shop visible.','fail:'||s.period_end); end if;
  if at>=s.grace_until then update subscriptions set status='expired' where store_id=sid; perform notify_store(sid,'subscription','Your plan has ended','Your products and records are kept. Add money and choose a plan to show your shop again.','end:'||s.period_end); return 'expired'; end if;
  return 'grace'; end loop; end $$;
create function tick_all(at timestamptz) returns int language plpgsql as $$ declare r record; n int:=0; begin
 for r in select store_id from subscriptions where status in ('pending','active','grace') loop perform tick_store(r.store_id,at); n:=n+1; end loop;
 delete from sessions where expires_at<at; delete from rate where w<extract(epoch from at)/3600-48; return n; end $$;

create function subscribe(sid text,pl text,who uuid,at timestamptz) returns jsonb language plpgsql as $$
declare s subscriptions; p plans; o plans; diff bigint; c cycles; share numeric; st text; begin perform lock_store(sid);
 select * into p from plans where code=pl and active; if not found then raise exception 'That plan is not available'; end if;
 if p.custom and not exists(select 1 from subscriptions where store_id=sid and custom is not null) then raise exception 'Custom plans are set up by Mukoto'; end if;
 perform tick_store(sid,at); select * into s from subscriptions where store_id=sid;
 if s.status='suspended' then raise exception 'This shop is suspended'; end if;
 if s.status in ('active','grace') then
  if s.plan=pl then update subscriptions set next_plan=null,auto_renew=true where store_id=sid; return jsonb_build_object('status',s.status,'plan',pl); end if;
  select * into o from plans where code=s.plan; c:=cycle_now(sid);
  if s.status='active' and p.price>coalesce((c.terms->>'price')::bigint,o.price) then
   share:=greatest(0,extract(epoch from c.ends_at-at)/nullif(extract(epoch from c.ends_at-c.starts_at),0)); diff:=ceil((p.price-(c.terms->>'price')::bigint)*share);
   if balance(sid)+cfgn('credit_limit')<diff then return jsonb_build_object('status','need','need',diff-balance(sid)-cfgn('credit_limit'),'plan',pl); end if;
   perform post(sid,c.id,'subscription',diff,c.id::text,'up:'||c.id||':'||pl,'Upgrade to '||p.name||' for the rest of this month',who);
   update cycles set plan=pl,terms=terms_of(pl,s.custom) where id=c.id; update subscriptions set plan=pl,next_plan=null,auto_renew=true,agreed_at=at where store_id=sid;
   perform log_act(who,'plan upgraded',sid,jsonb_build_object('plan',s.plan),jsonb_build_object('plan',pl,'charged',diff));
   perform notify_store(sid,'subscription','You are on '||p.name,'Your new allowances apply now.','up:'||c.id||':'||pl); return jsonb_build_object('status','active','plan',pl,'charged',diff); end if;
  update subscriptions set next_plan=pl,auto_renew=true,agreed_at=at where store_id=sid; perform log_act(who,'plan change booked',sid,jsonb_build_object('plan',s.plan),jsonb_build_object('next',pl));
  perform notify_store(sid,'subscription','Plan change booked',p.name||' starts on '||to_char(s.period_end,'DD Mon YYYY')||'.','dn:'||c.id||':'||pl); return jsonb_build_object('status',s.status,'plan',s.plan,'next',pl,'from',s.period_end); end if;
 insert into subscriptions(store_id,plan,status,agreed_at) values(sid,pl,'pending',at) on conflict(store_id) do update set plan=pl,next_plan=null,status='pending',anchor=null,auto_renew=true,agreed_at=at;
 perform log_act(who,'plan chosen',sid,null,jsonb_build_object('plan',pl)); st:=tick_store(sid,at);
 return jsonb_build_object('status',case when st='active' then 'active' else 'need' end,'plan',pl,'need',greatest(0,p.price-balance(sid)-cfgn('credit_limit'))); end $$;

create function settle_payment(pid uuid,ok boolean,who uuid,nt text,at timestamptz) returns text language plpgsql as $$
declare p payments; begin select * into p from payments where id=pid for update; if not found then raise exception 'Payment not found'; end if; if p.status<>'pending' then return p.status; end if;
 perform lock_store(p.store_id);
 update payments set status=case when ok then 'confirmed' when who is null then 'failed' else 'rejected' end,by_user=who,note=coalesce(nt,note),settled_at=at where id=pid returning * into p;
 if ok then perform post(p.store_id,null,'payment',-p.amount,pid::text,'pay:'||pid,'Payment by '||p.method||coalesce(', '||p.reference,''),who);
  perform notify_store(p.store_id,'payment','Payment received',money(p.amount)||' was added to your balance.','pay:'||pid);
  update subscriptions set status='pending',anchor=null where store_id=p.store_id and status='expired' and auto_renew; perform tick_store(p.store_id,at);
 else perform notify_store(p.store_id,'payment','Payment not completed',money(p.amount)||' by '||p.method||' was not completed.','pay:'||pid); end if;
 if who is not null then perform log_act(who,case when ok then 'payment confirmed' else 'payment rejected' end,p.store_id,null,to_jsonb(p)); end if; return p.status; end $$;

create function low_check(sid text) returns void language plpgsql as $$ begin if balance(sid)<cfgn('low_balance') then
 perform notify_store(sid,'payment','Your balance is low','You have '||money(balance(sid))||' left.','low:'||sid||':'||to_char(now(),'IYYYIW')); end if; end $$;

-- One lead event. Decides on its own whether it is new, included, charged, held or refused.
create function add_lead(ek text,sid text,cust uuid,pid text,kd text,at timestamptz) returns jsonb language plpgsql as $$
declare l leads; d leads; c cycles; s subscriptions; f bigint; al int; u int; spent bigint; nt text; begin
 perform lock_store(sid); select * into l from leads where event_key=ek; if found then return to_jsonb(l); end if;
 l.id:=gen_random_uuid(); l.event_key:=ek; l.store_id:=sid; l.customer:=cust; l.product_id:=pid; l.kind:=kd; l.fee:=0; l.created_at:=at;
 perform tick_store(sid,at); select * into s from subscriptions where store_id=sid; c:=cycle_now(sid); l.cycle_id:=c.id; f:=coalesce((rate_of(sid,'lead_fees')->>kd)::bigint,(cfg('lead_fees')->>kd)::bigint);
 if exists(select 1 from stores where id=sid and owner=cust) or exists(select 1 from store_staff where store_id=sid and user_id=cust) then l.status:='rejected'; l.note:='Own shop';
 else
  select * into d from leads x where x.store_id=sid and x.customer=cust and x.status in ('included','billable','held') and (x.kind='checkin')=(kd='checkin')
   and x.created_at>at-make_interval(hours=>cfgn('dedupe_hours')::int) and (x.product_id is not distinct from pid or x.product_id is null or pid is null) order by x.created_at desc limit 1;
  if found then l.status:='duplicate'; l.dedupe_ref:=d.id; l.note:='Same customer within '||cfgn('dedupe_hours')||' hours';
  elsif (select count(*) from leads where customer=cust and created_at>at-interval '1 day' and status<>'duplicate')>=cfgn('customer_leads_per_day') then l.status:='review'; l.note:='This customer contacted unusually many shops today';
  elsif s.status is null or s.status not in ('active','grace') then l.status:='unbilled'; l.note:='No active plan';
  else al:=(c.terms->>'leads')::int;
   if c.leads_used<al then l.status:='included'; l.note:='Included in your plan';
   else l.fee:=f; select coalesce(sum(amount),0) into spent from ledger where cycle_id=c.id and kind='lead';
    if s.spend_cap is not null and spent+f>s.spend_cap then l.status:='held'; l.note:='Over your monthly lead budget';
    elsif balance(sid)+cfgn('credit_limit')<f then l.status:='held'; l.note:='Not enough balance'; else l.status:='billable'; l.note:='Beyond the '||al||' included'; end if; end if; end if; end if;
 insert into leads values(l.*);
 if l.status in ('included','billable') then update cycles set leads_used=leads_used+1 where id=c.id returning leads_used into u;
  if l.status='billable' and f>0 then perform post(sid,c.id,'lead',f,l.id::text,'lead:'||l.id,'Lead: '||kd,null); perform notify_store(sid,'lead','Lead charge '||money(f),'A customer '||case kd when 'quote' then 'asked for a quote' when 'checkin' then 'checked in at your shop' when 'contact' then 'contacted you' else 'sent an enquiry' end||'.','lead:'||l.id); perform low_check(sid); end if;
  if al>0 then if u=al then perform notify_store(sid,'lead','You have used all your included leads','More leads cost '||money((cfg('lead_fees')->>'enquiry')::bigint)||' to '||money((cfg('lead_fees')->>'quote')::bigint)||' each. You can set a budget in Plan and billing.','l100:'||c.id);
   elsif u>=ceil(al*.9) and u<al then perform notify_store(sid,'lead','90% of your leads are used',u||' of '||al||' included leads used.','l90:'||c.id);
   elsif u>=ceil(al*.75) and u<al then perform notify_store(sid,'lead','75% of your leads are used',u||' of '||al||' included leads used.','l75:'||c.id); end if; end if;
 elsif l.status='held' then perform notify_store(sid,'lead','A customer is waiting',l.note||'. Open Plan and billing to see their message.','held:'||l.id); end if;
 return to_jsonb(l); end $$;
create function release_lead(lid uuid,sid text,who uuid,at timestamptz) returns jsonb language plpgsql as $$ declare l leads; c cycles; begin perform lock_store(sid);
 select * into l from leads where id=lid and store_id=sid for update; if not found then raise exception 'Lead not found'; end if; if l.status<>'held' then return to_jsonb(l); end if;
 if balance(sid)+cfgn('credit_limit')<l.fee then raise exception 'Add at least % to your balance first',money(l.fee-balance(sid)-cfgn('credit_limit')); end if; c:=cycle_now(sid);
 perform post(sid,c.id,'lead',l.fee,l.id::text,'lead:'||l.id,'Lead: '||l.kind,who); update cycles set leads_used=leads_used+1 where id=c.id;
 update leads set status='billable',cycle_id=c.id,note='Opened by you' where id=lid returning * into l; return to_jsonb(l); end $$;

-- Commission on a completed in-app sale. An order can only ever be counted once.
create function complete_order(oid text,at timestamptz) returns jsonb language plpgsql as $$
declare o orders; c cycles; s subscriptions; m commissions; b int; mx bigint; fr int; u int; begin select * into o from orders where id=oid for update; if not found then raise exception 'Order not found'; end if;
 perform lock_store(o.store_id); select * into m from commissions where order_id=oid; if found then return to_jsonb(m); end if; if o.status='cancelled' then raise exception 'This order was cancelled'; end if;
 update orders set status='completed',completed_at=at,updated_at=at where id=oid; perform tick_store(o.store_id,at); select * into s from subscriptions where store_id=o.store_id; c:=cycle_now(o.store_id);
 b:=(rate_of(o.store_id,'commission_bps')#>>'{}')::int; mx:=(rate_of(o.store_id,'free_sale_max')#>>'{}')::bigint; fr:=case when s.status in ('active','grace') then coalesce((c.terms->>'free_sales')::int,0) else 0 end;
 m.base:=o.subtotal-o.refunded; m.bps:=b; if s.status is null or s.status not in ('active','grace') then c:=null; end if;
 if m.base<=0 then m.free:=true; m.amount:=0; m.reason:='Refunded';
 elsif c.id is not null and c.sales_used<fr and (mx=0 or o.subtotal<=mx) then m.free:=true; m.amount:=0; m.reason:='Commission-free sale '||(c.sales_used+1)||' of '||fr;
 else m.free:=false; m.amount:=pct(m.base,b); m.reason:=case when c.id is not null and c.sales_used<fr then 'Over the '||money(mx)||' limit for commission-free sales' else to_char(b/100.0,'FM990.##')||'% commission' end; end if;
 insert into commissions(order_id,store_id,cycle_id,base,bps,amount,free,reason,status,created_at) values(oid,o.store_id,c.id,m.base,m.bps,m.amount,m.free,m.reason,case when m.free then 'free' else 'charged' end,at) returning * into m;
 if c.id is not null then update cycles set sales_done=sales_done+1,sales_used=sales_used+(m.free and m.base>0)::int where id=c.id returning sales_used into u;
  if m.free and u=fr then perform notify_store(o.store_id,'commission','Commission-free sales used','Later sales this month carry '||to_char(b/100.0,'FM990.##')||'% commission.','s100:'||c.id); end if; end if;
 if m.amount>0 then perform post(o.store_id,c.id,'commission',m.amount,oid,'com:'||oid,o.ref||': '||m.reason,null); perform notify_store(o.store_id,'commission','Commission '||money(m.amount),o.ref||', '||money(m.base)||' sale.','com:'||oid); perform low_check(o.store_id); end if;
 return to_jsonb(m); end $$;
create function refund_order(oid text,amt bigint,idm text,who uuid,at timestamptz) returns jsonb language plpgsql as $$
declare o orders; m commissions; nw bigint; begin select * into o from orders where id=oid for update; if not found then raise exception 'Order not found'; end if; perform lock_store(o.store_id);
 if exists(select 1 from audit where action='refund' and target=oid and after->>'key'=idm) then return to_jsonb(o); end if;
 if amt<=0 or o.refunded+amt>o.subtotal then raise exception 'You can refund up to %',money(o.subtotal-o.refunded); end if;
 update orders set refunded=refunded+amt,updated_at=at where id=oid returning * into o; perform log_act(who,'refund',oid,null,jsonb_build_object('amount',amt,'total',o.refunded,'key',idm));
 select * into m from commissions where order_id=oid for update;
 if found and m.status<>'reversed' then nw:=case when m.free then 0 else pct(o.subtotal-o.refunded,m.bps) end;
  if m.amount-nw>0 then perform post(o.store_id,m.cycle_id,'refund',nw-m.amount,oid,'ref:'||oid||':'||o.refunded,o.ref||': commission after refund',who); end if;
  if o.refunded=o.subtotal and m.free and m.status='free' then update cycles set sales_used=greatest(0,sales_used-1) where id=m.cycle_id; end if;
  update commissions set amount=nw,base=o.subtotal-o.refunded,status=case when o.refunded=o.subtotal then 'refunded' else status end where id=m.id; end if;
 return to_jsonb(o); end $$;

create function reverse_charge(tg text,tid text,who uuid,nt text) returns bigint language plpgsql as $$ declare l leads; m commissions; r bigint:=0; begin
 if tg='lead' then select * into l from leads where id=tid::uuid for update; if not found then raise exception 'Lead not found'; end if; if l.status='reversed' then return 0; end if; perform lock_store(l.store_id);
  if l.status='billable' then r:=l.fee; perform post(l.store_id,l.cycle_id,'reversal',-l.fee,tid,'rev:lead:'||tid,'Lead charge reversed: '||nt,who); end if;
  if l.status in ('billable','included') then update cycles set leads_used=greatest(0,leads_used-1) where id=l.cycle_id; end if; update leads set status='reversed',note=nt where id=l.id; perform log_act(who,'lead reversed',tid,to_jsonb(l),jsonb_build_object('note',nt));
 else select * into m from commissions where id=tid::bigint for update; if not found then raise exception 'Commission not found'; end if; if m.status='reversed' then return 0; end if; perform lock_store(m.store_id); r:=m.amount;
  if r>0 then perform post(m.store_id,m.cycle_id,'reversal',-r,m.order_id,'rev:com:'||tid,'Commission reversed: '||nt,who); end if; update commissions set status='reversed',amount=0 where id=m.id; perform log_act(who,'commission reversed',tid,to_jsonb(m),jsonb_build_object('note',nt)); end if; return r; end $$;
create function open_dispute(sid text,tg text,tid text,rs text) returns bigint language plpgsql as $$ declare i bigint; begin
 if tg='lead' then update leads set dispute='open' where id=tid::uuid and store_id=sid and status in ('billable','included') and dispute is null; else update commissions set dispute='open' where id=tid::bigint and store_id=sid and status in ('charged','free') and dispute is null; end if;
 if not found then raise exception 'This charge cannot be disputed, or already has been'; end if; insert into disputes(store_id,target,target_id,reason) values(sid,tg,tid,rs) returning id into i; return i; end $$;
create function close_dispute(did bigint,ok boolean,nt text,who uuid) returns bigint language plpgsql as $$ declare d disputes; r bigint:=0; begin
 select * into d from disputes where id=did for update; if not found or d.status<>'open' then raise exception 'This dispute is already closed'; end if;
 update disputes set status=case when ok then 'approved' else 'rejected' end,resolution=nt,by_user=who,resolved_at=now() where id=did;
 if d.target='lead' then update leads set dispute=case when ok then 'approved' else 'rejected' end where id=d.target_id::uuid; else update commissions set dispute=case when ok then 'approved' else 'rejected' end where id=d.target_id::bigint; end if;
 if ok then r:=reverse_charge(d.target,d.target_id,who,'Dispute approved'); end if; perform log_act(who,'dispute '||case when ok then 'approved' else 'rejected' end,did::text,to_jsonb(d),jsonb_build_object('note',nt,'credit',r));
 perform notify_store(d.store_id,'dispute',case when ok then 'Your dispute was approved' else 'Your dispute was not approved' end,coalesce(nullif(nt,''),'')||case when r>0 then ' '||money(r)||' was returned to your balance.' else '' end,'dis:'||did); return r; end $$;

-- What shoppers may see: shops with a live plan, up to their listing limit, never items waiting for an ownership check
create view shop_limits as select s.id store_id,case when sub.status in ('active','grace') then coalesce((c.terms->>'listings')::int,0) when sub.status='suspended' then 0 else cfgn('expired_listings')::int end listings
 from stores s left join subscriptions sub on sub.store_id=s.id left join lateral (select terms from cycles where store_id=s.id order by starts_at desc limit 1) c on true;
create view live_products as select p.* from (select x.*,row_number() over(partition by x.store_id order by x.created_at,x.id) rn from products x where x.hold is null) p join shop_limits l on l.store_id=p.store_id and p.rn<=l.listings;
create table images(hash text primary key, mime text not null, body bytea not null, by_user uuid references users, created_at timestamptz not null default now());
