import { test, expect } from '@playwright/test';
import { gunzipSync } from 'node:zlib';

const PUBLIC_POSTHOG_HOST = 'https://analytics.example.test';
const allowed = new Set(['surface', 'result_count', '$lib', '$lib_version', 'token', 'distinct_id', '$device_id', '$session_id', '$pathname', '$host', 'timestamp', '$process_person_profile']);
function permitted(key: string) {
  return allowed.has(key) || /^(\$screen_|\$viewport_|\$browser|\$os)/.test(key) || key === '$device_type';
}
function decode(buffer: Buffer, url: string) {
  if (new URL(url).searchParams.get('compression') === 'gzip-js') return JSON.parse(gunzipSync(buffer).toString());
  try { return JSON.parse(buffer.toString()); }
  catch {
    const value = new URLSearchParams(buffer.toString()).get('data');
    if (!value) throw new Error('Unknown analytics request encoding');
    return JSON.parse(Buffer.from(value, 'base64').toString());
  }
}
test.use({ userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36' });
test('real SDK sends only allowed properties and one event per committed search', async ({ page, context }) => {
  expect(PUBLIC_POSTHOG_HOST).toBe('https://analytics.example.test');
  const events: any[] = [];
  const unexpected: string[] = [];
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === PUBLIC_POSTHOG_HOST) {
      expect(url.hostname).toBe('analytics.example.test');
      const body = request.postDataBuffer();
      if (body) {
        const decoded = decode(body, url.href);
        events.push(...(Array.isArray(decoded) ? decoded : decoded.batch ?? [decoded]));
      }
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":1}' });
    }
    if (url.origin !== 'http://127.0.0.1:4388') {
      unexpected.push(url.href);
      return route.abort();
    }
    if (request.isNavigationRequest() && url.pathname === '/') {
      const response = await route.fetch();
      const configuration = JSON.stringify({ key: 'local-test-fixture', host: PUBLIC_POSTHOG_HOST });
      return route.fulfill({ response, body: (await response.text()).replace('<head>', `<head><meta name="tantalar-analytics" content='${configuration}'>`) });
    }
    return route.continue();
  });
  await page.goto('/?utm_source=x&gclid=y&q=z#frag', { referer: 'https://referrer.example/path?private=value#ref' });
  await expect.poll(() => events.filter(e => e.event === '$pageview').length, { timeout: 10000 }).toBe(1);
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  const input = page.locator('.pagefind-ui__search-input');
  await input.fill('Wire');
  await expect(page.locator('.pagefind-ui__message')).toContainText('results for Wire');
  await input.fill('WireGuard');
  await expect(page.locator('.pagefind-ui__message')).toContainText('result');
  expect(events.filter(e => e.event === 'docs_search')).toHaveLength(0);
  await input.press('Enter');
  await expect.poll(() => events.filter(e => e.event === 'docs_search').length, { timeout: 10000 }).toBe(1);
  await input.press('Enter');
  await input.blur();
  await input.fill('zzzzzznomatchingdocs');
  await expect(page.locator('.pagefind-ui__message')).toHaveText('0 results for zzzzzznomatchingdocs');
  await input.press('Enter');
  await expect.poll(() => events.filter(e => e.event === 'docs_search').length, { timeout: 10000 }).toBe(2);
  const searches = events.filter(e => e.event === 'docs_search');
  expect(searches[0].properties.result_count).toBeGreaterThan(0);
  expect(searches[1].properties.result_count).toBe(0);
  for (const event of events) {
    expect(event.properties.surface).toBe('docs');
    expect(event.properties.$process_person_profile).toBe(false);
    for (const [key, value] of Object.entries(event.properties)) {
      expect(permitted(key), `Unexpected property ${key}`).toBe(true);
      expect(JSON.stringify(value)).not.toMatch(/[?#]|utm_|gclid/i);
    }
    expect(event.properties).not.toHaveProperty('$referring_domain');
    expect(event.properties).not.toHaveProperty('query');
  }
  expect(unexpected).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});
