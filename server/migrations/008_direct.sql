-- Messages between any two people: shop to shop, shop to a contact, customer to runner. A shopper's message to a shop stays in "messages", because it can be a lead.
create table dms(id bigserial primary key, cid text not null unique, sender uuid not null references users on delete cascade, receiver uuid not null references users on delete cascade,
  body text not null, seen boolean not null default false, created_at timestamptz not null default now(), check (sender<>receiver));
create index dms_sender on dms(sender,id desc); create index dms_receiver on dms(receiver,id desc);
create table blocks(by_user uuid not null references users on delete cascade, who uuid not null references users on delete cascade, created_at timestamptz not null default now(), primary key(by_user,who));
create trigger rev after insert or update or delete on dms for each row execute function rev_trg('sender','receiver');
create trigger rev after insert or delete on blocks for each row execute function rev_trg('by_user');
-- The last nine digits are the same whether a number is written 077..., 263 77... or +263 77...
create function tel9(p text) returns text language sql immutable as $$ select right(regexp_replace(coalesce(p,''),'\D','','g'),9) $$;
create index users_tel on users(tel9(phone));
