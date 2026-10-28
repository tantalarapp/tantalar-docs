---
title: Review, signing and submission
sidebar:
  order: 4
---

The plugin directory accepts Official and Community listings. Unlisted packages do not appear there. The directory links to the author's release asset; it does not host plugin files.

The directory submission service is not open yet. Its repository link and listing schema will appear here when it opens. Do not send packages by email as a substitute.

## Community eligibility

- Publish the source code.
- State the licence.
- Bundle no media content.
- Explain what the plugin does without hidden behaviour.

## Submission process

When submissions open:

1. Publish the package as an immutable release asset.
2. Prepare one listing file with the directory's schema.
3. Include source, licence, compatibility, version, asset URL and SHA-256.
4. Open a pull request to the directory repository.
5. Fix any automated pre-check failures.
6. Wait for review, **up to 4 weeks**.

Automated pre-checks validate the listing, download the asset, verify its SHA-256 and inspect the package. Passing checks do not mean review approval.

After review, the maintainer signs the approved content digest with the Community key. Publish the returned signed package or signature as instructed. The final release asset hash must match the listing. The listing records the reviewed version, digest facts, review date and signing key ID.

A new version needs another review and listing entry. Keep old reviewed assets available. The signing key stays with the reviewer; authors do not need it.

A Community signature says who reviewed the package. Every plugin still runs with full access.
