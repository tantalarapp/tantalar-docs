---
title: Find and manage titles
description: Find movies and series, choose what Tantalar downloads, and correct their details.
---

A managed title is a movie or series that Tantalar keeps track of. Your own files become managed titles when Tantalar [matches](/use/matching/) them. Add the ones that you do not have yet in Discover.

**Monitored** means that Tantalar looks for a title by itself and downloads it. For that, you must have set up [an indexer and a download service](/use/acquisition/).

## Add a movie or series

1. Open **Control → Media → Discover**.
2. Pick a suggestion, or enter a name under **Title** and select **Search**.
3. Select **Add** on the right result.
4. Choose the **Destination library**, the folder that new files go to. Tantalar lists only [libraries that it can write to](/use/libraries/#check-folder-access).
5. Choose a **Quality profile**. Movies start on **UHD — prefer 2160p** and series on **HD — prefer 1080p**. See [quality](/use/quality/) for what each one accepts.
6. For a movie, leave **Minimum availability** on **Released**, so that Tantalar waits until the movie is out before it searches.
7. To limit the languages, enter them under **Languages**, separated by commas. Write each one as your indexer names it, such as `English` or `German`. Tantalar still accepts a release if the indexer does not give its language.
8. Under **Monitor**, choose what Tantalar searches for by itself. Movies start on **Monitored**. For a series, **All episodes** and **Missing episodes** search for every episode that you do not have. **Future episodes** searches only for those that come out from today on, and **None** for nothing.
9. Select how to start:
   - **Add & auto search** looks for the best download now.
   - **Add & search manually** opens a list so that you can choose.
   - **Add only** starts nothing now. Tantalar still searches for monitored titles every 15 minutes. To prevent that, choose **Unmonitored** or **None** under **Monitor**.

A suggestion that you added stays in its place and says **Added**. Select **Undo** on it to remove the title again. This also cancels and deletes downloads for that title that have not reached a library. Files in your libraries stay on disk.

## Check for missing files

Open **Control → Media → Managed titles**. The **Missing** column and the cards use the same tags.

- **Yes** means a released movie or an aired episode has no file.
- **No** means Tantalar found no missing file for the movie or the regular episodes that have aired.

If Tantalar cannot tell, it shows neither tag. Specials have a separate filter. Open the title for the counts.

On cards that show genres and tags, the tags start on a separate line. Select the number beside the genres to show the rest.

## Choose a download yourself

A release is one download that an indexer offers.

1. Open **Control → Media → Managed titles** and select **Search releases** on the title. For a series, choose the episode, such as **S01E02**, in the menu above the list.
2. Compare the size, quality and source. **Accepted · Best match** marks the one that fits the quality profile best.
3. Select **Grab**, then follow it in [Downloads](/use/downloads/).

[![The releases for a movie. One says Accepted, Best match. The others say Rejected, with the reason](/screens/releases.webp)](/screens/releases.webp)

A **Rejected** release shows the reason, for example **Quality below the profile minimum**. If you want it anyway, select **Override**, read the reasons and select **Download anyway**. Some rejections have no **Override** button, for example a release that is no better than your current file.

Tantalar replaces a file only with one of a higher resolution. To swap a bad file for another release of the same resolution:

1. On the title's **Edit** page, set **Monitor** to **Unmonitored**, or to **None** for a series, and select **Save changes**. Otherwise Tantalar can choose a release before you do.
2. Move the bad file out of the library folder.
3. [Scan the library](/use/libraries/#scan-for-changes).
4. Select **Search releases** on the title, then **Grab** on a different release.

If you monitor the title again later, check the [quality profile](/use/quality/) first. With **UHD**, Tantalar replaces a 1080p file with a 4K one.

A **Blocked** release is one that you blocked in [Downloads](/use/downloads/#pause-retry-or-remove). To use it after all, select **Allow again**.

If **Dispatch failed** appears after **Grab**, Tantalar could not start the download. Check these points:

- For a Usenet release, you need [a news server](/use/acquisition/#usenet).
- In **Control → Plugins**, **Native Torrent** or **Native Usenet** must not say **Disabled**. To turn it on, select **More → Enable**.
- The folder under **Download roots** in **Control → Acquisition → Torrents** must exist.
- You cannot download a torrent again while its files are in the torrent folder. Choose another release.
- If you use qBittorrent or SABnzbd, [check the connection](/use/download-apps/#4-try-a-download).

If no releases appear, check that you added an [indexer](/use/acquisition/#indexers) and that its **Interactive search** is on.

## Correct a title or its artwork

In **Managed titles**, select **Edit** on the title.

- **Details:** Change the title, year, overview and tags. A tag is a label of your own. In **Managed titles**, **Filters → Tags** shows only the titles with that tag.
- **Artwork:** Upload your own poster or backdrop, as a JPEG, PNG or WebP file of up to 8 MB. **Use TMDB image** brings the original back.
- **Monitoring and quality:** Change the choices that you made when you added the title.
- **Files:** See which files belong to the title, and match another file from the library.
- **Episodes:** See the episodes of a series and search releases for each one.

Select **Save changes** after you edit details or monitoring. Uploaded images are saved at once. **Refresh metadata** gets new information from TMDB and keeps your changes.

**Files** and **Episodes** load when you open them. Search and sort apply across pages. On a computer, move the pointer over a poster or use the keyboard to see its checkbox. On a touch screen the checkbox stays visible.

## Start or stop monitoring many titles

Titles that came from your own files start **Unmonitored**. You can let Tantalar look for better copies.

:::caution
Before you monitor a movie, look at the **Target** column in **Managed titles**. Movies that Tantalar matched by itself aim for **UHD**, so it can replace an HD file with a much larger 4K copy. The old file goes to the [recycle bin](/use/jobs/#set-how-long-recycled-files-stay).
:::

1. In **Managed titles**, tick the titles.
2. Select **Monitor**, then confirm.

Tantalar then looks for better copies of [up to 100 files every 6 hours](/use/quality/#when-tantalar-replaces-a-file). It skips titles that you added by matching a file by hand. **Unmonitor** stops the search.

## Remove a title

In **Managed titles**, select **Edit** on the title. Select **Remove title** beside **Refresh metadata**. For several titles, tick them in **Managed titles** and select **Remove**.

Check the list before you confirm. Tantalar cancels and deletes downloads that have not reached a library. It removes the tags and uploaded artwork. Files in your libraries stay on disk. If some removals fail, you can retry the failed ones. To manage the title again, add it in Discover.

If you want to delete the files of a **Monitored** title from the disk, first remove the title or [stop monitoring it](#start-or-stop-monitoring-many-titles). Otherwise Tantalar can download it again after the next scan.
