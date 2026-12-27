-- Social accounts a person adds to show their public videos in Reels.
alter table users add column if not exists social jsonb not null default '{}';
create index if not exists users_social on users(created_at) where social <> '{}';
