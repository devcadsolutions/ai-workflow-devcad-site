/**
 * Writes .gz copies of text assets in dist/ so nginx can serve them with
 * `gzip_static on` (no CPU spent compressing on each request).
 * Usage: node scripts/precompress.mjs [distDir]
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const dist = path.resolve(process.argv[2] ?? 'dist');
const exts = new Set(['.html', '.js', '.css', '.svg', '.xml', '.txt', '.json', '.ico']);
let n = 0;
for (const entry of fs.readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = path.join(entry.parentPath ?? entry.path, entry.name);
  if (!exts.has(path.extname(file)) || fs.statSync(file).size < 1024) continue;
  fs.writeFileSync(`${file}.gz`, zlib.gzipSync(fs.readFileSync(file), { level: 9 }));
  n++;
}
console.log(`precompress: wrote ${n} .gz files in ${dist}`);
