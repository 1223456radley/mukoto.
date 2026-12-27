// Copies only the public files, so server code is never served to visitors.
import { mkdirSync, copyFileSync, cpSync, rmSync, readdirSync } from 'node:fs';
const at = f => new URL(f, import.meta.url);
rmSync(at('dist'), { recursive: true, force: true }); mkdirSync(at('dist'));
for (const f of ['index.html', 'crm.html', 'sw.js', 'manifest.webmanifest', ...readdirSync(at('../')).filter(f => /^icon-\d+\.png$/.test(f))]) copyFileSync(at('../' + f), at('dist/' + f));
for (const d of ['js', 'css', 'vendor']) cpSync(at('../' + d), at('dist/' + d), { recursive: true });
