---
title: Install a plugin package
sidebar:
  order: 1
---

Plugin packages use the `.tpk` extension. Download the exact release asset from its author. Check the compatible Tantalar version and [trust tier](/plugins/trust/) before installation.

1. Sign in as an administrator.
2. Open **Control → Extensions**.
3. Upload the local `.tpk` file.
4. Read the manifest, tier, digest and capabilities in the preview.
5. Confirm installation only if you trust the plugin author and package.

Unlisted packages require an explicit acknowledgement. Uploads expire after 15 minutes. A confirmation attempt consumes the upload token, including a failed attempt. Upload the file again if needed.

The default upload limit is 32 MiB. Upload one package at a time. An invalid signature rejects the package; removing that error by ignoring verification is not an installation option.

Use the plugin's actions to enable, disable, restart, roll back or uninstall it. Read service-impact information before confirming removal. Successful updates retain one previous version for rollback. Failed startup keeps the previous working version.

Every installed plugin runs with full access under the server's operating-system identity. The preview and signature do not restrict its running code.
