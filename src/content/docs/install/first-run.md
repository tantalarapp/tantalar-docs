---
title: First run and onboarding
sidebar:
  order: 2
---

1. Open the address configured in your [Compose installation](/install/docker/).
2. Complete onboarding and create the administrator account.
3. Open Control to configure libraries and services.
4. Add a library with a path visible inside the container, such as `/media`.
5. Scan the library and check its results.
6. Open Media to browse available titles.

Host paths and container paths differ. A host folder must have a Compose bind mount before Tantalar can read it. Grant the container user the required file permissions.

For an existing configuration backup, choose **Import a configuration file** during onboarding. Create a temporary administrator to authorise the import. After restart, use an administrator account from the imported backup. Read [backup limits](/install/backups/) first.

Configure [acquisition](/use/acquisition/) only after you confirm the library destination. Add [other users](/use/users/) after the server setup works.
