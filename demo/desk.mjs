// A small writing desk around the real checker.   node demo/desk.mjs [port]
// The Check button runs scripts/pattern_lint.py on the text and shows exactly what it finds. SPDX-License-Identifier: MIT | Copyright (c) 2026 MASH
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), port = Number(process.argv[2]) || 8130;
http.createServer((q, r) => {
  if (q.method !== 'POST') { r.setHeader('content-type', 'text/html; charset=utf-8'); return r.end(fs.readFileSync(path.join(here, 'desk.html'))); }
  let s = ''; q.setEncoding('utf8'); q.on('data', (d) => { s += d; if (s.length > 2e5) q.destroy(); }); q.on('end', () => { const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'desk-')), 'text.txt'); fs.writeFileSync(f, s); const p = spawnSync(process.platform === 'win32' ? 'python' : 'python3', [path.join(here, '..', 'scripts', 'pattern_lint.py'), f, '--offline', '--json'], { encoding: 'utf8' }); fs.rmSync(path.dirname(f), { recursive: true }); r.setHeader('content-type', 'application/json'); r.end((p.stdout || '').slice((p.stdout || '').indexOf('\n{') + 1)); });
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
