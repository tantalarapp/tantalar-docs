---
title: Build a plugin
description: Write a small Tantalar plugin in TypeScript, test it, and learn what a plugin can do.
---

Write a plugin that reports the weather, and test it. You need to know some TypeScript. A plugin runs as its own Node.js program beside the server.

## Before you start

Install Git, [Node.js](https://nodejs.org/) 22 or later and [pnpm](https://pnpm.io/installation) 11 or later.

The plugin tools are not on npm yet, so you work inside a copy of Tantalar's source code:

```sh
git clone https://github.com/tantalarapp/tantalar.git
cd tantalar
pnpm install
pnpm typecheck
```

The first `pnpm install` warns that some `dist/plugin.js` files are missing. That is normal. `pnpm typecheck` builds them, and the plugin tools too.

Run every command in these guides from this `tantalar` folder.

## 1. Create the plugin

Create `plugins/weather/package.json`:

```json
{
  "name": "weather",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "dependencies": {
    "@tantalar/contracts": "workspace:*",
    "@tantalar/plugin-sdk": "workspace:*",
    "@tantalar/testkit": "workspace:*"
  }
}
```

Create `plugins/weather/src/plugin.ts`:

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

- `manifest` says who the plugin is and what it offers. A **capability** is a named service that other parts of Tantalar can call.
- `mount` runs when the plugin starts. Open connections and start timers here.
- `unmount` must be there, but Tantalar does not call it yet. To stop a plugin, Tantalar sends the signal `SIGTERM` and ends the process 3 seconds later. To close connections first, use `process.on('SIGTERM', …)` and call `process.exit()` at the end.
- `handlers` holds one function for each capability in `provides`. Tantalar calls it with the name of an operation and a payload object, and waits at most 10 seconds for the answer. The test in step 3 calls it with the operation `conformance-probe`, so answer that one without an error.

Create a second folder, `weather-package`, directly in the `tantalar` folder. It holds the files that you will ship. In it, create `manifest.json`, which Tantalar reads before it starts the plugin:

```json
{
  "id": "org.example.weather",
  "name": "Weather",
  "version": "0.1.0",
  "protocolVersion": 1,
  "provides": ["org.example.capability.weather.current"],
  "requires": [],
  "subscriptions": [],
  "entry": { "command": "node dist/plugin.js" }
}
```

[The manifest](/develop/manifest/) explains each line.

## 2. Bundle it

A plugin must bring everything it needs. The first command lets pnpm find your new plugin. The second puts your code and its dependencies into one file:

```sh
pnpm install
pnpm dlx esbuild@0.28.2 plugins/weather/src/plugin.ts --bundle --platform=node --format=esm --outfile=weather-package/dist/plugin.js
```

## 3. Test it

Create `plugins/weather/check.mjs`:

```js
import { runConformanceSuite } from '@tantalar/testkit';

const report = await runConformanceSuite({ packageDir: './weather-package' });
for (const { pass, name, detail } of report.cases) {
  console.log(pass ? 'pass' : 'FAIL', name, detail ?? '');
}
process.exitCode = report.failed ? 1 : 0;
```

Run it:

```sh
node plugins/weather/check.mjs
```

The script starts your plugin the way Tantalar does, calls it and stops it. Every line should begin with `pass`. These checks cover the connection to Tantalar, so write your own tests for your plugin's logic.

Next, [package the plugin](/develop/packaging/) and install it on a test server. It then shows **Healthy** in **Control → Plugins**. Nothing in Tantalar asks for the weather yet, so you see nothing else.

## What a plugin can use

Tantalar passes a context object to `mount(ctx)`. Keep it in a variable if your handlers need it.

| Call | What it does |
| --- | --- |
| `ctx.storage.get(key)`, `.put(key, doc)`, `.delete(key)` | Keeps JSON documents in Tantalar's database. They survive a restart, and other plugins cannot reach them this way. |
| `ctx.emit(type, payload)` | Records an event. It appears in **Control → Audit → Trace**. |
| `ctx.invoke(capability, operation, payload)` | Calls a capability that your manifest lists in `requires`. |

Give every event a full name with at least three parts, such as `org.example.event.weather.changed`. Start each part with a lower-case letter, and use only lower-case letters, digits and hyphens. Tantalar does not record an event with any other name, such as `changed` or `org.example.Changed`, and `ctx.emit` does not tell you. Only the [log](/install/manage/#restart-tantalar-and-read-its-log) shows it.

To receive events, list the start of their names in `subscriptions`, and add `onEventDelivery(event)` beside `handlers`.

Tantalar talks to the plugin through standard input and output, so do not print to standard output. It does not keep `ctx.log` messages or error output. To follow what an installed plugin does, use `ctx.emit` or write to your own file.

Tantalar has no settings screen for installed plugins, and `ctx.config` is empty for them. Read settings from your own file or from `ctx.storage`.

Keep your own files outside the folder of the installed plugin. If a file there is added or changed, Tantalar no longer starts the plugin. Give each file a full path, because a relative path starts in the folder that Tantalar runs in.

## Add a place to search

A plugin that provides `dev.tantalar.capability.indexer` adds results to every release search. Tantalar calls its handler with the operation `search` and a payload that holds the search text in `query`. Return `{ releases, hasMore, remainingInWindow }`: the results, whether there are more, and how many searches the site still allows now, or `null` if it sets no limit.

`plugins/fixture-indexer/src/plugin.ts` is a complete example. The types `IndexerQuery` and `IndexedRelease` in `packages/contracts/src/index.ts` list every field but two: a search for an episode also sends the numbers `season` and `episode`. Start the title of each result with the movie's name and then its year, as in `Example Movie 2024 1080p`. For an episode, start with the name of the series and then the episode, as in `Example Series S01E02 1080p`. Tantalar drops a result that does not fit, and a result for a whole season.

A plugin cannot add a download program yet. Tantalar uses only the ones that it comes with.

:::caution
Do not provide any other `dev.tantalar.*` capability. Tantalar accepts one provider for most of those, and a second one stops the built-in feature from working.
:::
