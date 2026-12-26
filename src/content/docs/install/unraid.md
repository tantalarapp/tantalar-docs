---
title: Install on Unraid
description: Run Tantalar on an Unraid server with Docker Compose.
---

You need Unraid 6.12 or later with Docker turned on, and a pool, such as a cache drive.

## 1. Prepare the folders

One share holds both downloads and libraries. That lets Tantalar add a finished download to your library without making a second copy.

1. In **Settings → Global Share Settings**, check that **Tunable (support Hard Links)** is **Yes**.
2. Find your pool's name under **Main → Pool Devices**. These steps use `cache`.
3. Open the Unraid terminal and check that the pool is there:

   ```sh
   mountpoint /mnt/cache
   ```

   If the answer is not `/mnt/cache is a mountpoint`, stop and fix the pool first.

4. Create the folder for Tantalar's database on the pool:

   ```sh
   mkdir -p /mnt/cache/appdata/tantalar/db
   chown 99:100 /mnt/cache/appdata/tantalar/db
   ```

5. Create a share called `data`, with folders for downloads and media:

   ```sh
   mkdir -p /mnt/user/data/downloads/usenet /mnt/user/data/downloads/torrent
   mkdir -p /mnt/user/data/library/movies /mnt/user/data/library/series
   chown -R 99:100 /mnt/user/data/downloads /mnt/user/data/library
   ```

6. In the **Shares** tab, select the `appdata` share. Set **Primary storage** to your pool and **Secondary storage** to **None**, so that Unraid does not move the database to the array. Then select **Apply**.

## 2. Add Tantalar

1. In the **Apps** tab, install **Compose Manager Plus**.
2. Open **Docker → Compose** and select **Add New Stack**. Name it `tantalar` and select **Create**. The editor opens.
3. On the **Compose** tab, replace the text with [compose.unraid.yml](/examples/compose.unraid.yml).
4. If your pool is not called `cache`, change `/mnt/cache` in both places.
5. On the **.env** tab, select **Create .env Template** and add this line, with the number from [the current version](/overview/releases/):

   ```sh
   TANTALAR_IMAGE_TAG=YOUR_VERSION
   ```

6. Select **Okay** to save. Then select the stack's icon and **Compose Up**, and **Compose Up** again in the window that opens.

Open `http://YOUR-SERVER:8790`, with your Unraid server's name or address, and [set up Tantalar](/install/first-run/). [Jellyfin apps](/use/jellyfin-clients/) connect to `http://YOUR-SERVER:8096`.

## 3. Choose your folders

Tantalar sees your `data` share as `/media`. When you [add a library](/use/libraries/), choose:

| On Unraid | In Tantalar |
| --- | --- |
| `/mnt/user/data/library/movies` | `/media/library/movies` |
| `/mnt/user/data/library/series` | `/media/library/series` |

Downloads go to `/media/downloads`. Docker makes the folder for the settings, `/mnt/user/appdata/tantalar/config`. Only the database needs the pool's path.

If your movies are in another share, select the stack's icon, then **Edit Stack**. Add the share to the `volumes` list on the **Compose** tab and select **Okay**. Then select the icon and **Compose Up** again:

```yaml
      - /mnt/user/Movies:/media/Movies
```

In Tantalar, this share is `/media/Movies`.

If downloads and libraries are in different shares, Tantalar copies each finished download, which takes more time and space.

## Back up

[Download a backup](/install/backups/#download-a-backup) in Tantalar. If it says that the database is too large, run this in the Unraid terminal instead:

```sh
docker exec tantalar tantalar-entrypoint backup
```

This copy appears in `/mnt/cache/appdata/tantalar/db/backups`. It does not hold your saved passwords, such as the one for your Usenet account. Those are in the hidden file `/mnt/cache/appdata/tantalar/db/.secrets.json`, if there is one. Copy both files to another device.

To restore the copy, put both files back in these folders. Then run this with your own file name and your version, written as on the **.env** tab:

```sh
docker stop tantalar
docker run --rm --volumes-from tantalar \
  ghcr.io/tantalarapp/tantalar:YOUR_VERSION restore /sqlite/backups/YOUR_FILE.db
docker start tantalar
```

## Update

If you use the optional [host update service](/install/update/#update-with-one-click), select **Update now** in Tantalar. Otherwise, use these steps.

1. Write down [the exact version that you have](/overview/releases/#see-which-version-you-have). In the Unraid terminal, run `docker exec tantalar tantalar-entrypoint backup`, and write down the file name that it prints. This copy is the way back.
2. Select the stack's icon, then **Edit Stack**. On the **.env** tab, change `TANTALAR_IMAGE_TAG` to [the new version](/overview/releases/) and select **Okay**.
3. Select the icon again, then **Update** or **Force Update**, whichever the menu shows. Select it again in the window that opens.

### Go back to the old version

1. [Restore the copy](#back-up) with the old version in the `docker run` command, but leave out the last line, `docker start tantalar`.
2. Change `TANTALAR_IMAGE_TAG` back to the old version, as in step 2 above.
3. Select the stack's icon, then **Compose Up**.

## If Tantalar does not start

Read the messages that appear after you select **Compose Up**. Then open the log of the `tantalar` container on the **Docker** page.

| Message | What to do |
| --- | --- |
| `bind source path does not exist` | The database folder is missing. Check the pool's name, then create the folder as in part 1. |
| `is on a memory file system` | The pool is not mounted, so the folder is only in memory. Start the pool, then create the folder again. |
| `Unraid user share` | The database path starts with `/mnt/user`. Use the pool's path, such as `/mnt/cache`. |
| `does not exist, but this database data does` | The database is not where Tantalar expects it, but it found another one. Check that the path is the one you used before. Tantalar has deleted nothing. |
