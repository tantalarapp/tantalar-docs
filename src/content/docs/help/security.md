---
title: Security
description: Keep your server safe, and report a security problem privately.
---

## Keep your server safe

- **Update.** Only the latest version of Tantalar gets security fixes. Control tells administrators when there is a new one, and [Update Tantalar](/install/update/) shows how to install it.
- **Do not open Tantalar's port to the internet.** To watch away from home, follow [Watch away from home](/use/remote-playback/).
- **Give each person their own account.** Make someone an administrator only if they help to run the server.
- **Keep keys private.** Anyone who has an API key can use what that key allows. Revoke the [API keys](/use/integrations/#revoke-a-key) and the [keys of AI agents](/mcp/setup/#remove-an-agent) that you no longer use.
- **Install only plugins you trust.** A plugin gets [the same access as Tantalar](/plugins/trust/).
- **Store backups safely.** A backup contains your saved logins and keys.

## Report a security problem

Report it privately, so that nobody can use it before it is fixed. Do not open a public issue or discussion.

1. Open [Report a vulnerability](https://github.com/tantalarapp/tantalar/security/advisories/new) on GitHub. Without a GitHub account, email [security@tantalar.app](mailto:security@tantalar.app).
2. Say what the problem is, what someone could do with it, and how to repeat it.
3. Add [your Tantalar version](/overview/releases/#see-which-version-you-have). Remove passwords and keys from any logs.

You get an answer within five working days. Tantalar aims to publish a fix within 90 days of confirming the problem.
