---
title: Packaging and SHA-256
sidebar:
  order: 3
---

A `.tpk` is a gzip-compressed tar archive. Put `manifest.json` at its root. Include built assets and runtime dependencies. Packaging does not run your build or install dependencies.

From the Tantalar source checkout root, install dependencies and build the workspace modules. Then use the package CLI:

```sh
pnpm install
pnpm typecheck
node scripts/plugin-package.mjs pack --dir ./prepared-plugin --out ./plugin.tpk
node scripts/plugin-package.mjs inspect --archive ./plugin.tpk
sha256sum ./plugin.tpk
```

Output files must not already exist. The CLI inspects the package without running plugin code. Keep release assets immutable.

## Two different digests

**Release asset SHA-256** hashes the whole `.tpk` file. Put this hash in the directory submission so automated checks can verify the download.

**Package content digest** is the canonical digest shown by `inspect`. It is used in the package signature. It differs from the release asset hash:

1. Exclude only the root `tantalar-signature.json`.
2. Hash the exact bytes of each regular file with SHA-256.
3. Create pairs of relative path and lowercase file hash.
4. Sort pairs by the UTF-8 bytes of each path.
5. Encode the array with `JSON.stringify`, without whitespace.
6. Hash those UTF-8 JSON bytes with SHA-256.

Archive order, directory entries and tar metadata do not affect the content digest. A changed file does.

## Archive rules

Use relative paths with forward slashes. Do not include links, devices, traversal paths or duplicate paths. Extraction discards executable permissions; use `node dist/plugin.js` as the installed entry.

Default limits include 32 MiB compressed input, 128 MiB total file content and 4,096 file or explicit directory entries. Inspect the final archive before submission.
