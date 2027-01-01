---
title: Use a download app
description: Connect SABnzbd, NZBGet, qBittorrent, Transmission or Deluge and import finished downloads.
---

Tantalar has its own Usenet and torrent downloaders. If you already use a download app, Tantalar can send new downloads there, show their progress and import the finished files. You choose this for Usenet and for torrents separately.

| App | For | Checked with |
|---|---|---|
| SABnzbd | Usenet | 4.5 to 5.2 |
| NZBGet | Usenet | 26.3 |
| qBittorrent | Torrents | 4.6 to 5.3 |
| Transmission | Torrents | 4.1. Version 4.0 or later is necessary |
| Deluge | Torrents | 2.2. Version 2 or later is necessary |

:::caution
These plugins are experimental. Tantalar's [VPN](/install/vpn/) does not cover these apps. Set up a VPN for the app itself if necessary.
:::

You still need [an indexer](/use/acquisition/#indexers) to search for releases.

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

For NZBGet, Deluge and Transmission, enable the web interface and check the folder for finished files.

## 3. Connect Tantalar

1. Open **Control → Acquisition → Usenet** or **Torrents**.
2. Next to **Download with**, select the button. It shows **Tantalar** at first. Then select the app in the menu.
3. Enter the **Address** where you open the app in a browser, for example `http://192.168.1.20:8080`. Use the final address. Tantalar refuses redirects to protect your sign-in details.
4. Enter the sign-in:
   - **SABnzbd:** the API key from **Config → General**. The NZB key is not sufficient.
   - **NZBGet:** the user name and password in **ControlUsername** and **ControlPassword**, under **Settings → Security**.
   - **qBittorrent** and **Transmission:** the user name and password of the web page. Leave both empty only if the app lets the Tantalar server in without a sign-in.
   - **Deluge:** the password of the Deluge web page. The web page must run, and not only the Deluge daemon.
5. Leave **Finished downloads folder** empty to use the folder that the app reports. Enter another folder only if the app saves these downloads somewhere else.
6. Select **Test connection**. This tests what you typed and saves nothing.
7. Select **Connect**. New downloads now go to the app.

The key or password stays on the server. It never returns to the browser.

In the app, you can recognise these downloads:

- SABnzbd, NZBGet and qBittorrent give them the category `tantalar`. Leave **Finished downloads folder** empty when saving to detect the current category folder. In qBittorrent, this requires automatic torrent management. Save again with the field empty after you change the folder.
- Transmission gives them a label that starts with `tantalar`. Do not remove the label, because Tantalar finds the download by it.
- SABnzbd, NZBGet and Deluge show a name that starts with `tantalar-`. The names of the files do not change.

You can connect more than one app. New downloads go only to the one that the button shows.

## 4. Try a download

[Search releases](/use/titles/#choose-a-download-yourself) for a movie and select **Grab**. The download appears in **Control → Acquisition → Downloads** and in the other app. When it finishes, Tantalar adds the movie to your library.

## What works differently

Downloads from the app are in **Downloads** with the others. You can pause, resume, retry and remove them there. The app sets their order and their speed limits, so change those in the app.

Tantalar imports a finished file into your library and leaves the original in the app. Torrents therefore continue to share.

Speed and usage figures in Tantalar exclude these apps.

## Go back to Tantalar’s own downloader

To use the built-in downloader again, select **Tantalar** in the same menu. Downloads that already started stay in the app, and Tantalar still imports them.

To forget the connection, select **Disconnect**. Tantalar refuses this while downloads from the app are still in the queue.

## Network and VPN

The app uses its own network connection. **The download VPN of Tantalar does not protect it.** To use a VPN, set it up for the app itself.

If the app is down, or its plugin is off, new downloads stop with the reason. Tantalar does not use the built-in downloader in its place.

## If it does not work

| You see | What to do |
|---|---|
| The app did not answer | Check the address and port, and that the app runs. In Docker, `localhost` is the Tantalar container itself: use the address of the host or the name of the other container |
| SABnzbd refused the API key | Copy the API key again, not the NZB key |
| SABnzbd refused the host name | Use the IP address, or add the name to **host_whitelist** under **Config → Special** |
| qBittorrent refused the sign-in | Correct the user name and password. After some wrong passwords, qBittorrent blocks the address for a time |
| NZBGet does not let this user control downloads | Use the user name in **ControlUsername**, and not the one in **AddUsername** |
| Transmission refused access | Add the address of the Tantalar server to `rpc-whitelist` in the settings of Transmission |
| Transmission refused the host name | Use the IP address, or add the name to `rpc-host-whitelist` |
| The web page of Deluge has no connection to the daemon | Start the Deluge daemon, and check it in Deluge under **Connection Manager** |
| qBittorrent or its proxy returns HTTP 401 | Check the proxy sign-in and the server domains under **Options → WebUI** |
| Tantalar cannot read the folder | Give both programs the same folder at the same path, and give Tantalar read access |
| Import failed: the files are not in the finished downloads folder | Select **Edit**, correct the folder, and then select **Retry** on the download. No restart is necessary |
| NZBGet can delete files when removing a failed download | Keep the history entry or move the files to a safe folder before you delete it. If you remove an active download and keep its files, NZBGet keeps a history entry. |
| SABnzbd or NZBGet cannot delete the files of a finished download | Remove the download without its files, and delete the files on the disk |

## Settings in `tantalar.yaml`

Earlier versions set up these apps in `tantalar.yaml`. Such a connection still works, and the page shows it. When you save the connection in Control, the saved settings replace the ones in the file. To disconnect an app that the file also sets up, remove it from the file first and restart Tantalar.
