// Applies new files in server/migrations once each, in order. Usage: DATABASE_URL=... npm run migrate
import pg from 'pg'; import { readdirSync, readFileSync } from 'node:fs';
const dir = new URL('./migrations/', import.meta.url), db = new pg.Client({ connectionString: process.env.DATABASE_URL }); await db.connect();
await db.query('create table if not exists schema_migrations(name text primary key, at timestamptz not null default now())');
for (const f of readdirSync(dir).filter(f => f.endsWith('.sql')).sort()) {
  if ((await db.query('select 1 from schema_migrations where name=$1', [f])).rowCount) continue;
  await db.query('begin'); try { await db.query(readFileSync(new URL(f, dir), 'utf8')); await db.query('insert into schema_migrations(name) values($1)', [f]); await db.query('commit'); console.log('applied', f); } catch (e) { await db.query('rollback'); throw e; }
}
await db.end();
