import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';
const artifacts = process.env.DOCS_ARTIFACTS;
for (const width of [1440, 390]) {
  test.describe(`width ${width}`, () => {
    test.use({ viewport: { width, height: 1000 } });
    test('home, guide, themes and accessibility', async ({ page, context }) => {
      const analytics: string[] = [];
      page.on('request', request => { if (/posthog|i\.posthog|\/_astro\/module\./.test(request.url())) analytics.push(request.url()); });
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      for (const path of ['/', '/install/docker/', '/use/flows/']) {
        await page.goto(path);
        await expect(page.locator('.alpha-banner')).toContainText('Alpha');
        await expect(page.getByText('Content licensed under CC BY 4.0')).toBeVisible();
        const edit = page.getByRole('link', { name: 'Edit this page' });
        await expect(edit).toHaveAttribute('href', new RegExp('^https://github.com/tantalarapp/tantalar-docs/edit/main/src/content/docs/.+\\.md$'));
        for (const theme of ['dark', 'light']) {
          // On small screens the theme selector is in the navigation drawer.
          if (width < 800) await page.getByRole('button', { name: 'Menu' }).click();
          await page.locator('starlight-theme-select select:visible').selectOption(theme);
          if (width < 800) await page.getByRole('button', { name: 'Menu' }).click();
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
          const logo = page.locator('.site-title img:visible');
          await expect(logo).toHaveCount(1);
          await expect(logo).toHaveAttribute('src', new RegExp(`/logo-${theme}\\.`));
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
          const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa']).analyze();
          expect(results.violations).toEqual([]);
          if (artifacts) {
            await mkdir(artifacts, { recursive: true });
            await page.screenshot({ path: `${artifacts}/${path.split('/').filter(Boolean).pop() || 'home'}-${theme}-${width}.png`, fullPage: true });
          }
        }
      }
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      expect(await context.cookies()).toEqual([]);
      expect(analytics).toEqual([]);
    });
    test('Pagefind returns a guide', async ({ page }) => {
      await page.goto('/');
      await page.getByRole('button', { name: 'Search', exact: true }).click();
      await page.locator('.pagefind-ui__search-input').fill('WireGuard');
      await expect(page.locator('.pagefind-ui__result-link').first()).toBeVisible();
      await expect(page.locator('.pagefind-ui__results')).toContainText('VPN');
      await page.locator('.pagefind-ui__result-link').first().click();
      await expect(page.locator('h1')).toBeVisible();
    });
    test('plugin and 404 accessibility with reduced motion', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const path of ['/plugins/trust/', '/missing-page-for-check/']) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(path === '/missing-page-for-check/' ? 404 : 200);
        if (path === '/missing-page-for-check/') await expect(page.locator('h1')).toContainText('404');
        for (const theme of ['dark', 'light']) {
          await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
          const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa']).analyze();
          expect(results.violations).toEqual([]);
          expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
          expect(await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length)).toBe(0);
        }
      }
    });
    test('landing section URLs are real pages', async ({ page }) => {
      for (const path of ['/install/', '/plugins/', '/mcp/']) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        expect(new URL(page.url()).pathname).toBe(path);
        await expect(page.locator('h1')).not.toHaveText('404');
      }
    });
    test('theme selector works when storage is blocked or invalid', async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem('starlight-theme', 'blue'));
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expect(page.locator('starlight-theme-select select').first()).toHaveValue('dark');
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } });
      });
      await page.goto('/install/docker/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      if (width < 800) await page.getByRole('button', { name: 'Menu' }).click();
      await page.locator('starlight-theme-select select:visible').selectOption('light');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      expect(errors).toEqual([]);
    });
  });
}

test('search engines and AI assistants get the map of the site', async ({ page, request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://docs.tantalar.app/sitemap-index.xml');
  const map = await (await request.get('/llms.txt')).text();
  const paths = [...map.matchAll(/\]\(https:\/\/docs\.tantalar\.app(\/[^)]*)\)/g)].map(match => match[1]!);
  expect(paths.length).toBeGreaterThan(40);
  for (const path of paths) expect((await request.get(path)).status(), path).toBe(200);
  const data = async (path: string) => { await page.goto(path); return JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!); };
  expect((await data('/')).name).toBe('Tantalar Docs');
  expect((await data('/install/docker/')).itemListElement.at(-1).item).toBe('https://docs.tantalar.app/install/docker/');
});
