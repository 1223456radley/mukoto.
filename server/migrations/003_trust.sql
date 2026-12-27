-- Errands are paid for by the customer before a runner is sent. Both sides rate each other, and either side can report a problem.
alter table errands drop constraint if exists errands_step_check; alter table errands add column secret jsonb not null default '{}';
create table errand_ratings(errand_id text not null references errands on delete cascade, side text not null check (side in ('customer','runner')), by_user uuid not null references users, about uuid not null references users,
  stars int not null check (stars between 1 and 5), tags text[] not null default '{}', note text, created_at timestamptz not null default now(), primary key(errand_id,side));
create index errand_ratings_about on errand_ratings(about);
create table errand_reports(id bigserial primary key, errand_id text not null references errands, by_user uuid not null references users, against uuid not null references users,
  kind text not null, note text not null, photos text[] not null default '{}', reply text, status text not null default 'open' check (status in ('open','settled','upheld','refused')), resolution text, by_staff uuid references users,
  created_at timestamptz not null default now(), closed_at timestamptz);
create unique index errand_report_once on errand_reports(errand_id,by_user) where status='open'; create index errand_reports_against on errand_reports(against,status);
-- What each side sees about the other before agreeing: ratings they received, finished errands and reports staff agreed with.
create function trust_of(who uuid) returns jsonb language sql stable as $$ select jsonb_build_object('avg',(select round(avg(stars),1) from errand_ratings where about=who),'n',(select count(*) from errand_ratings where about=who),
  'done',(select count(*) from errands where step=4 and who in (customer,carrier)),'bad',(select count(*) from errand_reports where against=who and status='upheld')) $$;
