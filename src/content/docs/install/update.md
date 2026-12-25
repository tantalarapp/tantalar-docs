---
title: Update Tantalar
description: Get a new version of Tantalar and keep your settings, accounts and library.
---

An update keeps your settings, accounts and library. Before you start:

1. Write down [the exact version that you have](/overview/releases/#see-which-version-you-have). You need it if you want to go back.
2. [Download a backup](/install/backups/#download-a-backup) and keep it on another device, in case the server itself breaks. If the button fails, use the steps for a [large database](/install/backups/#back-up-a-large-database). The steps below make another copy, which takes you back to the old version. With PostgreSQL, use [its own steps](/install/backups/#back-up-postgresql) instead, and keep that copy: it is also your way back.

## On a Mac, Windows or Linux computer

Run the same [install command](/install/) as the first time, or download the app again and install it. With the Mac download, quit Tantalar before you replace the app. Before the new version starts, Tantalar copies its database to the `before-update` folder inside [Tantalar's folder](/install/manage/#find-tantalars-files). It keeps only the copy from the last update.

## With Docker Compose

If you [stay on one version](/install/docker/#stay-on-one-version) or use PostgreSQL, first open `.env`, a hidden text file beside your Compose file. After `TANTALAR_IMAGE_TAG=`, enter [the new version](/overview/releases/). On Unraid, follow [its own steps](/install/unraid/#update).

:::caution
If you use PostgreSQL, look under `volumes:` in the `tantalar` service of your Compose file. If no line there ends in `:/data`, an update deletes your saved passwords and plugins. [Copy them out first](https://github.com/tantalarapp/tantalar/blob/main/docs/deploy.md#postgresql-mode).
:::

Run this in the folder with your Compose file. With PostgreSQL, leave out the first line.

```sh
docker compose exec tantalar tantalar-entrypoint backup
docker compose pull
docker compose up -d
```

The first line saves a copy of the database and prints its name. Write the name down too: this copy is the way back to the old version.

## With Docker, without a Compose file

```sh
docker exec tantalar tantalar-entrypoint backup
docker pull ghcr.io/tantalarapp/tantalar
docker stop tantalar
docker rm tantalar
```

The first line saves a copy of the database and prints its name. Write the name down: this copy is the way back to the old version.

Then run the same [`docker run` command](/install/docker/#start-it-without-a-compose-file) as before. Your data is in the volumes, so it stays.

Keep the names after `-v` from your first command, such as `tantalar-data`. With a different name, Tantalar starts empty.

## If the new version does not work

Look at the [log](/install/manage/#restart-tantalar-and-read-its-log) and [ask for help](/help/troubleshooting/#ask-for-help).

To go back, you need the old version and the copy of the database from before the update. The old version alone is not enough: it can refuse a database that the newer one has changed. Everything that you changed since the update is lost.

### On a Mac or Windows

1. Quit Tantalar.
2. Open [Tantalar's folder](/install/manage/#find-tantalars-files) and check that `before-update` holds a file called `tantalar.db`. If it does not, stop and ask for help.
3. In the `data` folder, delete each file whose name starts with `tantalar.db`.
4. Copy the files whose names start with `tantalar.db` from `before-update` to `data`.
5. Download the old version from the [releases page](https://github.com/tantalarapp/tantalar/releases) and install it.

On Linux without Docker, ask for help with this. The `before-update` folder has the copy there too.

### With Docker Compose

1. In your Compose file, change `ghcr.io/tantalarapp/tantalar` to `ghcr.io/tantalarapp/tantalar:OLD-VERSION`. If you have a version number in `.env`, change that instead.
2. Restore the copy with the name that you wrote down:

   ```sh
   docker compose stop tantalar
   docker compose run --rm tantalar restore /data/backups/YOUR_FILE.db
   docker compose up -d
   ```

With PostgreSQL, do step 1 and skip step 2. Then run the three commands under [Back up PostgreSQL](/install/backups/#back-up-postgresql) that start with `docker compose stop tantalar`. They restore your `tantalar.dump`. On Unraid, follow [its own steps](/install/unraid/#go-back-to-the-old-version).

### With Docker, without a Compose file

Run `docker stop tantalar` and `docker rm tantalar`. Then restore the copy with the old version:

```sh
docker run --rm -v tantalar-data:/data -v tantalar-config:/config \
  ghcr.io/tantalarapp/tantalar:OLD-VERSION restore /data/backups/YOUR_FILE.db
```

Start it with the same `docker run` command as before, with `:OLD-VERSION` at the end.
