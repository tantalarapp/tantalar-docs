---
title: Publish a plugin
description: Share your plugin yourself, and prepare for a review by Tantalar.
---

You can share a plugin today as a download. A public plugin directory, where Tantalar reviews and signs plugins, is not open yet.

## Share it yourself

1. Put the source code in a public repository and state its licence.
2. [Make the `.tpk` file](/develop/packaging/) and attach it to a release.
3. Publish its SHA-256 fingerprint beside it.
4. Say which version of Tantalar you tested it with, and what the plugin reads, changes and sends over the network.

People who install it see the trust tier **Unlisted**, and must confirm that they trust you.

Never replace a file that you have released. Release a new version instead.

## When the directory opens

Until then, do not email plugins to Tantalar for review.

A plugin qualifies for a review if:

- its source code is public
- it states a licence
- it contains no movies, series or other media
- it says plainly what it does.

You will open a pull request with the plugin's source, licence, download address and SHA-256 fingerprint. A person then reviews it, which takes up to four weeks.

If the plugin passes, Tantalar signs that exact version with its Community key, and you publish the signed file. People then see **Community** and **Reviewed by Tantalar**. Each new version needs its own review.

A review does not limit what the plugin can do. See [Plugin trust tiers](/plugins/trust/).
