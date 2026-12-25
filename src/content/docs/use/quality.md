---
title: Quality
description: Choose the resolutions and file sizes that Tantalar downloads, and when it replaces a file.
---

Each movie and series has a quality profile, which sets the resolutions that Tantalar may download and when it stops looking for a better copy.

## Choose a profile for a title

| Profile | Accepts, best first | Stops looking at |
| --- | --- | --- |
| **Any quality** | 2160p, 1080p, 720p, 480p | 2160p |
| **HD** | 1080p, 720p | 1080p |
| **UHD** | 2160p, 1080p | 2160p |

2160p is the same as 4K. **Any quality** also accepts movies that somebody recorded in a cinema; the other two never do.

Movies start on **UHD** and series on **HD**. If you do not have a 4K screen, change your movies to **HD**, because 4K files are much larger.

1. Open **Control → Media → Managed titles** and select **Edit** on the title.
2. Under **Monitoring and quality**, choose the **Quality profile**. The menu calls them **HD, prefer 1080p** and **UHD, prefer 2160p**.
3. Select **Save changes**.

## Change what a profile accepts

The change applies to every title that uses the profile. You cannot add more profiles. To keep a 1080p and a 4K copy of the same movie, use [versions](/use/versions/).

1. Open **Control → Acquisition → Quality management** and select **Edit** beside the profile.
2. To add a resolution, select its button below the list, such as **Allow 720p**. Drag the best one to the top.
3. Under **Upgrade until**, choose the resolution that is good enough. To keep the first file that arrives, untick **Allow upgrades** instead.
4. To remove a resolution, select **Disallow**. This does not work for the one under **Upgrade until**.
5. Select **Save changes**.

Leave **Prefer proper / repack releases** ticked. A proper or repack is a corrected copy of a faulty release.

## When Tantalar replaces a file

Tantalar looks for better copies of [monitored titles](/use/titles/#start-or-stop-monitoring-many-titles). Every 6 hours, it searches for better copies of 20 files that are below the resolution under **Upgrade until**, so a large library can take days. It replaces a file only with one of a higher resolution.

The old file stays in the [recycle bin](/use/jobs/#get-a-file-back-from-the-recycle-bin) for 7 days.

Tantalar reads the resolution from the file's name. It never replaces a file with no resolution in its name. If your own file has none, add it, such as `1080p`, and [scan the library](/use/libraries/#scan-for-changes).

## Limit file sizes

In **Quality management**, the **Quality definitions** tab sets how large a release may be. The sizes are for a two-hour movie and a 45-minute episode. Tantalar adjusts them to the real length: a one-hour movie may be half as large.

| | **Minimum** | **Preferred** | **Maximum** |
| --- | --- | --- | --- |
| Movies, 480p to 1080p | 0 GB | 11.95 GB | 12.58 GB |
| Movies, 2160p | 0 GB | No target | Unlimited |
| Episodes, 480p | 0.09 GB | 4.48 GB | 4.72 GB |
| Episodes, 720p | 0.14 GB | 4.48 GB | 6.13 GB |
| Episodes, 1080p | 0.19 GB | 4.48 GB | 6.13 GB |
| Episodes, 2160p | 1.65 GB | 4.48 GB | Unlimited |

A release that shows **Size exceeds the configured limit** is over the maximum. To accept such releases, enter a larger **Maximum** or clear the field, which then shows **Unlimited**. Then select **Save changes**.

**Preferred** only helps to choose between releases that are otherwise equal.
