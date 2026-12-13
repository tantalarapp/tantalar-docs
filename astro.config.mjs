import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
export const DOCS_REPO = 'https://github.com/tantalarapp/tantalar-docs';
export default defineConfig({
  site: 'https://docs.tantalar.app',
  integrations: [starlight({
    title: 'Tantalar Docs', description: 'Install, use and extend Tantalar. Search, Manage, Play.',
    logo: { dark: './public/brand/logo-dark.svg', light: './public/brand/logo-light.svg', replacesTitle: true },
    favicon: '/brand/favicon.svg',
    editLink: { baseUrl: `${DOCS_REPO}/edit/main/` },
    social: [
      { icon: 'github', label: 'Tantalar on GitHub', href: 'https://github.com/tantalarapp/tantalar' },
      { icon: 'open-book', label: 'GitHub Discussions', href: 'https://github.com/tantalarapp/tantalar/discussions' },
    ],
    components: { ThemeSelect: './src/components/ThemeSelect.astro', Footer: './src/components/Footer.astro', Banner: './src/components/Banner.astro', Head: './src/components/Head.astro', ThemeProvider: './src/components/ThemeProvider.astro' },
    customCss: ['./src/styles/custom.css'],
    sidebar: [
      { label: 'Overview', items: [{ label: 'Start here', slug: '' }, { slug: 'overview/concepts' }, { slug: 'overview/releases' }] },
      ...[['Install','install'],['Use','use'],['Plugins','plugins'],['AI agents (MCP)','mcp'],['Develop plugins','develop'],['Help','help']].map(([label, directory]) => ({ label, items: [{ autogenerate: { directory } }] })),
    ],
  })],
});
