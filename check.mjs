// Checks that every local file the built pages ask for exists under site/.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const BASE = '/apparel-suite-demo/';
const files = readdirSync('site', { recursive: true }).map((f) => join('site', f));
const missing = [];
let checked = 0;

for (const page of files.filter((f) => f.endsWith('.html'))) {
  for (const [, url] of readFileSync(page, 'utf8').matchAll(/(?:href|src)="([^"#]+)"/g)) {
    if (/^(https?:|data:)/.test(url)) continue;
    const path = url.startsWith('/') ? join('site', url.replace(BASE, '')) : join(dirname(page), url);
    checked++;
    if ((url.startsWith('/') && !url.startsWith(BASE)) || !existsSync(path)) missing.push(`${page} -> ${url}`);
  }
}
for (const script of files.filter((f) => f.endsWith('.js'))) {
  for (const [url] of readFileSync(script, 'utf8').matchAll(/\/apparel-suite-demo\/app\/assets\/[\w@./-]+\.(?:ttf|png)/g)) {
    checked++;
    if (!existsSync(join('site', url.replace(BASE, '')))) missing.push(`${script} -> ${url}`);
  }
}
if (files.some((f) => f.endsWith('.map'))) missing.push('source maps must not be published');
if (missing.length || !checked) {
  console.error('Problems:\n' + missing.join('\n'));
  process.exit(1);
}
console.log(`${checked} local links checked, none missing`);
