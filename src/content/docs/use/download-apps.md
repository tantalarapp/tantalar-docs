---
title: Use qBittorrent or SABnzbd
description: Let Tantalar hand its downloads to qBittorrent or SABnzbd. This is experimental.
---

Tantalar has its own downloader, so you do not need another download app. If you already use qBittorrent or SABnzbd, Tantalar can hand its downloads to them and add the finished files to your library.

:::caution
This is experimental. Tantalar has no screen to set it up or test it, and its messages rarely say what went wrong. Tantalar's own [VPN](/install/vpn/) does not cover these apps, so protect them with a VPN of their own.
:::

qBittorrent takes over torrents, and SABnzbd takes over Usenet. You can connect one of them or both. You still need [an indexer](/use/acquisition/#indexers) in Tantalar.

## 1. Share the download folder

Tantalar must find each finished file at the same path where the other app saved it.

**In Docker:**

1. In your Compose file, give the other app the same media line as the `tantalar` service, such as `- /srv/media:/media`. If you connect both apps, both need that line.
2. Run `docker compose up -d`.
3. Beside your movie folder, not inside it, make a folder for the downloads, such as `/srv/media/app-downloads`. In the steps below, use its path in Docker, `/media/app-downloads`.

This way, each movie takes up space only once. If Tantalar runs [as your own user](/install/docker/#run-tantalar-as-your-own-user), the other app must run as that user too, or Tantalar makes a copy.

If you keep the app's own download line instead, such as `- /srv/downloads:/downloads`, give that line to the `tantalar` service too and run `docker compose up -d`. In the steps below, use the path after the colon, here `/downloads`. Each movie then takes up space twice until you delete the download.

**Without Docker:** choose one folder outside your library folders and use its normal path, such as `/srv/downloads` or `D:\Downloads`. The account that runs Tantalar must be able to read it.

## 2. Prepare the other app

In **qBittorrent**:

1. Open **Tools → Options → Downloads** and set **Default Save Path** to the download folder. In the desktop program on a Mac or Linux, **Options** is called **Preferences**.
2. Open the **WebUI** tab. In the desktop program, turn on **Web User Interface (Remote control)**.
3. Set a **Username** and a **Password** of your own. The temporary password from qBittorrent's log does not last.
4. Select **Save**, or **OK** in the desktop program.

In **SABnzbd**:

1. Open **Config → Folders**, set **Completed Download Folder** to the download folder and select **Save Changes**.
2. Open **Config → General** and copy the **API Key**. With the **NZB Key**, downloads stay at **Queued**.
3. If SABnzbd is in the same Compose file as Tantalar, open **Config → Special**. Add a comma and the name of its service, such as `sabnzbd`, to **host_whitelist**, and select **Save Changes**.

## 3. Connect Tantalar

1. Open **Control → Acquisition → Downloads** and wait until nothing is still downloading. A download that runs during the change gets stuck.
2. Open the settings file as shown in [Change the settings file](/install/manage/#change-the-settings-file). Under `plugins:`, find the line `set:` and paste these lines directly below it. Leave out the part of an app that you do not use.

   ```yaml
       dev.tantalar.plugin.qbittorrent:
         enabled: true
         manifestPath: plugins/qbittorrent/manifest.json
         config:
           baseUrl: http://qbittorrent:8080
           username: 'YOUR-USERNAME'
           password: 'YOUR-PASSWORD'
       dev.tantalar.plugin.sabnzbd:
         enabled: true
         manifestPath: plugins/sabnzbd/manifest.json
         config:
           baseUrl: http://sabnzbd:8080
           apiKey: 'YOUR-API-KEY'
       dev.tantalar.plugin.library:
         config:
           sourceRoots:
             - /media/app-downloads
   ```

3. Change these values:
   - **`baseUrl`:** the address at which you open the other app, such as `http://192.168.1.20:8080`. If the app is in the same Compose file as Tantalar, write `http://`, the name of its service, a colon and a port, as in the example. The port is the number after the colon in the app's `ports:` line. If both run on one computer without Docker, use `http://127.0.0.1:` and the port. qBittorrent shows its **Port** on the **WebUI** tab.
   - **`username`, `password` and `apiKey`:** keep the single quotes. If the password contains a single quote, type it twice.
   - **`sourceRoots`:** the download folder. It must exist, and it cannot be a whole drive such as `D:\`.
4. Save the file and restart Tantalar, as that page shows. The file and your [backups](/install/backups/) now hold the password and the key, so do not share them.
5. Open **Control → Plugins**. The list now has **qBittorrent (experimental)**, **SABnzbd (experimental)** or both.
6. Turn off Tantalar's own downloader, or it takes every download. For qBittorrent, find **Native Torrent** and select **More → Disable**, then **Disable plugin**. For SABnzbd, do the same with **Native Usenet**.

## 4. Try a download

[Search releases](/use/titles/#choose-a-download-yourself) for a movie and select **Grab**. The download appears in **Control → Acquisition → Downloads** and in the other app. When it finishes, Tantalar adds the movie to your library.

| You see | What to do |
| --- | --- |
| **Dispatch failed** | Check that the other app runs, then check the address and the password or key. For SABnzbd, also check **host_whitelist**. Then select **Grab** again. |
| **Import failed** | The download folder in `sourceRoots` or in the other app is wrong. If you correct `sourceRoots`, restart Tantalar and select **Retry** on the download. If you correct the other app, select **Remove**, then **Keep downloaded files**, and grab the movie again. |
| Tantalar does not open after the restart | The settings file has a mistake. The [log](/install/manage/#restart-tantalar-and-read-its-log) names the line. It can also show your password, so do not share it. |
| **Blocked** on the **Overview** page | Tantalar cannot find the folder in `sourceRoots`. Check the path and step 1, then restart Tantalar. |
| **Needs attention**, because a downloader is unavailable | Nothing. **Overview** and **Health** always say this while Tantalar's own downloader is off. |

## What works differently

- Set news servers, speed limits and seeding limits in the other app. Tantalar's **Usenet** and **Torrents** pages control only its own downloader.
- **Speed**, **Today** and **Last 7 days** at the top of **Downloads** leave these apps out.
- If one of their downloads fails, [flows](/use/flows/) and [webhooks](/use/integrations/#send-events-to-another-program) do not hear about it.
- After the import, qBittorrent keeps sharing the torrent, and SABnzbd leaves the file in the download folder. Delete them in the other app or its folder when you no longer need them. The movie in your library stays.

## Go back to Tantalar's own downloader

1. Open **Control → Plugins**, find **Native Torrent** or **Native Usenet** and select **More → Enable**. New downloads go to it at once.
2. Wait until nothing in **Downloads** is still downloading. The other app still finishes what it started.
3. In the settings file, delete the lines that you pasted. Then restart Tantalar.
