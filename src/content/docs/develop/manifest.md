---
title: The plugin manifest
description: Every field of manifest.json, the file that tells Tantalar what a plugin is and how to start it.
---

Every plugin package has a `manifest.json` file at its top level. Tantalar reads it to learn what the plugin is, what it offers and how to start it.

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

| Field | What to write |
| --- | --- |
| `id` | A unique name that starts with a domain you own, written backwards. `example.org` becomes `org.example.weather`. Ids that start with `dev.tantalar.` are for Official plugins. |
| `name` | The name people see in **Control → Plugins**. Optional. Without it they see a name made from the id. |
| `version` | Your plugin's version, with three numbers: `0.1.0`. |
| `protocolVersion` | `1`. Tantalar refuses any other value. |
| `provides` | The capabilities your plugin offers. List at least one. |
| `requires` | The capabilities your plugin calls. If one is missing on the server, the plugin does not start. |
| `subscriptions` | The events your plugin receives. `dev.tantalar.event.import.` matches every event whose name starts with that text. `EventTypes` in `packages/contracts/src/index.ts` lists Tantalar's events. |
| `entry` | The command that starts the plugin: `node`, a space, and the path of a script inside the package. Put any arguments in `entry.args`, as a list. |

Ids and capability names need at least three parts with dots between them. Each part starts with a lower-case letter and contains only lower-case letters, digits and hyphens. A capability cannot be in both `provides` and `requires`.

If your plugin calls `ctx.emit`, you do not have to list anything in `requires`.

## The manifest in your code

`definePlugin` in your source code takes the same manifest. Use the same `id`, `version` and capabilities in both places. If the two ids differ, the plugin does not start.

## Permissions

`requires` controls which Tantalar capabilities the plugin can call. It does not limit what the plugin can do on the computer. A plugin has the same access to files and the network as Tantalar.
