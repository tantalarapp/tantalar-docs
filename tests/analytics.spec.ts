import { test, expect } from '@playwright/test';

test('configured analytics reports counts without terms or URL queries', async ({ page }) => {
  // A local SDK fixture checks integration without contacting an analytics service.
  await page.route('**/_astro/module.*.js', route => route.fulfill({
    contentType: 'application/javascript',
    body: `export default { init(key, config) {
      window.__analytics = { config, events: [] };
      let properties = {};
      config.loaded({
        register(values) { properties = values; },
        capture(event, values) {
          const result = config.before_send({ event, properties: { ...properties, ...values } });
          window.__analytics.events.push(result);
        }
      });
    } };`,
  }));
  await page.route('http://127.0.0.1:4388/?*', async route => {
    const response = await route.fetch();
    const html = await response.text();
    const configuration = JSON.stringify({ key: 'local-test-fixture', host: 'https://analytics.example.test', searchTerms: false });
    await route.fulfill({ response, body: html.replace('<head>', `<head><meta name="tantalar-analytics" content='${configuration}'>`) });
  });
  await page.goto('/?private=value#fragment');
  await expect.poll(() => page.evaluate(() => (window as any).__analytics?.events.length)).toBe(1);
  const config = await page.evaluate(() => {
    const config = (window as any).__analytics.config;
    return { cookieless: config.cookieless_mode, profiles: config.person_profiles, replay: config.disable_session_recording };
  });
  expect(config).toEqual({ cookieless: 'always', profiles: 'never', replay: true });
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.locator('.pagefind-ui__search-input').fill('WireGuard');
  await expect.poll(() => page.evaluate(() => (window as any).__analytics.events.length)).toBe(2);
  const events = await page.evaluate(() => (window as any).__analytics.events);
  expect(events[0].event).toBe('$pageview');
  expect(events[1].event).toBe('docs_search');
  expect(events[1].properties.result_count).toBeGreaterThan(0);
  for (const event of events) {
    expect(event.properties.surface).toBe('docs');
    expect(event.properties.$current_url).toBe('http://127.0.0.1:4388/');
    expect(event.properties).not.toHaveProperty('query');
  }
  await page.locator('.pagefind-ui__search-input').fill('zzzzzznomatchingdocs');
  await expect.poll(() => page.evaluate(() => (window as any).__analytics.events.length)).toBe(3);
  expect(await page.evaluate(() => (window as any).__analytics.events[2].properties.result_count)).toBe(0);
});
