import { mkdtemp, readFile, readdir, writeFile, rm, access } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
const source = process.argv[2];
if (!source) throw new Error('Usage: pnpm check:samples <built Tantalar source checkout>');
const root = resolve(source);
const temporary = await mkdtemp(join(tmpdir(), 'tantalar-docs-samples-'));
async function walk(dir) {
  return (await Promise.all((await readdir(dir, { withFileTypes: true })).map(e => e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name)))).flat();
}
try {
  const files = [];
  for (const page of (await walk('src/content/docs')).filter(p => p.endsWith('.md'))) {
    const content = await readFile(page, 'utf8');
    for (const match of content.matchAll(/```ts\n([\s\S]*?)\n```/g)) {
      const file = join(temporary, `sample-${files.length}.mts`);
      await writeFile(file, match[1]);
      files.push(file);
    }
  }
  const paths = {};
  for (const name of ['plugin-sdk', 'contracts', 'testkit']) {
    const declaration = join(root, 'packages', name, 'dist/index.d.ts');
    await access(declaration);
    paths[`@tantalar/${name}`] = [declaration];
  }
  const config = join(temporary, 'tsconfig.json');
  await writeFile(config, JSON.stringify({ compilerOptions: {
    target: 'ES2023', module: 'NodeNext', moduleResolution: 'NodeNext', strict: true,
    noEmit: true, skipLibCheck: true, types: [], paths,
  }, files }));
  const result = spawnSync(join(root, 'node_modules/.bin/tsc'), ['-p', config], { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = result.status ?? 1;
  else console.log(`Type-checked ${files.length} TypeScript sample(s) against the supplied Tantalar SDK.`);
} finally { await rm(temporary, { recursive: true, force: true }); }
