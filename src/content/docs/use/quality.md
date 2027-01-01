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

[![The Edit UHD profile panel, with Upgrade until, the video codec and the allowed qualities](/screens/quality.webp)](/screens/quality.webp)

Leave **Prefer proper / repack releases** ticked. A proper or repack is a corrected copy of a faulty release.

## Choose a video format

Under **Profiles**, select **Edit** beside a profile. Set **Preferred video codec** to **HEVC (H.265)**, **H.264 (AVC)** or **No preference**. Select **Save changes**. The preference applies to this profile. Existing profiles keep the previous shared preference. Resolution and corrected releases rank first. Other codecs stay eligible. A codec preference alone never triggers an upgrade.

To make an exception, open the title in **Managed titles**. Under **Monitoring and quality**, set **Preferred video codec** and select **Save changes**. **No preference** ignores the profile choice. **Use profile default** follows it again.

The codec filter groups x265 with HEVC and x264 with H.264. Release tags use the release name. For library files, a measured codec takes priority over the name.

## Choose a Blu-ray Remux

Edit a profile and select **Blu-ray Remux only** to require a release labelled as a Blu-ray remux. Select **Save changes**. The label cannot prove that the video matches the disc. The profile still controls resolution.

**Remux-only profiles have no file size limits by default.** Under **Quality definitions**, select **Use separate sizes for Blu-ray Remux releases** to set limits for 1080p and 2160p. These limits apply across profiles. Without separate limits, mixed profiles use their normal sizes for Remux releases.

## When Tantalar replaces a file

For [monitored titles](/use/titles/#start-or-stop-monitoring-many-titles), Tantalar searches every 6 hours for better copies of up to 100 files that are below the resolution under **Upgrade until**, so a large library can take days. It replaces a file only with one of a higher resolution.

The old file stays in the [recycle bin](/use/jobs/#get-a-file-back-from-the-recycle-bin) for 7 days.

Tantalar reads the resolution from the file's name. It never replaces a file with no resolution in its name. If your own file has none, add it, such as `1080p`, and [scan the library](/use/libraries/#scan-for-changes).

## Choose a size preset

Under **Quality definitions**, choose **Compact**, **Balanced** or **Generous** separately for movies and episodes. Compare the estimates for 100 items before you select **Save changes**. **Custom** restores your own sizes while you preview a preset.

Presets change the preferred and maximum sizes for 1080p and 2160p. They leave 480p, 720p and separate Blu-ray Remux sizes unchanged.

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
