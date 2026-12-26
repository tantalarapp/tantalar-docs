---
title: Install a plugin
description: Add a plugin from a file, then update, disable or remove it.
---

You install a plugin from a `.tpk` file, which you download from the plugin's author.

:::caution
A plugin gets the same access as Tantalar: your files, your settings and the logins you saved in it. Install it only if you trust its author. Read [Plugin trust tiers](/plugins/trust/).
:::

## Install

1. Sign in as an administrator and open **Control → Plugins**.
2. Select **Import plugin**.
3. Under **Plugin package**, choose the `.tpk` file. It can be up to 32 MB.
4. Select **Preview**. Tantalar reads the file but does not run it. You have 15 minutes to finish. After that, select **Preview** again.
5. Check the plugin's name, version and trust tier. For an **Unlisted** plugin, also [compare the file's fingerprint](/plugins/trust/#compare-the-fingerprint), if its author publishes one. The **Digest** in the preview is a different number.
6. If the plugin is **Unlisted**, tick **I trust this plugin's author and accept full access**.
7. Select **Install**.

The plugin appears in the list as **Healthy**.

## Update

1. Select **More → Update** beside the plugin.
2. Choose the new `.tpk` file and select **Preview**.
3. If the plugin is Unlisted, tick the box again. Then select **Install**.

If the new version does not start, Tantalar keeps the old one running.

Tantalar also keeps the version you had before. To go back to it, select **More → Roll back**.

## Disable or uninstall

- **More → Disable** stops the plugin and keeps its files. **More → Enable** starts it again.
- **More → Uninstall** removes the plugin's files, including the version kept for rolling back. You cannot undo this. To use the plugin again, install it from its file.

If other plugins need this one, Tantalar names them before you confirm.

## If the install fails

| Message | What to do |
| --- | --- |
| `This package is already installed` | You have this exact version. There is nothing to do. |
| `Install token is invalid or expired` | You waited longer than 15 minutes. Select **Preview** again. |
| `Request body is too large` | The file is larger than 32 MB. Ask the plugin's author for a smaller one. |
| `archive rejected` | The file is damaged or is not a plugin package. Download it again from the author. |
| `Plugin installer is busy` | Another install is running. Wait for it, then try again. |
| `protocolVersion must be` | The plugin was made for a different version of Tantalar. Ask its author for a new one. |
| `invalid Ed25519 signature` or `signature digest mismatch` | Someone changed the file after it was signed. Do not use it. Download it again from the author. |
| `Plugin mount failed` | The plugin could not start. Send the full message to its author. |
