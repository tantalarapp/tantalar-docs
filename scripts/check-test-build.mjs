import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { load } from 'cheerio';
export default async function checkTestBuild() {
  const $ = load(await readFile('dist/index.html', 'utf8'));
  const meta = $('meta[name="tantalar-analytics"]').attr('content');
  if (process.env.DOCS_ANALYTICS_TEST === '1') {
    const config = meta ? JSON.parse(meta) : {};
    if (config.host !== 'https://analytics.example.test' || config.key !== 'phc_test_fixture') {
      throw new Error('Analytics tests require a built fixture key and the fake analytics host. No server will start.');
    }
  } else if (meta) throw new Error('Default smoke tests require a build without analytics.');
  async function inspect(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) await inspect(path);
      else {
        const text = await readFile(path, 'utf8');
        if (/phc_(?!test_fixture)[a-zA-Z0-9]+/.test(text)) throw new Error(`Non-fixture analytics token in ${path}. No server will start.`);
        if (process.env.DOCS_ANALYTICS_TEST !== '1' && /phc_|i\.posthog\.com/.test(text)) throw new Error(`Analytics code in default build: ${path}`);
      }
    }
  }
  await inspect('dist');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await checkTestBuild();
