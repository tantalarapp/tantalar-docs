---
title: Set up downloads
description: Connect an indexer and a Usenet account or torrents, so that Tantalar can fetch movies and series.
---

Tantalar can find a movie or series, download it and add it to your library, without another download app. You need an indexer, a site that lists what you can download, and either a paid Usenet account or torrents.

If you already use qBittorrent or SABnzbd, [Tantalar can use them](/use/download-apps/) instead of its own downloader. This is experimental.

## Indexers

Create an account with an indexer first. Its account or API page shows an address and an API key, a code that lets Tantalar search it. A public torrent site needs no account: see [Search a torrent site with a site file](#search-a-torrent-site-with-a-site-file).

1. Open **Control → Acquisition → Indexers** and select **Add indexer**.
2. Enter a **Name** and choose the **Protocol** that the indexer lists: **Newznab (Usenet)** or **Torznab (torrent)**.
3. Enter the **Base URL**, such as `https://indexer.example.com` or `https://indexer.example.com/api`.
4. Enter the **API key**. Tantalar cannot search without one.
5. Select **Test connection** to check the address before saving. A 404 response means that the server could not find that address.
6. Select **Save indexer**, then **Test** on its row to record the search types it supports.

[![The Indexers page with three indexers and their Test and Edit buttons](/screens/indexers.webp)](/screens/indexers.webp)

If the test fails, the page shows why. If it works, you get the message **… is reachable**. To read it, select the [button with four small squares](/use/notifications/#read-your-messages) beside the play icon (**Back to Media**).

Select **Edit** on the indexer to change these settings. Open **Advanced settings** for categories and retention.

| Setting | What it does |
| --- | --- |
| **Priority** | Starts at 25. When two releases are equal in every other way, size included, Tantalar takes the one from the indexer with the lower number. Give the indexer that you prefer a number below 25. |
| **Documentation address** | Add a public link to the indexer's guide. Do not include an API key or other private information. |
| **Categories** | Limits searches to the category numbers that you enter, separated by commas. Empty uses the normal ones for movies and series. |
| **Retention (days)** | On each Usenet indexer, enter how many days your Usenet provider keeps files. Automatic searches then skip older releases. 0 means no limit. |
| **Automatic search** | Tantalar uses this indexer when it searches by itself. |
| **Interactive search** | Tantalar uses this indexer when you select **Search releases**. |

### Limit requests to an indexer

Tantalar sets no hourly or daily quota of its own. If your indexer gives you limits for your account, enter them here. Leave a limit at zero if you do not know it.

1. Select **Edit** beside the indexer.
2. Open **Account limits**.
3. Enter the **Search limit** and **Search period** from your account. One search can make several requests.
4. If the indexer limits download requests separately, enter the **Grab limit** and **Grab period**.
5. Select **Save indexer**.

:::caution[Check your account limits after an upgrade]
Older versions saved 20 automatic requests per hour and 400 per day by default. Tantalar removes each of these values on upgrade. It cannot tell if you entered the same number yourself. If your indexer has one of those limits, enter it under **Account limits** before you start automatic searches. Tantalar keeps other saved values. Set an old automatic limit to zero if your indexer does not require it.
:::

A grab requests an NZB or torrent file. The size of the download does not affect the count. Tantalar counts requests that you start and automatic requests. It cannot count requests that other apps make independently.

If Tantalar reaches a limit that you entered, the indexer status shows which limit caused the pause. The indexer can also refuse requests directly. If it gives a time to try again, Tantalar waits until then. Other indexers can continue.

Under **Automatic search options**, use **Check new uploads** on supported indexers. One check compares recent uploads with many titles. These checks have no fixed share of the requests. When a check is due, it can use the last available request. It still searches for individual titles, including older releases.

### Search a torrent site with a site file

Tantalar can search a public torrent site itself. You give it a **site file**, a small text file that says how to search that site and read its results. Tantalar includes no site files. Search only for content that you may download.

You need a file in the Cardigann format that ends in `.yml` and is at most 256 KB. Tantalar refuses a file for a site that needs an account. Add such a site as **Torznab (torrent)** through a program that supports it.

:::caution
These searches do not use your VPN. The site and your internet provider can see that your server contacted the site.
:::

1. Open **Control → Acquisition → Indexers** and select **Add indexer**.
2. Set **Protocol** to **Site file (torrent)**.
3. Under **Site file**, choose the file. Tantalar fills in the name and shows the settings of that site.
4. If the file lists more than one **Address**, select one.
5. Select **Save indexer**, then **Test** on its row.

To use a newer file, select **Edit** on the indexer and choose it under **Replace the site file**.

| Problem | What to do |
| --- | --- |
| The site asks for a browser check | Tantalar cannot pass it. Try another address or another site. |
| The test finds nothing, but the site has results | The site changed its pages. Get a newer file. |
| A download stays at 0% | Nobody shares the complete file now. Choose another release. |

## Usenet

A Usenet provider sells access to a news server, which holds the files. You get its host name, a sign-in and a maximum number of connections.

1. Open **Control → Acquisition → Usenet** and select **Add server**.
2. Enter the **Host**. Leave **TLS port** on 563, unless your provider gives another SSL port.
3. Enter the **Username** and **Password**, and repeat the password under **Confirm password**.
4. Set **Connections**, from 1 to 32, within your provider's limit. It starts at 4.
5. Select **Test connection**. When you see **Connected to …**, select **Save server**.

[![Usenet servers and the download app selector](/screens/usenet.webp)](/screens/usenet.webp)

Select **Test** on a server to check its saved settings. Select **Edit** to change or remove it. Sorting the list does not change the order for downloads.

You can add a second provider, for when the first one is missing part of a download or does not answer. Tantalar tries it last. To change the order, edit **Priority** under **Advanced settings**: the lowest number comes first.

To keep the password out of Tantalar, turn on **Read the password from an environment variable** under **Advanced settings**. Under **Environment variable**, enter a name that starts with `TANTALAR_SECRET_` and ends with a word of your own in capitals, such as `USENET_PASSWORD`. Select **Save server**. Then [set an environment variable](/install/manage/#set-an-environment-variable) with that name and the password as its value. After Tantalar starts again, check for **Environment variable** in the **Password** column.

### Check that repair and unpacking work

Many Usenet downloads are packed, and some arrive damaged. Tantalar repairs and unpacks them with two tools that it downloads when it first starts.

On the **Usenet** page, under **Downloader**, **Repair** and **Archive extraction** must show **Available**. If one does not, check the server's internet connection and [restart Tantalar](/install/manage/#restart-tantalar-and-read-its-log).

The same page shows the **Download root**, the folder for Usenet downloads. Its disk needs room for the packed and the unpacked copy. To use another folder, add the `downloadRoots` lines from [Move to a new computer or server](/install/backups/#move-to-a-new-computer-or-server) to the settings file.

## Torrents

:::caution
Everybody who shares a torrent can see your server's IP address. To hide it, [use a VPN](/install/vpn/) first.
:::

Torrents are on from the start. To stop them, turn off **Allow internet downloads** in **Control → Acquisition → Torrents**.

### Choose the folder for torrents

On Unraid, skip this section: the folder is `downloads/torrent` in your `data` share.

In Docker, or if your library is on a second disk, choose a folder on the library's disk. The library and the torrent folder can then share one file, so a movie takes up space only once. If the disk cannot do that, for example with exFAT, Tantalar makes a copy. Do this before your first torrent, because you cannot change the folder while a torrent uses it.

1. Make a folder called `torrents` on the library's disk, but not inside a folder that you added as a library. In Docker, put it beside your movie and series folders, such as `/srv/media/torrents` beside `/srv/media/movies`.
2. On the **Torrents** page, select **Set download root**.
3. Enter the full path, such as `D:\Torrents` or, [in Docker](/use/libraries/#enter-a-folder-path-in-docker), `/media/torrents`. Select **Save root**.

### After a torrent finishes

Tantalar adds the movie or episode to your library. It also keeps the file in the torrent folder and uploads it to other people until you turn torrents off. You cannot stop one torrent by itself. Do not delete the file there, or Tantalar downloads it again.

## Download from a link

You do not need an indexer if you already have a link to a download: a magnet link or the address of a torrent file for torrents, or the address of an NZB file for Usenet. A `.torrent` or `.nzb` file works too. Put it on the server and enter its full path in place of the link, such as `/media/Sintel.nzb` in Docker.

1. Open **Control → Acquisition → Torrents** and select **Add Torrent job**. For an NZB file, open **Usenet** and select **Add Usenet job**.
2. Enter a **Title** and the link, then select **Add to Downloads**.

Tantalar downloads the files but does not add them to your library. [Downloads](/use/downloads/#follow-a-download) shows where they are.

## Search and import

To try your setup, [search releases](/use/titles/#choose-a-download-yourself) for a movie.

Tantalar also searches by itself. Every 15 minutes, it looks for up to 100 monitored movies and episodes that have no file. It downloads the best release that fits the title's [quality profile](/use/quality/), renames it and adds it to Media.

If nothing downloads, check that:

- the title is **Monitored**. Titles from your own files [start unmonitored](/use/titles/#start-or-stop-monitoring-many-titles).
- the indexer passes its test and its **Automatic search** is on.
- **Search releases** shows an **Accepted** release. The others show why Tantalar rejected them.
