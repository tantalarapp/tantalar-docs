// A plain-text map of the guides for AI assistants (https://llmstxt.org), in the order of the sidebar.
import { getCollection } from 'astro:content';
import { sidebar } from '../sidebar.mjs';

export const GET = async ({ site }: { site: URL }) => {
  const pages = new Map((await getCollection('docs')).map(page => [page.id === 'index' ? '' : page.id, page.data]));
  const text = ['# Tantalar guides', '', '> How to install and use Tantalar, a free, open-source media server you host yourself.'];
  for (const { label, items } of sidebar) {
    text.push('', `## ${label}`, '');
    for (const item of items) {
      const slug = typeof item === 'string' ? item : item.slug;
      const page = pages.get(slug);
      if (!page) throw new Error(`The sidebar names a page that does not exist: "${slug}".`);
      text.push(`- [${page.title}](${new URL(slug ? slug + '/' : '', site)}): ${page.description}`);
    }
  }
  return new Response(text.join('\n') + '\n', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
