import type { PostHogConfig } from 'posthog-js';

// Cookieless always is the approved persistence mode.
const PERSISTENCE_MODE: 'cookieless' | 'memory' = 'cookieless';
const persistenceConfig = (mode: 'cookieless' | 'memory'): Partial<PostHogConfig> =>
  mode === 'cookieless' ? { cookieless_mode: 'always', persistence: 'memory' } : { persistence: 'memory' };

const allowed = new Set([
  'surface', 'result_count', '$lib', '$lib_version', 'token', 'distinct_id',
  '$device_id', '$session_id', '$pathname', '$host', 'timestamp', '$process_person_profile',
  '$cookieless_mode', '$raw_user_agent', '$timezone', '$current_url',
  '$browser', '$browser_version',
]);
function permitted(key: string) {
  return allowed.has(key) || /^(\$screen_|\$viewport_|\$os)/.test(key) || key === '$device_type';
}

export async function startAnalytics(config: { key: string; host: string }) {
  const { default: posthog } = await import('posthog-js');
  posthog.init(config.key, {
    ...persistenceConfig(PERSISTENCE_MODE),
    api_host: config.host,
    save_campaign_params: false, save_referrer: false,
    autocapture: false, capture_pageview: false, capture_pageleave: false,
    capture_heatmaps: false, capture_dead_clicks: false, capture_exceptions: false,
    capture_performance: false, disable_surveys: true, disable_external_dependency_loading: true,
    disable_session_recording: true, person_profiles: 'never', advanced_disable_feature_flags: true,
    before_send: (event) => {
      if (!event || !['$pageview', 'docs_search'].includes(event.event)) return null;
      const properties: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(event.properties)) {
        if (!permitted(key)) continue;
        // URL-valued properties must never contain queries or fragments.
        if (typeof value === 'string' && /^https?:\/\//i.test(value)) {
          const url = new URL(value);
          properties[key] = /referrer/i.test(key) ? url.origin : url.origin + url.pathname;
        } else properties[key] = value;
      }
      properties.$process_person_profile = false;
      event.properties = properties;
      return event;
    },
    loaded: (client) => {
      client.register({ surface: 'docs' });
      client.capture('$pageview');
      let lastRecorded = '';
      let pending: string | null = null;
      let blurTimer: ReturnType<typeof setTimeout>;
      const input = () => document.querySelector<HTMLInputElement>('.pagefind-ui__search-input');
      const count = (query: string) => {
        const text = document.querySelector('.pagefind-ui__message')?.textContent?.trim();
        const match = text?.match(/^([\d,]+) results? for (.*)$/s);
        return match && match[2] === query ? Number(match[1].replaceAll(',', '')) : null;
      };
      const record = () => {
        if (!pending || pending === lastRecorded) return;
        const resultCount = count(pending);
        if (resultCount === null) return;
        client.capture('docs_search', { result_count: resultCount });
        lastRecorded = pending;
        pending = null;
      };
      const commit = () => {
        pending = input()?.value.trim() || null;
        record();
      };
      // Read Pagefind's completed result summary. Never run a second search.
      new MutationObserver(record).observe(document.querySelector('site-search')!, { childList: true, subtree: true, characterData: true });
      document.addEventListener('input', (event) => {
        if (event.target === input()) {
          clearTimeout(blurTimer);
          pending = null;
          if (!input()?.value.trim()) lastRecorded = '';
        }
      });
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && event.target === input()) commit();
      });
      document.addEventListener('focusout', (event) => {
        if (event.target === input()) blurTimer = setTimeout(commit, 500);
      });
      document.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('.pagefind-ui__result-link')) commit();
      }, true);
    },
  });
}
