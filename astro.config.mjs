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
    expressiveCode: { defaultProps: { wrap: true } },
    sidebar: [
      { label: 'Start', items: [{ label: 'Welcome', slug: '' }, 'overview/concepts', 'overview/releases'] },
      { label: 'Install', items: ['install', 'install/docker', 'install/unraid', 'install/first-run', 'install/update', 'install/backups', 'install/manage'] },
      { label: 'Your library', items: ['use/libraries', 'use/matching', 'use/titles'] },
      { label: 'Downloads', items: ['use/acquisition', 'use/downloads', 'use/quality', 'use/versions', 'install/vpn', 'use/download-apps'] },
      { label: 'Watch', items: ['use/browse', 'use/player', 'use/jellyfin-clients', 'use/remote-playback', 'use/watch-history'] },
      { label: 'Run the server', items: ['use/users', 'use/playback', 'use/jobs', 'use/flows', 'use/notifications', 'use/themes', 'use/health', 'use/integrations'] },
      { label: 'Plugins', items: ['plugins', 'plugins/install', 'plugins/trust'] },
      { label: 'AI agents', items: ['mcp', 'mcp/setup'] },
      { label: 'Develop plugins', items: ['develop/sdk', 'develop/manifest', 'develop/packaging', 'develop/submit'] },
      { label: 'Help', items: ['help/troubleshooting', 'help/faq', 'help/security', 'help/contributing'] },
    ],
  })],
});
