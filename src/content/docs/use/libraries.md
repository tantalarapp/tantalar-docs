---
title: Libraries
description: Add your media folders, scan them, and choose where new titles go.
---

A library is a folder of movies or series. Add one for movies and one for series, and their titles appear in Media.

Tantalar knows which movie or episode a file is when its name gives the title and the year, or the series and the episode number, as `S01E01` or `1x01`:

```text
Movies/Sintel (2010)/Sintel (2010) 1080p.mkv
Series/The Beverly Hillbillies/Season 01/The Beverly Hillbillies - S01E01.mkv
```

## Add a library

1. Open **Control → Media → Libraries** and select **Add library**.
2. Select **Folder**, open the folder and select **Use this folder**. On a Mac, Windows or Linux computer, the list starts with your home folder and other drives. You can also type a path, such as `/Users/anna/Movies` or `D:\Movies`. On Windows, the list then says **No folder here matches**, but you can still save. A whole Windows drive, such as `D:\`, does not work, so put the movies in a folder on it first.
3. Check the **Library name**. On Windows, Tantalar fills in the whole path, so type a shorter name, such as `Movies`. Then choose the **Media type**: **Movies**, **Series**, or **Mixed media** for a folder that holds both.
4. Select **Save library**. Tantalar scans the folder.

When the scan finishes, the row shows a count, such as **4 files · 4 new**. If a title is missing or wrong in Media, [match the file](/use/matching/).

[![The Libraries page with three libraries, each with its folder and its last scan](/screens/libraries.webp)](/screens/libraries.webp)

A scan adds only video files, such as `.mkv`, `.mp4` and `.avi`. It skips disc images (`.iso`) and symbolic links.

Viewers see the new library only after you [give them access](/use/users/). If somebody should see only some movies, such as a child, put those in a folder of their own, outside the other library folders, and add it as another library.

## Enter a folder path in Docker

In a container, Tantalar sees only the folders that your Compose file mounts. With the line `- /srv/media:/media`, your folder `/srv/media/movies` is `/media/movies` in Tantalar.

To use another disk, add a line such as `- /mnt/disk2:/media/disk2` under `volumes:` and run `docker compose up -d`.

## Scan for changes

A scan adds new files and removes the records of files that are gone. It never changes the files themselves. Each library scans itself once a week, and you can [change that schedule](/use/jobs/). To scan now, select **Scan library** on its row. Files that Tantalar downloads appear without a scan.

After you rename or move files or folders inside the library, scan again. A file keeps its match, and people keep their place in it, unless the new name gives another movie, series or episode.

### If files are missing

A disk or network share that is not connected looks like deleted files. So Tantalar keeps the records of missing files when a disk can be the reason. That is so if more than five titles lose files at once, or if a folder that held several movies or folders is now empty. The row then says so. Connect the disk and scan again.

If you deleted the files yourself, look at the row:

- **6 titles lost files** (or your number): Select **Remove missing titles** and confirm. Tantalar removes the records of the missing files and does not search for them again.
- **Files are missing**: Delete the empty folders that the message at the top of the page names, then scan again.

## Check folder access

Select **More → Check access** on a library, or **Check all**.

| Result | What to do |
|---|---|
| **Read and write access** | Nothing. Tantalar can play files and add downloads. |
| **Read-only: playback only** | Nothing, if you only play files. To add downloads, give the user that runs Tantalar permission to write to the folder. |
| **Folder needs attention** | The folder is missing, or Tantalar cannot read it. Do what the message under the row says. |

Without Docker, that user is you, or the user `tantalar` if you installed Tantalar as root on Linux. In Docker, it is root, or [the user that you chose](/install/docker/#run-tantalar-as-your-own-user). There, a folder is also read-only when its line in the Compose file ends in `:ro`. After you edit that file, run `docker compose up -d` and check again.

## Change or remove a library

Select **More → Edit** to change the name, media type or folder, then select **Save changes**. After you change the folder, scan the library. Files that have the same place inside the new folder keep their match. To hide the library from everybody, turn off **Library enabled**.

Select **More → Remove** to delete the library from Tantalar. Your files stay on the disk, but Tantalar forgets your hand-made matches, who can see the library, and people's place in half-watched movies and episodes.

## Choose where new titles go

If you have more than one library for movies or for series, set **Default libraries for new titles** at the bottom of **Control → Media → Libraries**. **No default** makes Tantalar ask each time that you [add a title](/use/titles/). A read-only library cannot take new titles.

## Check copies after an import

At the bottom of **Control → Media → Libraries**, under **Copy verification**, turn on **Read each copy back before the import finishes** only if you think that your storage damages files. Tantalar then reads each file that it copied from a download a second time and compares the two.

## Choose where titles and posters come from

Titles, posters and descriptions come from TMDB, a public movie and TV database. Your searches go through a service that Tantalar runs, which sees them and your server's IP address.

To search TMDB directly, open **Control → Media → Metadata** and select **Use my own TMDB key**. Enter the v3 API key from your TMDB account and select **Save key**. **Use hosted access** goes back.
