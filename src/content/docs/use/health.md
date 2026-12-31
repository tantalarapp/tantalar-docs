---
title: Check your server's health
description: Find out what is wrong, fix it and see what happened before.
---

Start at **Control → Overview** when something seems wrong. It lists each problem, with a button that takes you to the place where you fix it. If Tantalar does not open at all, see [Troubleshooting](/help/troubleshooting/).

[![The Overview page of a healthy server, with recent activity, the library and running downloads](/screens/overview.webp)](/screens/overview.webp)

## See what needs attention

The top of **Overview** says **Healthy** when nothing is wrong. Otherwise, the **Needs attention** list gives each problem and its cause. For example:

> TV scan failed. library root does not exist: D:\TV

Here, the TV folder is missing, perhaps because its disk is not connected. Fix that, select **Open Libraries**, then **Scan again**.

The list also asks you to finish setting up. **Set up an indexer** stays there until you add one, even if you only play your own files. You can ignore it, but until then **Overview** says **Needs attention** instead of **Healthy**.

If an indexer needs a pause, check when searches can resume. For a series with many missing episodes, use the link to check its monitoring settings. **Future episodes** lets you follow new episodes without searching the whole series. The warning clears when the problem ends.

**Recent incidents** are downloads, imports and plugins that failed in the past seven days, and errors in an administrator's browser. The cause may already be gone. Select **Review incidents** to read them and dismiss the ones you have dealt with.

## Follow a number in the menu

A number with a red square next to **Media**, **Acquisition** or **Jobs** counts failed scans, downloads or jobs. Squares in other colours count work that is running, waiting or only partly done. A failed scan counts under both **Media** and **Jobs**. Select the number to go to the issue. There you can choose:

- **Scan again** or **Retry** to try once more. When it works, the issue disappears.
- **Open Trace** to see what the server recorded about it.
- **Acknowledge** to stop counting it. This clears the number for you only. The problem stays, although **Overview** no longer lists it. If it fails again, it counts again.

## Check the server itself

**Control → System → Health** shows memory, how busy the processor is, the free space on the disk that holds Tantalar's own data, FFmpeg (the program that converts video) and each plugin. To see whether the VPN is connected, open **Control → Acquisition → VPN**.

When the server is very busy for more than about 30 seconds, Tantalar sends administrators a notification, because videos can stop and downloads can slow down. The player says so too.

To test the database, select **Check** next to **Database storage**. **Ready** means that it found no problem.

When you [ask for help](/help/troubleshooting/#ask-for-help), select **Download support bundle** at the bottom of **Health** and add the file to your question.

## See who did what

**Control → Audit** has three tabs:

| Tab | Shows |
| --- | --- |
| **Audit log** | What people did, and what the server did. |
| **Trace** | Server events only. Open one to see the other events of the same action. |
| **MCP calls** | What [AI agents](/mcp/) asked for. |

Narrow the list with the category menu, the search box or a bar in the timeline. **Export JSON** saves up to 10,000 entries to a file. That file can contain folder paths and titles, so read it before you share it.

## Find a page or setting

Press `/` in Control to jump to the search box at the top. Type two letters to find pages, settings and titles in your library.

With three letters or more, it also shows movies and series that you can add, but only if no page matches. If one does, select **Search Discover** at the bottom of the results.
