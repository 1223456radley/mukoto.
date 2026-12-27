-- Lets a phone ask "is there anything new for me?" with one small indexed read.
create table revs(k text primary key, v bigint not null default 1) with (fillfactor=70);
create sequence open_rev;
create function bump(variadic ks text[]) returns void language sql as $$
  insert into revs(k) select distinct k from unnest(ks) k where k is not null order by 1 on conflict(k) do update set v=revs.v+1 $$;
create function rev_trg() returns trigger language plpgsql as $$
declare n jsonb := case when tg_op='DELETE' then to_jsonb(old) else to_jsonb(new) end; a text[] := '{}'; c text;
begin
  foreach c in array tg_argv loop
    if c='open' then perform nextval('open_rev');
    elsif c='store' then a := a || ('s:'||coalesce(n->>'store_id',n->>'id'));
    elsif c='runner' then a := a || ('u:'||(n->'data'->>'runner')); if tg_op='UPDATE' then a := a || ('u:'||(old.data->>'runner')); end if;
    else a := a || ('u:'||(n->>c)); end if;
  end loop;
  perform bump(variadic array_remove(a,null)); return null;
end $$;
create trigger rev after insert or update or delete on orders for each row execute function rev_trg('buyer','store','runner','open');
create trigger rev after insert or update or delete on messages for each row execute function rev_trg('customer','store');
create trigger rev after insert or update or delete on errands for each row execute function rev_trg('customer','carrier','open');
create trigger rev after insert or update or delete on notifications for each row execute function rev_trg('user_id');
create trigger rev after insert or update or delete on products for each row execute function rev_trg('store');
create trigger rev after insert or update or delete on stores for each row execute function rev_trg('store','owner');
create trigger rev after insert or update or delete on store_links for each row execute function rev_trg('store');
create trigger rev after insert or update or delete on store_staff for each row execute function rev_trg('user_id','store');
create trigger rev after insert or update or delete on purchase_reports for each row execute function rev_trg('store','customer');
create trigger rev after insert or update or delete on errand_ratings for each row execute function rev_trg('by_user','about');
create trigger rev after insert or update or delete on errand_reports for each row execute function rev_trg('by_user','against');
create trigger rev after insert or update of status on runner_checks for each row execute function rev_trg('user_id');
-- Business accounts also watch open errands and deliveries. A sequence is used so busy moments never queue on one row.
create function rev_of(uid uuid) returns text language sql stable as $$
  select coalesce((select string_agg(k||v,',' order by k) from revs where k in ('u:'||uid, 's:'||(select id from stores where owner=uid), 's:'||(select store_id from store_staff where user_id=uid limit 1))),'')
    || case when (select kind from users where id=uid)='business' then '/'||(select last_value from open_rev) else '' end $$;
alter table runner_checks add column seen_at timestamptz;
create index if not exists errands_customer on errands(customer,created_at desc);
create index if not exists errands_carrier on errands(carrier,created_at desc) where carrier is not null;
create index if not exists orders_runner on orders((data->>'runner')) where data->>'runner' is not null;
create index if not exists orders_waiting on orders(created_at desc) where ful='delivery' and status='open' and step=3;
create index if not exists staff_user on store_staff(user_id);
