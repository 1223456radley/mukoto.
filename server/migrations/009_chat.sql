-- What a message can carry besides words: a picture, a recording, a file, a place, an answer to another message, reactions.
alter table dms add column extra jsonb not null default '{}', add column got boolean not null default false;
alter table messages add column extra jsonb not null default '{}', add column got boolean not null default false;
update dms set got=true where seen; update messages set got=true where seen;
create index dms_media on dms((extra->>'med')) where extra ? 'med'; create index messages_media on messages((extra->>'med')) where extra ? 'med';
-- Only the people in the chat that carries a file can open it. Files without a message are removed after a day.
create table chat_media(id text primary key, owner uuid not null references users on delete cascade, mime text not null, body bytea not null, created_at timestamptz not null default now());
create index chat_media_owner on chat_media(owner,created_at);
create table presence(user_id uuid primary key references users on delete cascade, at timestamptz not null default now(), typing_to uuid references users on delete cascade, typing_at timestamptz);
