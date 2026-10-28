---
title: Manifest and capabilities
sidebar:
  order: 2
---

The package root must contain `manifest.json`. Validate it with `validateManifest` from `@tantalar/contracts`.

```json
{
  "id": "org.example.weather",
  "version": "0.1.0",
  "protocolVersion": 1,
  "provides": ["org.example.capability.weather.current"],
  "requires": [],
  "subscriptions": [],
  "entry": { "command": "node dist/plugin.js" }
}
```

| Field | Meaning |
| --- | --- |
| `id` | Unique reverse-DNS identifier. Reserve `dev.tantalar.*` for Official packages. |
| `version` | Plugin version, independent from the app version. |
| `protocolVersion` | Host contract major. It must match the current host. |
| `provides` | Capabilities this plugin registers. |
| `requires` | Capabilities this plugin invokes. |
| `subscriptions` | Events the plugin subscribes to. |
| `entry` | Runtime command and optional arguments. |

`provides` must list at least one capability. A capability cannot appear in both `provides` and `requires`.

The host rejects protocol mismatches and unresolved capabilities before mounting. A missing or ambiguous provider prevents resolution. Capability declarations limit contract calls; they do not restrict operating-system access.

For uploads, keep script paths inside the package and use the Node interpreter. Absolute paths and traversal are rejected. Include the built script and all runtime dependencies.
