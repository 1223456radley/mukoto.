// Copies only the public files, so server code is never served to visitors.
import { mkdirSync, copyFileSync, rmSync } from 'node:fs';
const at = f => new URL(f, import.meta.url);
rmSync(at('dist'), { recursive: true, force: true }); mkdirSync(at('dist'));
for (const f of ['index.html', 'crm.html']) copyFileSync(at('../' + f), at('dist/' + f));
