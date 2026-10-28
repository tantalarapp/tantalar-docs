---
title: Official, Community and Unlisted
sidebar:
  order: 2
---

| Tier | What it means |
| --- | --- |
| Official | Tantalar publishes the plugin with an Official signing key. |
| Community | Tantalar reviewed the submitted package and signed its content digest with a Community key. |
| Unlisted | The package has no recognised review signature. It is not listed in the directory. |

Every plugin runs with full access under the server's operating-system identity. A review or signature is not a sandbox or a guarantee about the plugin's behaviour.

A review covers one exact content digest. Any changed content requires another signature. A new release needs a new review and listing entry.

A present but invalid signature rejects the package. Unknown signing keys also cause rejection. Packages cannot add their own trusted keys.

Prefer an identifiable author, public source and a clear release history. Inspect what the plugin requires before you install it. Report suspected vulnerabilities through the [security policy](/help/security/).
