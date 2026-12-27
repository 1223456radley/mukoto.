-- Instagram, Facebook and the WhatsApp catalogue, connected by the shop owner through Meta's own sign-in.
create table meta(store_id text primary key references stores on delete cascade, page text not null, ig text, sealed bytea not null, videos jsonb not null default '[]', updated_at timestamptz not null default now());
create index on meta(updated_at);

-- Places that people say have closed or moved. Three different people, or one member of staff, settle it.
create table place_reports(id bigserial primary key, place text not null, name text not null, lat float8 not null, lng float8 not null, kind text not null check (kind in ('gone','moved')), nlat float8, nlng float8, at text, note text, by_user uuid not null references users on delete cascade, status text not null default 'open' check (status in ('open','approved','refused')), created_at timestamptz not null default now(), unique(place,by_user));
create index on place_reports(status,place);
