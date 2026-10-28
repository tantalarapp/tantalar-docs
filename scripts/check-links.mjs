import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { load } from 'cheerio';
const root = resolve('dist');
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name)))).flat();
}
const files = (await walk(root)).filter(f => f.endsWith('.html'));
let checked = 0;
const errors = [];
for (const file of files) {
  const $ = load(await readFile(file, 'utf8'));
  for (const element of $('a[href],img[src],script[src],link[href]').toArray()) {
    const href = $(element).attr('href') ?? $(element).attr('src');
    if (!href || /^(https?:|mailto:|data:|tel:)/.test(href)) continue;
    const url = new URL(href, `https://docs.tantalar.app/${file.slice(root.length + 1).replace(/index\.html$/, '')}`);
    let target = join(root, decodeURIComponent(url.pathname));
    try {
      const info = await stat(target);
      if (info.isDirectory()) target = join(target, 'index.html');
      const content = await readFile(target, 'utf8');
      if (url.hash && target.endsWith('.html')) {
        const doc = load(content);
        if (!doc('[id]').toArray().some(el => doc(el).attr('id') === decodeURIComponent(url.hash.slice(1)))) throw new Error('missing fragment');
      }
      checked++;
    } catch (error) { errors.push(`${file.slice(root.length + 1)}: ${href} (${error.message})`); }
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Checked ${checked} local links and assets across ${files.length} HTML pages. External links are not checked.`);
