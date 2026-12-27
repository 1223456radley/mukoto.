-- Runner identity checks. "sealed" is encrypted by the server before it is stored; "id_mark" is a keyed fingerprint used only to stop one ID opening two accounts.
create table runner_checks(user_id uuid primary key references users on delete cascade, status text not null default 'asked' check (status in ('asked','approved','rejected','left')),
  id_mark text not null, sealed bytea not null, city text not null, transport text not null, consent_version text not null, consent_at timestamptz not null default now(),
  note text, by_user uuid references users, created_at timestamptz not null default now(), decided_at timestamptz, delete_after timestamptz);
create unique index runner_one_id on runner_checks(id_mark) where status in ('asked','approved');
-- Every document is encrypted on its own. "mark" stops the same file being sent twice as two different proofs.
create table runner_docs(user_id uuid not null references users on delete cascade, side text not null check (side in ('front','back','face','res1','res2','res3','reg','lic','disc','veh')), mark text not null, sealed bytea not null, created_at timestamptz not null default now(), primary key(user_id,side));
create index runner_expiry on runner_checks(delete_after) where delete_after is not null;
create table tiktok(store_id text primary key references stores on delete cascade, username text not null, sealed bytea not null, videos jsonb not null default '[]', updated_at timestamptz not null default now());
