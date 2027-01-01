// Publishes the app: shrinks the code from this branch ("source") and pushes it to "main", which the website serves.
// Each file is shrunk on its own, so the files still load in the same order and share the same names.
import { execFileSync as run } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { transformSync } from 'esbuild';
const git = (...a) => run('git', a, { encoding: 'utf8' }).trim(), say = process.argv[2], dry = process.argv[3] === '--dry'; if (!say) throw Error('Say what changed: node publish.mjs "New chat screen"');
if (!dry && git('status', '--porcelain')) throw Error('Commit your changes on the branch "source" first.');
const vs = [/name="version" content="(build \d+)"/.exec(readFileSync('index.html', 'utf8'))?.[1], /VER\s*=\s*'[^']*(build \d+)'/.exec(readFileSync('js/05-profiles.js', 'utf8'))?.[1]]; if (!vs[0] || vs[0] !== vs[1]) throw Error(`The version is not the same everywhere: ${vs.join(', ')}`);
git('fetch', '-q', 'origin', 'main'); const at = mkdtempSync(join(tmpdir(), 'mukoto-')); git('worktree', 'add', '-q', '--detach', at, 'origin/main');
try {
  for (const d of ['js', 'css', 'server']) rmSync(join(at, d), { recursive: true, force: true });
  for (const f of ['index.html', 'crm.html', 'privacy.html', 'terms.html', 'sw.js', 'manifest.webmanifest', 'vendor', 'jobs', '.github', ...readdirSync('.').filter(f => /^icon-\d+\.png$/.test(f))]) cpSync(f, join(at, f), { recursive: true });
  for (const d of ['js', 'css']) for (const f of readdirSync(d)) { cpSync(join(d, f), join(at, d, f)); writeFileSync(join(at, d, f), transformSync(readFileSync(join(d, f), 'utf8'), { loader: d, minify: true, charset: 'utf8', legalComments: 'none', target: ['safari15', 'chrome100'] }).code); }
  const note = 'This branch is made by `publish.mjs`. Do not edit `js/` or `css/` here. The readable code, its rules (AGENTS.md) and the server are on the branch `source`.\n'; for (const f of ['README.md', 'AGENTS.md', 'CLAUDE.md']) writeFileSync(join(at, f), note);
  if (dry) { console.log(at); process.exit(0); }
  const g = (...a) => run('git', ['-C', at, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }); g('add', '-A'); g('commit', '-qm', `${say} (${vs[0]})`); g('push', '-q', 'origin', 'HEAD:main'); console.log(`${vs[0]} is on its way. Render takes up to about 40 minutes.`);
} finally { if (!dry) git('worktree', 'remove', '--force', at); }
