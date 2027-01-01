---
title: Jobs and recycle bin
description: See what Tantalar does by itself, change when it runs, and recover recycled files.
---

Jobs are the tasks that Tantalar runs by itself, such as scans, searches and backups. **Control → Jobs** shows when each one runs next and whether the last run worked.

[![The Schedules tab, with the next run and the last result of each job](/screens/jobs.webp)](/screens/jobs.webp)

## What runs, and when

<div class="settings">

| Job | Default | What it does |
|---|---|---|
| **Missing media search** | Every 15 minutes | Looks for [monitored](/use/titles/#start-or-stop-monitoring-many-titles) movies and episodes that are out and have no file, up to 100 at a time. |
| **Quality upgrade search** | Every 6 hours | Looks for better copies of monitored titles that have a file, up to 100 files at a time. |
| **Library scan** | Every 168 hours (one week) | Finds new and removed files. |
| **Metadata refresh** | Daily at 03:00 UTC | Updates titles, release dates and artwork, up to 50 titles in each library. |
| **Recycle-bin cleanup** | Daily at 04:30 UTC | Deletes recycled files that are past their limit. |
| **Configuration backup** | Daily at 02:00 UTC | Saves a [backup](/install/backups/). |
| **Run history cleanup** | Daily at 04:00 UTC | Deletes run records older than 30 days. |
| **Update check** | Every 24 hours | Looks for a [new version of Tantalar](/install/update/). **Disable** does the same as the switch **Check for updates every day** in **Control → System → Updates**. |

</div>

Library scan, Metadata refresh and Recycle-bin cleanup have one job for each library, shown under **Scope**. Schedules use UTC, but **Next run** shows your local time.

The list also has **Download and import reconciliation**. It follows your downloads every 2 seconds, and you cannot change it.

A [flow](/use/flows/) that runs at set times is in the list too, as **Flow:** and its name. To change its time, select **Change in Flows**.

## Run a job now

On the **Schedules** tab, select **Run now** beside the job. The result appears on the **Runs** tab.

## Change when a job runs

1. Select **Edit** beside the job.
2. Under **Frequency**, choose **Interval** or **Daily**.
3. Set the interval or the **Time (UTC)**.
4. Select **Save schedule**.

You cannot choose a day of the week. An **Interval** counts from the last run, so a weekly scan does not keep its hour. For a fixed hour, choose **Daily**.

**Restore default** then appears beside the job and undoes your change. **Disable** stops the schedule, and **Enable** starts it again. Work that is already running continues.

## See why a job failed

Open the **Runs** tab and select **Details** on the run. A failed, partial, blocked or interrupted run also has **Retry**, which runs it again. The state tells you what happened:

- **Partial:** Some items worked and some did not.
- **Blocked:** Another job was still running, or a service was not available.
- **Interrupted:** Tantalar stopped during the run.
- **Skipped:** There was nothing to do, the library is turned off, or no [indexer](/use/acquisition/#indexers) has **Automatic search** on. For **Update check**, it means that Tantalar could not look for a new version, for example without an internet connection.

## Set how long recycled files stay

When Tantalar replaces a file with a better one, or when you [remove a duplicate](/use/matching/#deal-with-duplicates), the old file goes to a recycle bin in the same library. It stays there for 7 days and still takes up disk space.

To change this, open **Control → Acquisition → Quality management**, select **Recycle bin** and set **Recycle-bin retention (days)**. Then select **Save changes**. `0` keeps recycled files until you change the setting.

To free the space of expired files now, open **Control → Jobs → Recycle bin**, choose a **Library** and select **Preview**. Files that are due show **Permanently delete**. Select **Delete expired files**, then confirm. You cannot get them back.

## Get a file back from the recycle bin

Tantalar has no restore button, so you move the file back on the server. If a better copy replaced it, first move or delete that copy. Otherwise the two are treated as [duplicates](/use/matching/#deal-with-duplicates).

1. Open the library folder and find the hidden folder `.tantalar-recycle`. Only the user that runs Tantalar can open it. In Docker, or if you installed Tantalar as root on Linux, you may need administrator rights.
2. Each recycled file has its own folder there. Open the text file `entry.json` in each one until you find yours. Next to `originalPath` is its old place in the library, such as `Sintel (2010)/Sintel (2010) 720p.mkv`.
3. The recycled file is beside `entry.json` and is called `file`. Move it to its old place in the library and give it its old name.
4. Delete the folder that it came from.
5. In **Control → Media → Libraries**, select **Scan library**. The file appears in Media again.
