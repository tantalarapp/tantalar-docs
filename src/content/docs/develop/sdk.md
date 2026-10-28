---
title: SDK and first plugin
sidebar:
  order: 1
---

Tantalar plugins use the public contract and SDK. Start from the [public source repository](https://github.com/tantalarapp/tantalar), then inspect `packages/plugin-sdk` and `packages/testkit`.

The standalone `@tantalar/*` packages are not yet published for general installation. Use a source workspace example until published packages are available. Do not assume an external `pnpm add` command will work.

## Runtime shape

A TypeScript plugin uses `definePlugin` to describe its manifest, lifecycle hooks and handlers. `runPlugin` handles protocol framing. Keep business logic in handlers rather than changing the host.

Declare every provided and required capability in the [manifest](/develop/manifest/). Register only declared providers. Clean up subscriptions and resources during unmount.

## A minimal handler

This TypeScript example uses the same manifest shape as the package:

```ts
import { definePlugin, runPlugin } from '@tantalar/plugin-sdk';
import { PROTOCOL_VERSION, validateManifest } from '@tantalar/contracts';

runPlugin(definePlugin({
  manifest: validateManifest({
    id: 'org.example.weather',
    version: '0.1.0',
    protocolVersion: PROTOCOL_VERSION,
    provides: ['org.example.capability.weather.current'],
    requires: [],
    subscriptions: [],
    entry: { command: 'node dist/plugin.js' },
  }),
  mount() {},
  unmount() {},
  handlers: {
    'org.example.capability.weather.current': async () => ({
      city: 'Example City',
      temperature: 18,
    }),
  },
}));
```

Use the same identity and capabilities in the packaged `manifest.json`. The example returns fixed demonstration data. Replace the handler with your plugin's logic.

## Verify a plugin

Use `runConformanceSuite` from `@tantalar/testkit` against the plugin directory. It checks lifecycle and protocol behaviour with a real child process. Test invalid input and failure recovery in your plugin's own tests.

Build the plugin and include runtime dependencies before [packaging](/develop/packaging/). An uploaded plugin must start with `node` and a relative script path. Do not depend on executable archive permissions.
