---
title: Package a plugin
description: Turn your plugin folder into a .tpk file, check it and install it on a test server.
---

People install a plugin from one `.tpk` file. The packaging tool in Tantalar's source code makes it from your plugin folder.

These steps use the `weather-package` folder from [Build a plugin](/develop/sdk/). Run them from the `tantalar` folder.

## Make the package

1. Pack the folder:

   ```sh
   node scripts/plugin-package.mjs pack --dir ./weather-package --out ./weather.tpk
   ```

   The tool does not overwrite a file. Delete an old `weather.tpk` first.

2. Look at the result:

   ```sh
   node scripts/plugin-package.mjs inspect --archive ./weather.tpk
   ```

   Check the version, the capabilities and `fileCount`. `tier` is `unlisted`, because nobody has signed the package.

3. Use a test server, a second copy of Tantalar that holds nothing you want to keep, because a faulty plugin can change or delete your data. You can [run one with Docker](/install/docker/). There, open **Control → Plugins → Import plugin** and [install the file](/plugins/install/).

To publish a change, raise `version` in `plugins/weather/src/plugin.ts` and in `weather-package/manifest.json` to the same number. The one in `package.json` does not matter. Then bundle again and pack again.

## Limits

| What | Limit |
| --- | --- |
| `.tpk` file | 32 MiB |
| All files, unpacked | 128 MiB |
| One file, unpacked | 32 MiB |
| Files and folders | 4,096 |
| Length of a path | 240 bytes |

The tool refuses folders that contain links. A `node_modules` folder made by pnpm is full of them, so bundle your dependencies into your script instead.

## The two fingerprints

A package has two SHA-256 fingerprints, which people use to check that a file has not changed. They are different numbers.

- **The file's fingerprint** covers the `.tpk` file itself. Publish it beside your download, so people can check what they received. To get it, run `sha256sum ./weather.tpk`. On a Mac, run `shasum -a 256 ./weather.tpk`.
- **The content digest** covers the files inside. `inspect` prints it as `digest`, and Tantalar shows its first 16 characters in the install preview. It depends only on the paths and contents of the files. A signature covers this one.
