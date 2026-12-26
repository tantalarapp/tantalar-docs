// The order of the guides. astro.config.mjs and src/pages/llms.txt.ts both use it.
export const sidebar = [
  { label: 'Start', items: [{ label: 'Welcome', slug: '' }, 'overview/concepts', 'overview/releases'] },
  { label: 'Install', items: ['install', 'install/docker', 'install/unraid', 'install/first-run', 'install/update', 'install/backups', 'install/manage'] },
  { label: 'Your library', items: ['use/libraries', 'use/matching', 'use/titles'] },
  { label: 'Downloads', items: ['use/acquisition', 'use/downloads', 'use/quality', 'use/versions', 'install/vpn', 'use/download-apps'] },
  { label: 'Watch', items: ['use/browse', 'use/player', 'use/jellyfin-clients', 'use/emby-clients', 'use/remote-playback', 'use/watch-history'] },
  { label: 'Run the server', items: ['use/users', 'use/playback', 'use/jobs', 'use/flows', 'use/notifications', 'use/themes', 'use/health', 'use/integrations'] },
  { label: 'Plugins', items: ['plugins', 'plugins/install', 'plugins/trust'] },
  { label: 'AI agents', items: ['mcp', 'mcp/setup'] },
  { label: 'Develop plugins', items: ['develop/sdk', 'develop/manifest', 'develop/packaging', 'develop/submit'] },
  { label: 'Help', items: ['help/troubleshooting', 'help/faq', 'help/security', 'help/contributing'] },
];
