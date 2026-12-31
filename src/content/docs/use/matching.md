---
title: Matching and renaming
description: Link files to the right movie or episode, deal with duplicates, and rename files.
---

A match links a file to a movie or an episode, so that Media shows the right title and poster. Tantalar matches files during a scan. Files that it could not match show their file name and no poster, and you can fix those here.

Matching never moves or renames a file, and it never starts a download.

## Match a file

1. Open **Control → Media → Matching**. The **Files** tab lists files that are **Unmatched**.
2. Select **Match** beside a file.
3. Check **Media type**. For a series, also check **Episode**, such as `S01E02`. Specials use `S00E01`.
4. If the right title is not listed, change the text in **Find title**. Leave out the year.
5. Select **Use this movie** or **Use this series**.

[![The Match panel for a file, with the movie that Tantalar found and the Use this movie button](/screens/match-file.webp)](/screens/match-file.webp)

The file leaves the list.

**Retry automatic matching** checks all unmatched files again. Use it when the first scan could not reach the movie database.

Trailers and extras, such as the files in an `Extras` folder, stay in this list. In Media, each one shows as a separate title without a poster. The trailer of an episode shows in its series instead, below that episode.

## Correct a wrong title or poster

1. Open **Control → Media → Matching** and select **Matched** above the list.
2. Select **Change** beside the file.
3. Change the text in **Find title**, without the year, and select **Use this movie** or **Use this series**.

If the title is right and you only want another poster, open **Control → Media → Managed titles**, select **Edit** on the title and [change its artwork](/use/titles/#correct-a-title-or-its-artwork).

## Match a whole series

1. Select **Match** on one file of the series. If more files have no match, **All 3 files** (or your number) is already selected.
2. Find the series under **Find series** and select **Match 3 files** beside it.

Each file keeps its own episode number. Select **This file only** to match one file.

## Add a title that is not listed

For home videos and rare recordings, select **Use a local title**, enter a name and select **Add and match**. The file then appears in Media under that name.

For a series with several files:

1. Select **Match** on one file, then **This file only**. **Use a local title** appears only then.
2. Select **Use a local title**, enter the name of the series and select **Add and match**.
3. Select **Match** on another file. The new title is under **Find series**.
4. Select **Match 2 files** (or your number) beside it.

## Deal with duplicates

If the movie already has a file, Tantalar asks what to do:

- **Keep both** adds the file as a second copy. Media still shows the movie once, and **Versions** on its page lists both files.
- **Compare files** lets you choose the one to keep. It appears only when both files are in the same folder.

If the files are in different folders, or **Compare files** says **This file has no suspected duplicate**, select **Keep both** first. Both files then show **Suspected duplicate** in the **Matched** list, with a **Compare** button.

To remove a copy, choose the file to keep in the comparison, select **Move to recycle bin** and confirm. You can [get the other file back for 7 days](/use/jobs/#get-a-file-back-from-the-recycle-bin).

A movie belongs to one library, so a copy in another library stays unmatched. To use both, move the copy into the first library and scan it, or [keep it there as another version](/use/versions/#keep-4k-files-in-another-library).

## Find files with a wrong name or folder

The **File issues** tab compares a library with a naming scheme, which is the pattern for folder and file names. Choose a **Library** to see each **Suspected duplicate**, each file in the **Wrong folder** and each file whose **Name differs**. To rename some of them, select them and then **Preview 2 fixes** (or your number). Under **Fix 2 files**, select the files again, then select **Rename 2 files** and confirm.

To review every page, choose the library, naming scheme and filters. Select **Review all fixes** without selecting rows. The button includes the number of fixes when available. Check the names, folders and skipped files. A file with several issues counts once. Select **Rename** with the file count to start one job.

Tantalar skips suspected duplicates and destinations that would overwrite a file. It checks the files again before renaming them. Check the results for files that still need your attention.

## Rename files

You can rename files that have a match. The default scheme gives `Sintel (2010)/Sintel (2010) 1080p.mkv` and `The Beverly Hillbillies/Season 01/The Beverly Hillbillies S01E02 1080p.mkv`. Tantalar takes the quality, such as `1080p`, from the current file name. If the name has none, the new name ends in `unknown`.

To leave that word out, open the **Rename** tab and choose a **Library**. Select **Show naming schemes**, then **Edit** beside **default**. Change `{quality}` to `[{quality}]` in both templates and select **Save changes**. A known quality then shows in brackets, such as `[1080p]`, also in the names of new downloads.

Tantalar does not rename a video with a separate subtitle file, or a file with several episodes. Rename them yourself, then [scan the library](/use/libraries/#scan-for-changes). They keep their match.

1. Open the **Rename** tab, then choose the **Library** and the **Naming scheme**.
2. Select **Preview**. Each row shows the current path and the new path.
3. Select the files that you want to rename.
4. Select **Rename 2 files** (or your number) above the list, then confirm.

The old folder stays, even when it is empty. The preview shows 100 files at a time, and **Next** opens the rest.

To rename the files of some titles only, tick them in **Control → Media → Managed titles** and select **Rename files**. The preview then shows only the files of those titles.

## Rename every day

Tantalar can rename the files of a library once a day, without a preview. This is off by default.

1. On the **Rename** tab, choose the **Library**.
2. Turn on **Rename every day**, then choose the **Scheme** and the **Time (UTC)**.
3. Select **Review and save**, then **Turn on daily rename**.

It skips duplicates, files with a separate subtitle file, and files without a quality in their name if the scheme contains `{quality}`.
