---
title: First setup
description: Create your account, add your media folders and play your first movie.
---

The first time you open Tantalar, it asks for an account, your media folders and a few choices. You can skip appearance, libraries, downloads and metadata, and set them later.

:::caution
The first person to open the address creates the administrator account. Create yours before anybody else can reach the server.
:::

## Set up Tantalar

1. Open the address from your [install](/install/) in a browser. It ends in `:8790` unless you changed the port.
2. Enter a username and a password of at least 8 characters, then select **Create account**.
3. On **Account**, select **Continue**.
4. On **Appearance**, select a theme and then **Continue**, or select **Skip for now**.
5. On **How you watch**, select **Tantalar in this browser**, then **Continue**. You can [add a Jellyfin app](/use/jellyfin-clients/), for example on your TV, later. **Another app** is for people who never watch in the browser. It hides Media, the part of Tantalar where you browse and watch.
6. On **Libraries**, [add your folders](#add-a-folder-during-setup). Then select **Check and continue**.
7. On **Downloads**, keep **Not now** if you only want to play files that you already have, and select **Continue**. You can add [downloads](/use/acquisition/) later.
8. On **Metadata**, keep **Built-in (recommended)** and select **Continue**. Titles, posters and descriptions come from TMDB, a public movie and TV database.
9. On **Review**, check your choices and select **Finish setup**. Control opens, the part where you manage the server.
10. Select the play icon (**Back to Media**) at the top right. Then select **Play** on a movie.

## Add a folder during setup

A whole drive, such as `D:\`, does not work. If your movies are directly on the drive, first make a folder there, such as `D:\Movies`, and move them into it.

1. On **Libraries**, select **Add library**.
2. Select **Folder**, open the folder that holds your movies and select **Use this folder**. On a Mac, Windows or Linux computer, the list starts with your home folder and other drives. For a folder that is not in the list, type its path. On Windows, the list then says **No folder here matches**, but you can still save. In Docker, your media is under `/media`.
3. Check the **Library name**. On Windows, Tantalar fills in the whole path, so type a shorter name, such as `Movies`. Then choose the **Media type**: **Movies**, **Series** or **Mixed media**.
4. Select **Save library**.

Tantalar checks the folder and scans it. The row then shows a count, such as **4 files · 4 new**. Add your series the same way.

[![The Libraries step of the first setup, with a folder of movies that is ready and a folder of series that Tantalar scans](/screens/setup-libraries.webp)](/screens/setup-libraries.webp)

If Tantalar says that the folder does not exist, check the path. In Docker, a folder has [another path than on your server](/use/libraries/#enter-a-folder-path-in-docker). If Tantalar cannot read the folder on Linux, [give it access](/install/#linux).

## Watch in another app

If you chose **Another app** in step 5, connect a [Jellyfin app](/use/jellyfin-clients/) or an [Emby app](/use/emby-clients/) next. To show Media in the browser later, open **Control → Playback** and turn on **Tantalar Media**.

## Stop, or change your answers later

**Save and exit** keeps your answers. The next time you open Tantalar, setup continues.

After you finish, select **Setup** at the top of Control to change your answers. Choose a step from the list on the left. On a phone, use **Back** and **Continue**. Make your change, select **Continue**, then **Save and exit**.

## Restore from a backup instead

Use this when you move Tantalar to a new server. If the old server still works, [update it](/install/update/) and make a new [backup](/install/backups/), because both servers need the same Tantalar version. If the old server no longer works, first install [the version that made your backup](/install/backups/#if-your-backup-is-from-an-older-version) on the new one.

1. On the first screen, select **Restore from a backup instead**.
2. Create a temporary account and select **Create account and continue**. The backup replaces it.
3. Under **Backup file**, choose your file. Select **Check and restore**, then confirm.
4. When you see **Restart required**, [restart Tantalar](/install/manage/#restart-tantalar-and-read-its-log).
5. Sign in with an administrator account from the backup.
