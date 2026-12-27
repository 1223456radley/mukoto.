-- Social accounts a person adds to show their public videos in Reels.
alter table users add column if not exists social jsonb not null default '{}';
create index if not exists users_social on users(created_at) where social <> '{}';
-- One saved copy of the public map per area (a quarter-degree square).
create table if not exists map_areas(cell text primary key, places jsonb, fetched_at timestamptz, retry_at timestamptz not null default now());
