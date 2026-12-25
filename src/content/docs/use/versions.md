---
title: Keep 1080p and 4K copies
description: Keep more than one copy of a movie, and choose which one to play.
---

Tantalar can keep several copies of a movie, such as a 4K copy for the television and a 1080p copy for phones. It downloads and upgrades each copy separately. A series can have only one copy of each episode.

## Add a 4K copy beside 1080p

1. Open **Control → Media → Managed titles** and select **Edit** on the movie.
2. Under **Monitoring and quality**, set **Monitor** to **Monitored**.
3. Set **Quality profile** to **HD, prefer 1080p**, for the movie's ordinary copy. Tantalar calls that copy **Default**.
4. Select **Wanted versions** and add **4K**.
5. Select **Save changes**.

Tantalar now looks for the 4K copy by itself. To start at once, select **Search releases**, choose **4K** above the list and select **Auto search**.

The new file goes in the same folder, with the version at the end of its name:

```text
Nosferatu (1922)/Nosferatu (1922) 1080p.mkv
Nosferatu (1922)/Nosferatu (1922) 2160p - 4K.mkv
```

To stop looking for a version, remove it from **Wanted versions** and save. If it has a file, select **Confirm version removal**. The file stays.

## Use a 4K file that you already have

If you have a movie as a 1080p file and a 4K file, tell Tantalar which one is the 4K copy. You do this for one movie at a time. If the 4K file is in another library, first [choose that library for 4K](#keep-4k-files-in-another-library).

1. On the movie's **Edit** page, set **Monitor** to **Unmonitored**. Otherwise Tantalar can download a 4K copy before you finish.
2. Add **4K** under **Wanted versions** and select **Save changes**.
3. Under **Files**, set **File version** to **4K**.
4. Choose the 4K file under **Catalog file** and select **Match file**. If Tantalar asks to rename the file, select **Confirm move**.
5. If you want Tantalar to look for better copies, set **Quality profile** to **HD, prefer 1080p** and **Monitor** back to **Monitored**, then save. With **UHD, prefer 2160p**, Tantalar replaces the 1080p file with a second 4K copy.

A scan cannot tell the copies apart. It leaves the second file in [Matching](/use/matching/), as **Suspected duplicate** if both are in one folder. Do not select **Keep both** there, because that makes the file a second **Default** copy.

## Choose the copy to play

Open the movie, select **Versions** and choose a copy. While it plays, you can change the copy in **Settings → Version**.

If you select **Play** instead, Tantalar can choose for you:

- In **Movies**, each copy has its own card, with a label such as **4K**. Tantalar plays the copy on the card, except in two cases: only the other copy plays on your device without converting, or the copy on the card is above a [bitrate ceiling](/use/playback/#settings) that you changed.
- On **Home**, a movie has one card. It starts the best copy that plays on your device without converting. If there is none, it starts the copy that is easiest to convert, usually the 1080p one.

A [Jellyfin app](/use/jellyfin-clients/) shows the movie once, with the copies as versions named **Default** and **4K**. Choose one in the app's version menu. An app without that menu plays one of them, and you cannot set which. To give a TV only 4K copies, keep them in [a library of their own](#keep-4k-files-in-another-library). Then [add a viewer account](/use/users/#add-a-person) that can open only that library, and sign in with it in the app on the TV.

## Keep 4K files in another library

A separate library lets you put 4K files on another disk, or [share them with only some people](/use/users/).

1. [Add a library](/use/libraries/) for the 4K movies.
2. Open **Control → Acquisition → Version profiles** and select **Edit** on **4K**.
3. Choose the new **Library** and select **Save profile**.

New 4K downloads go there. Tantalar does not move the files that you already have. With two movie libraries, also [choose where new titles go](/use/libraries/#choose-where-new-titles-go).

To make a version with your own name and qualities, select **Create profile** on the same page. You can delete it when no movie, download or file uses it.

## Turn the file you have into a version

You can make your current **Default** file the movie's **4K** or **1080p** copy, without a new download. That version must not have a file yet, and it must use the same library. Otherwise you do not see **Move to version**.

If the movie's folder has subtitle files, take them out first. After the move, give them the movie's new name and put them back.

1. On the movie's **Edit** page, add the version under **Wanted versions**, beside **Default**, and select **Save changes**.
2. Under **Files**, select **Move to version**.
3. Choose the **Target version** and check the **New file name**.
4. Select **Confirm move**. Tantalar renames the file.
5. Remove **Default** from **Wanted versions** and save. Otherwise, if the movie is monitored, Tantalar downloads a new **Default** copy.

If a move stops halfway, select **Retry move**.
