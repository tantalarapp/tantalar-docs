---
title: Update Tantalar
description: Get a new version of Tantalar and keep your settings, accounts and library.
---

An update keeps your settings, accounts and library. Tantalar looks for a new version once a day. When there is one, select **Update available** beside the **Overview** heading in Control to see the version and release notes. The menu shows an arrow beside **System**. Expand **System** to see it beside **Updates**. On other Control pages, a wide screen also shows **Update available** beside the logo. **Control → System → Updates** lists what changes.

[![The Updates page, with the installed version, the release history and the install history](/screens/updates.webp)](/screens/updates.webp)

## On a Mac, Windows or Linux computer

1. Open **Control → System → Updates**. To look for a new version at once, select **Check now**.
2. Select **Update now**. A window says that Tantalar stops for a short time. If people are watching or downloads are running, it says how many, because they stop too.
3. Select **Update now** in that window.

Tantalar downloads the new version and checks that it comes from Tantalar. You can use Tantalar during the download. Then Tantalar restarts, and the page opens again with the new version. **Install history** on the same page now lists it. **Release history** shows what changed in your version and older ones.

Before the new version starts, Tantalar copies its database to the `before-update` folder inside [Tantalar's folder](/install/manage/#find-tantalars-files). It keeps only the copy from the last update.

If the download is damaged or the disk has too little free space, nothing changes. The old version keeps running, and the page gives the reason. If the page says **The update takes longer than normal**, the new version has not started after 5 minutes. Follow the advice on the page, or see [If the new version does not work](#if-the-new-version-does-not-work).

### Update with a command instead

The page shows a reason and a command in place of the button when Tantalar cannot replace itself on this computer. You can also use the command at any time: run the same [install command](/install/) as the first time, or download the app again and install it. With the Mac download, quit Tantalar before you replace the app. Tantalar copies its database in the same way.

## With Docker Compose

Tantalar needs Docker 23 or later. If the download stops with `invalid tar header`, [update Docker](https://docs.docker.com/engine/install/) first. Your present version keeps running until then.

### Update with one click

If your administrator set up the optional update service on the Docker host, open **Control → System → Updates**. Select **Check now**. When a newer version with a signed Docker image is available, select **Update now**. The update starts immediately. The restart interrupts playback and downloads.

The host checks the download, stops Tantalar, backs up the database and starts the new version. The page refreshes after the restart. If the new version fails to start, the service tries to restore the previous image and database. If the service is offline or the update fails, check its log on the host.

### Set up the button once

The service requires Linux, Docker Compose and a separate SQLite folder. If your version predates the button, first update with the manual steps below. Back up the database before changing any mounts. **Do not point an existing installation at an empty folder.**

Follow the [host service setup instructions](https://github.com/tantalarapp/tantalar/blob/main/docs/deploy.md#one-click-updates-on-a-linux-compose-host). They explain how to protect the project folder, start the service and connect the container. Never give the Tantalar container access to the Docker socket.

The service keeps the previous Compose file and database in a private folder whose name starts with `backup.` in the project folder. Keep the backup until you have checked your library. The service pins the image to the exact version it installed. Use **Update now** for later releases.

### Update without the service

Use these steps for standard Compose installations, including PostgreSQL. On Unraid, follow [its own steps](/install/unraid/#update).

First write down [the exact version that you have](/overview/releases/#see-which-version-you-have). You need it if you want to go back.

If you [stay on one version](/install/docker/#stay-on-one-version) or use PostgreSQL, open `.env`, a hidden text file beside your Compose file. After `TANTALAR_IMAGE_TAG=`, enter [the new version](/overview/releases/).

:::caution
If you use PostgreSQL, look under `volumes:` in the `tantalar` service of your Compose file. If no line there ends in `:/data`, an update deletes your saved passwords and plugins. [Copy them out first](https://github.com/tantalarapp/tantalar/blob/main/docs/deploy.md#postgresql-mode).
:::

Run this in the folder with your Compose file. With PostgreSQL, leave out the first line and [save the database with its own tool](/install/backups/#back-up-postgresql) instead. Keep that file: it is your way back.

```sh
docker compose exec tantalar tantalar-entrypoint backup
docker compose pull
docker compose up -d
```

The first line saves a copy of the database and prints its name. Write the name down too: this copy is the way back to the old version.

## With Docker, without a Compose file

You need Docker 23 or later here too. If the `docker pull` line fails, do not run the lines after it.

First write down [the exact version that you have](/overview/releases/#see-which-version-you-have). You need it if you want to go back.

```sh
docker exec tantalar tantalar-entrypoint backup
docker pull ghcr.io/tantalarapp/tantalar
docker stop tantalar
docker rm tantalar
```

The first line saves a copy of the database and prints its name. Write the name down: this copy is the way back to the old version.

Then run the same [`docker run` command](/install/docker/#start-it-without-a-compose-file) as before. Your data is in the volumes, so it stays.

Keep the names after `-v` from your first command, such as `tantalar-data`. With a different name, Tantalar starts empty.

## Turn off the daily check

Once a day, Tantalar reads one public file from GitHub to see whether there is a new version. GitHub sees your server's IP address, and nothing about you, your library or your version. Nothing installs by itself. To stop the check, turn off **Check for updates every day** on the **Updates** page. **Check now** still works.

## If the new version does not work

Look at the [log](/install/manage/#restart-tantalar-and-read-its-log) and [ask for help](/help/troubleshooting/#ask-for-help). If the last lines of the log have the words `the update from Tantalar`, the version after them is the one that you had before the update. Write it down.

To go back, you need the old version and the copy of the database from before the update. The old version alone is not enough: it can refuse a database that the newer one has changed. Everything that you changed since the update is lost.

### On a Mac or Windows

1. Quit Tantalar.
2. Open [Tantalar's folder](/install/manage/#find-tantalars-files) and check that `before-update` holds a file called `tantalar.db`. If it does not, stop and ask for help.
3. Open the file `version` in `before-update` with a text editor. It names the version that the copy comes from, which is normally the one that you had before the update. If you had a newer one, the new version has not changed your database: skip steps 4 and 5.
4. In the `data` folder, delete each file whose name starts with `tantalar.db`.
5. Copy the files whose names start with `tantalar.db` from `before-update` to `data`.
6. Download the version that you had before the update from the [releases page](https://github.com/tantalarapp/tantalar/releases) and install it.

### On Linux

These commands are for an install as your normal user. If you installed Tantalar as root, write `/var/lib/tantalar` in place of `~/.local/share/tantalar` and leave out `--user`. Write `sudo` before the commands of steps 1 and 2 and before `TANTALAR_DOWNLOAD_URL`. For step 3, run `sudo -u tantalar sh` first, then the two lines, then `exit`.

1. Stop Tantalar:

   ```sh
   systemctl --user stop tantalar
   ```

2. See which version the copy comes from. It is normally the version that you had before the update. If you had a newer one, skip step 3.

   ```sh
   cat ~/.local/share/tantalar/before-update/version
   ```

3. Put the copy back. The second line changes nothing if there is no copy.

   ```sh
   cd ~/.local/share/tantalar/data
   test -f ../before-update/tantalar.db && rm -f tantalar.db tantalar.db-* && cp ../before-update/tantalar.db* .
   ```

4. Install the version that you had before the update, with its number in place of `OLD-VERSION`:

   ```sh
   curl -fsSL https://tantalar.app/install.sh | TANTALAR_DOWNLOAD_URL=https://github.com/tantalarapp/tantalar/releases/download/vOLD-VERSION sh
   ```

   The command starts Tantalar and shows its address.

### With Docker Compose

If the host service installed the update, look at your version in **Control → System → Updates** first. If the service already restored the previous version, check your library before you do anything else. If recovery stopped, keep the backup folder and [ask for help](/help/troubleshooting/#ask-for-help). The commands below use the backup from a manual update.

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
