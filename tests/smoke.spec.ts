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
      for (const path of ['/', '/install/docker/']) {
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
          expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
          const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa']).analyze();
          expect(results.violations).toEqual([]);
          if (artifacts) {
            await mkdir(artifacts, { recursive: true });
            await page.screenshot({ path: `${artifacts}/${path === '/' ? 'home' : 'docker'}-${theme}-${width}.png`, fullPage: true });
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
    test('landing section URLs are real pages', async ({ page }) => {
      for (const path of ['/install/', '/plugins/', '/mcp/']) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        expect(new URL(page.url()).pathname).toBe(path);
        await expect(page.locator('h1')).not.toHaveText('404');
      }
    });
  });
}
