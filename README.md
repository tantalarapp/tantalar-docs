# Tantalar documentation

The public documentation for Tantalar. Built with Astro 7, Starlight and Pagefind.

## Local development

Use Node 22.12 or later and pnpm 10.33.0.

```sh
pnpm install
pnpm dev
```

## Checks

```sh
pnpm build
pnpm check:links
pnpm check:spelling
pnpm test --workers=2
```

The smoke tests serve the built site on loopback. Build first. No deployment workflow is included. The manual production workflow builds an artifact only.

## Analytics

Local, preview and pull-request builds leave analytics unset. The manual production build workflow supplies `PUBLIC_POSTHOG_KEY` and `PUBLIC_POSTHOG_HOST` only to its production build step. Without both values, the site does not load the PostHog SDK or contact PostHog. Do not add analytics values to local environment files.

Analytics use cookieless mode. Automatic capture, session recording and person profiles are disabled. Page views omit URL queries and fragments. Search events record only the result count. Each event has `surface: docs`. Search terms are not recorded unless the site owner enables `PUBLIC_POSTHOG_SEARCH_TERMS=true` after approval. Never put secrets into public build variables.

## Licence

Content, code samples and configuration use CC BY 4.0. See [LICENSE](LICENSE). The Tantalar wordmark identifies the project; the licence does not grant trademark rights.
