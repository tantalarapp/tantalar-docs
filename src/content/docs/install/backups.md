---
title: Backups
description: Save your settings, accounts and watch history, and restore them.
---

Every day, Tantalar saves your settings, accounts, library records and watch history to a file. These copies stay on the same server, so download one from time to time and keep it somewhere else.

:::caution
Backup files are not encrypted. They hold your saved passwords and API keys, for example the password of your Usenet account. Store them where only you can read them.
:::

A backup does not contain your movies and series, your downloads, or plugins that you installed yourself. After a restore on a new server, install those plugins again. A backup also leaves out two parts of the [settings file](/install/manage/#change-the-settings-file), `flows` and `remote`. If you edited them, keep a copy of that file too.

## Download a backup

1. Open **Control → System → Configuration and backups**.
2. Select **Export configuration file**.

Your browser downloads your backup, a file such as `tantalar-configuration-2026-12-25.json`. **Save configuration on server** writes it to the backup folder instead.

## Change the automatic backups

Set these on the same page, then select **Save backup settings**.

<div class="settings">

| Setting | Default | What it does |
|---|---|---|
| **Enable automatic backups** | On | Makes the scheduled copies. |
| **Schedule (UTC)** | `daily 02:00` | Use `daily` and a time in UTC, or an interval such as `every 24h`. If Tantalar is off then, it makes the copy when it starts again. |
| **Backup directory** | `backups` in Tantalar's data folder (`/data/backups` in Docker, `/sqlite/backups` on Unraid) | In Docker, choose a folder that your Compose file mounts. Files elsewhere are lost when the container is recreated. |
| **Automatic backups to retain** | 7 | Keeps this many automatic copies and deletes older ones. `0` keeps them all. Copies that you make yourself stay until you delete them. |

</div>

## Restore a backup

:::caution
A restore replaces the current settings, accounts and saved passwords. Changes since the backup are lost, and every browser and Jellyfin app must sign in again.
:::

1. Make sure that the server runs the Tantalar version that made the backup. Tantalar refuses a file from a version that stores its data in another way. It then says **Configuration database schema differs** and changes nothing.
2. On **Configuration and backups**, choose the file under **Configuration file**.
3. Select **Validate and import**, then confirm.
4. When you see **Restart required**, [restart Tantalar](/install/manage/#restart-tantalar-and-read-its-log). To stop the restore instead, select **Cancel pending import** first.
5. Sign in with an administrator account from the backup.

To use a file that is already in the backup folder, select **Show server backup restore**, enter its full path, such as `/data/backups/YOUR_FILE.json` in Docker, and select **Validate and restore**.

Before a restore, Tantalar saves the current state as a file that starts with `configuration-safety-`. To go back, restore that file with **Show server backup restore** too. It is in the `data` folder inside [Tantalar's folder](/install/manage/#find-tantalars-files). In Docker, it is in `/data` (`/sqlite` on Unraid), and `docker compose exec tantalar ls -lt /data` lists the newest files first. The file holds your saved passwords and stays there until you delete it.

### If your backup is from an older version

On a computer that does not have Tantalar yet, install that version, restore the backup, then [update Tantalar](/install/update/). Do not install it over a newer version, because it cannot open the newer database.

The backup does not say which version made it, but its name has the date. On the [releases page](https://github.com/tantalarapp/tantalar/releases), look for the newest version before that date. If you were still on an older version then, use that one.

- **Mac and Windows:** open the old version on that page and download `Tantalar-mac.dmg` or `Tantalar-windows.exe`.
- **Docker:** [choose the version yourself](/install/docker/#stay-on-one-version).
- **Linux without Docker:** use the command in step 4 of [the Linux steps](/install/update/#on-linux), with that version in place of `OLD-VERSION`. The title of a release has a space before `alpha`: [write a hyphen there](/overview/releases/#see-which-version-you-have).

### Move to a new computer or server

1. [Update Tantalar](/install/update/) on the old one, then [download a backup](#download-a-backup).
2. Copy your movie and series folders to the new one, unless you move their disk.
3. [Install Tantalar](/install/) there and [restore the backup on its first screen](/install/first-run/#restore-from-a-backup-instead).
4. If your folders have another path now, [change the folder of each library](/use/libraries/#change-or-remove-a-library).

If you use downloads, also check their folder. The **Usenet** and **Torrents** pages in **Control → Acquisition** show it, and downloads fail if it does not exist on the new server.

- **Torrents:** Select **Set download root**, enter a folder that exists and select **Save root**. If the page says **Torrent downloader is not loaded**, the [log](/install/manage/#restart-tantalar-and-read-its-log) names a folder that does not exist: create it and restart Tantalar first.
- **Usenet:** Add these lines under `set:` in the [settings file](/install/manage/#change-the-settings-file), with the folder that you want, and restart Tantalar:

  ```yaml
      dev.tantalar.plugin.usenet-native:
        config:
          downloadRoots: ['/var/lib/tantalar/data/downloads/usenet']
  ```

## Back up a large database

Above 180 MiB, the buttons and the automatic backup fail with the message **Database exceeds the 180 MiB configuration-file limit.** Copy the database itself instead.

### With Docker Compose

Run these commands in the folder with your Compose file. On Unraid, follow [its own steps](/install/unraid/#back-up).

```sh
docker compose exec tantalar tantalar-entrypoint backup
docker compose cp tantalar:/data/backups/. ./tantalar-backups
docker compose cp tantalar:/data/.secrets.json ./tantalar-secrets.json
```

The first command writes a `.db` file and prints its name. The others copy the backup folder and your saved passwords. If Docker cannot find `.secrets.json`, there is nothing to copy.

To restore on the same server:

```sh
docker compose stop tantalar
docker compose run --rm tantalar restore /data/backups/YOUR_FILE.db
docker compose up -d
```

Without a Compose file, restore with [these commands](/install/update/#with-docker-without-a-compose-file-1), but leave out `:OLD-VERSION`.

On a new server, [start Tantalar](/install/docker/) there first and copy both files into it:

```sh
docker compose cp tantalar-backups/YOUR_FILE.db tantalar:/data/YOUR_FILE.db
docker compose cp tantalar-secrets.json tantalar:/data/.secrets.json
```

Then run the three commands above, with `/data/YOUR_FILE.db` in the second one.

### On a Mac, Windows or Linux computer

Quit Tantalar from its icon. On Linux, run `systemctl --user stop tantalar`, or `sudo systemctl stop tantalar` if you installed it as root. Then copy `tantalar.db` and the hidden file `.secrets.json`, if there is one, from the `data` folder inside [Tantalar's folder](/install/manage/#find-tantalars-files). To restore, stop Tantalar again. Move each file whose name starts with `tantalar.db` out of the `data` folder, then put both files back. If you installed as root, then run `sudo chown -R tantalar: /var/lib/tantalar`, so that Tantalar can read them.

## Back up PostgreSQL

With PostgreSQL, the backup buttons are disabled and no automatic backups run. Save the database with PostgreSQL's own tool, from the folder with your Compose file:

```sh
docker compose exec -T db pg_dump -U tantalar -Fc tantalar > tantalar.dump
docker compose cp tantalar:/data/.secrets.json ./tantalar-secrets.json
```

If the first command shows an error, `tantalar.dump` is not a usable backup. The second command copies your saved passwords. If Docker cannot find the file, there is nothing to copy.

To restore on a new server, first start Tantalar there and copy the passwords into it:

```sh
docker compose cp tantalar-secrets.json tantalar:/data/.secrets.json
```

Then restore the database. On the same server, you need only these commands:

```sh
docker compose stop tantalar
docker compose exec -T db pg_restore -U tantalar -d postgres --clean --create --exit-on-error < tantalar.dump
docker compose up -d
```

The second line replaces the present database with the one in `tantalar.dump`. If the file is missing or empty, the line stops and changes nothing.
