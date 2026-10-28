---
title: Core concepts
sidebar:
  order: 1
---

## Two surfaces

**Media** is for browsing and playback. **Control** is for server administration, acquisition, libraries, jobs and extensions. Access depends on the signed-in user's permissions.

## Plugins and capabilities

Product modules run as plugins. A manifest declares capabilities that a plugin provides or requires. The host resolves those declarations before it starts the plugin.

Plugins run as separate processes, but they have full access under the server's operating-system identity. Process separation is not a security sandbox. Read [plugin trust tiers](/plugins/trust/).

## Events, jobs and logs

Events record activity. Correlation identifiers connect related actions, such as a release download and import. Jobs run scheduled work. Use Control to inspect job history and failures.

Server logs help diagnose startup and plugin failures. Remove credentials and personal paths before sharing logs.
