---
title: Downloads
description: Follow, pause, retry and remove downloads, and limit their speed and the space they use.
---

**Control → Acquisition → Downloads** shows what Tantalar is downloading and what it still looks for. If you have not connected anything yet, [set up downloads](/use/acquisition/) first.

## Follow a download

The **Queue** tab shows active downloads and files that still need an import.

[![The Downloads page, with the data of the last seven days above the queue](/screens/downloads.webp)](/screens/downloads.webp)

| **Status** | What it means |
| --- | --- |
| **Queued** | It waits for its turn, or a torrent has not found anyone who shares it yet. |
| **Waiting** | A Usenet download needs more free space. The row shows how much, and the download continues by itself after you free some. |
| **Downloading** | The **Progress** column shows the speed, the size and about how much time is left. |
| **Verifying**, **Repairing**, **Extracting** | Tantalar checks a Usenet download, repairs it and unpacks it. |
| **Paused** | You paused it. |
| **Awaiting import**, **Importing** | Tantalar adds the file to your library. |
| **Completed** | You added it with **Add Usenet job** or **Add Torrent job**, so it does not go into your library. The **Detail** column shows where the files are. |
| **Failed** | The **Detail** column gives the reason. |

Open **History** for finished, failed, cancelled and removed downloads. **Activity** shows the last change in your time zone, with the newest first. You can search and sort History separately from Queue. **Imported** in the **Import** column means that the file is in your library.

[![Download history with the latest activity first](/screens/download-history.webp)](/screens/download-history.webp)

## Change the start order

Select the **Queue** column to see the start order. Drag the numbered handle of a waiting download to its new place. You can also select the number to open the move menu. With the keyboard, focus the handle and use the arrow keys.

The built-in Usenet and torrent engines each have their own order. A move does not interrupt a running transfer or import. If another client controls the order, make the change in that client.

The **Codec** column shows the video format when available. Select a codec to filter the list.

## Pause, retry or remove

The pause button is in front of the title. The other buttons are at the end of each row. If you cannot see them, scroll the table sideways.

- The pause button stops a download that is running. Select it again to resume.
- **Retry** tries a failed download again.
- **Search** opens the list of releases, so that you can choose another one. If Tantalar then tells you to remove this download, do that first.
- **Remove** asks if you want to keep or delete the downloaded files. If you tick **Block this release**, Tantalar skips it for this title until you [allow it again](/use/titles/#choose-a-download-yourself). It can still take the same release from another indexer.

To change several downloads at once, tick their rows. **Retry**, **Resume**, **Pause** and **Remove** appear above the list, each only when it fits a ticked row. **Remove** then keeps the downloaded files. To delete them too, use **Remove** on each row.

If a release is broken, select the arrow beside **Remove** and choose **Delete and search again**. Tantalar deletes the files, blocks the release and starts the next best one, if there is one.

## Fix a failed download

If you saw **Dispatch failed** when you selected **Grab**, the download is not on this page, because it never started. [See what to check](/use/titles/#choose-a-download-yourself).

Failed downloads are also listed at the top of the page. **Acknowledge** takes one off that list. Its row stays in the queue.

The **Detail** column says what went wrong. If it asks for another release and the title is **Monitored**, Tantalar tries one by itself at its next search. To do that now, select the arrow beside **Remove** and choose **Delete and search again**. If it says how to fix the cause, do that, then select **Retry**. Three messages need more explanation:

| **Detail** says | What to do |
| --- | --- |
| **This download is a copy of a DVD or Blu-ray disc** | Choose **Delete and search again**. Tantalar does not replace this one by itself. |
| **Post-processing tools are unavailable** | [Check the tools](/use/acquisition/#check-that-repair-and-unpacking-work), then select **Retry**. |
| **Tantalar cannot write to …** | [Give Tantalar write access](/use/libraries/#check-folder-access) to the library folder, then select **Retry**. |

## See what is missing

The **Wanted** tab lists every monitored movie and episode that has no file. Every 15 minutes, Tantalar searches for up to 100 of those that are already released. To search now, tick the rows and select **Auto search**, which downloads the best release for each one. To choose for yourself, select **Search releases** on a row.

## Limit downloads

The **Settings** tab has separate limits for Usenet and torrents.

<div class="settings">

| Setting | At first | Effect |
| --- | --- | --- |
| **Simultaneous downloads** | 2 | More downloads wait as **Queued**. |
| **Minimum free space** | 0 GB | If the disk has less room than this, Usenet downloads wait and new torrents are refused. |
| **Maximum download size** | 0 GB, no limit | Tantalar refuses larger releases. |

</div>

Change a value, then select **Save Usenet** or **Save Torrents**.

At first, downloads share a disk with Tantalar's database, except on Unraid. Set **Minimum free space** to 20 GB, for example, so that they do not fill it. Tantalar checks the space for a torrent only when it starts, so leave extra room for a large one.

### Limit the speed

**Speed limits**, at the top of the **Settings** tab, has a field for each news server and one, **Torrent peers**, for all torrents together.

1. Enter the highest download speed in MB/s, such as 20 or 2.5. The line under the field shows the same speed in Mbit/s, the unit in which internet connections are sold.
2. Select **Save limits**.

The text beside the buttons changes from **Unsaved changes** to **Saved**. The limit applies at once, also to downloads that are running. Every field starts at 0, which means no limit. The lowest limit is 0.1 MB/s.

All connections and downloads of one news server share its limit. The limits do not slow what Tantalar [uploads to other people](/use/acquisition/#after-a-torrent-finishes).

## Check how much you downloaded

The chart at the top of the **Queue**, **History** and **Wanted** tabs shows the amount for each of the last **7 days** or **30 days**. **Live** shows the speed of the last 5 minutes. If your Usenet account has a monthly limit, select **30 days** and **Show table** to see the figures for each news server.
