---
title: Upgrades and configuration backups
sidebar:
  order: 4
---

## Export before an upgrade

Open **Control → System → Configuration and backups**. Choose **Export configuration file** to download a complete SQLite configuration backup. **Save configuration on server** writes the same format to the backup directory.

A backup includes the SQLite database, accounts, application configuration and saved credentials. It does not include media, plugin binaries or external services. Backup files contain unencrypted secrets. Keep an encrypted copy outside the server.

SQLite installs schedule a daily backup at **02:00 UTC** and retain seven automatic files by default. Change the directory, retention or schedule on the configuration page. The Jobs page shows run history and manual execution.

## Restore

1. Use the same Tantalar version that created the backup.
2. Select the file and choose **Validate and import**.
3. Read the validation result and staged import notice.
4. Restart the server to apply the import.
5. Sign in with an administrator from the imported backup.

**Cancel pending import** cancels a staged import before restart. Import revokes old sessions. Keep space for the imported database and safety copies. Media and plugin paths must exist on the destination.

Configuration import supports SQLite only. The current limits are 180 MiB for the database snapshot and 256 MiB for the configuration file. Host configuration overrides still take precedence.

For PostgreSQL, use PostgreSQL backup tooling for the database and separately preserve configuration, credentials and plugin files. The SQLite configuration export is not a PostgreSQL backup.

## Upgrade

First read the target release notes and create a restorable backup. From your existing Compose directory, select a published version:

```sh
export TANTALAR_IMAGE_TAG=YOUR_PUBLISHED_VERSION
docker compose config --quiet
docker compose pull
docker compose up -d
docker compose logs --tail=100 tantalar
```

Replace `YOUR_PUBLISHED_VERSION` with a real release tag. If you use the VPN override, include both `-f` arguments in every Compose command.

Database migrations run at startup and do not run backwards. A rollback requires the previous image and its matching pre-upgrade database backup. Test restore procedures before relying on them.
