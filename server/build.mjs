// Copies only the public files, so server code is never served to visitors.
import { mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist');
for (const f of ['index.html', 'crm.html']) if (existsSync(f)) copyFileSync(f, 'dist/' + f);
