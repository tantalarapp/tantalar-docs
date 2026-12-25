---
title: Plugin trust tiers
description: What Official, Community and Unlisted mean, and how to decide whether to install a plugin.
---

The trust tier tells you who checked a plugin. You see it in the preview before you install, and in the **Trust** column of **Control → Plugins**.

| Trust tier | Who checked it |
| --- | --- |
| Official | Tantalar made the plugin. It came with the server, or in a file that Tantalar signed. |
| Community | Someone else made it. Tantalar reviewed this exact version and signed it. The preview says **Reviewed by Tantalar**. |
| Unlisted | Nobody at Tantalar checked it. |

:::caution
No trust tier limits what a plugin can do. Every plugin can read and change everything that Tantalar can, including your media, your settings and the logins you saved in Tantalar.
:::

## Before you install an Unlisted plugin

- Find out who made it, and whether you can contact them.
- Read the source code, or ask someone you trust to read it.
- Download the file from the author's own page, even if somebody sent you a copy. If the author publishes a SHA-256 fingerprint, [compare it](#compare-the-fingerprint).

## Compare the fingerprint

A fingerprint is a long number that changes when the file changes. To see the fingerprint of your file, run one of these commands:

- **Mac:** `shasum -a 256 FILE.tpk`
- **Windows:** `Get-FileHash FILE.tpk` in PowerShell
- **Linux:** `sha256sum FILE.tpk`

If it differs from the one on the author's page, do not install the file.

## Signatures

A signature proves that a file has not changed since Tantalar signed it. Tantalar checks it when you install the plugin and each time the server starts. If a signed file has changed, Tantalar refuses it. No setting turns this check off.

A review covers one version. When the author releases a new one, it needs a new review before it can be Community.

If you think a plugin is harmful, disable it and [report it privately](/help/security/).
