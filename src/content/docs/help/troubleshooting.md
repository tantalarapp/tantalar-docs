---
title: Troubleshooting
description: Fix the most common problems with starting Tantalar, finding media, playing movies and downloading.
---

If you can open Tantalar, look at **Control → Overview** first. It lists each problem that it finds, with a button to the page where you fix it.

## Tantalar does not start

Read the reason first:

- **Mac and Windows:** a window says **Tantalar could not start** and gives the reason. Select **Try again**, or **Open log** for more detail.
- **Linux and Docker:** [open the log](/install/manage/#restart-tantalar-and-read-its-log) and read the last lines.

| Message | What to do |
| --- | --- |
| `Another program uses port 8790` | Close the other program, or change `port` in [the settings file](/install/manage/#change-the-settings-file) and use the new number in the address. |
| `address already in use` or `port is already allocated` (Docker) | In `compose.yml`, change `"8790:8790"` to `"8791:8790"`. Run `docker compose up -d`, then open `http://localhost:8791`. |
| `invalid tar header` during the download (Docker) | Your Docker is older than version 23. [Update Docker](https://docs.docker.com/engine/install/), then download again. |
| `does not exist, but this database data does` (Docker) | The settings file names a database that is not there. The message lists the ones that Tantalar found. Put the right path under `database.sqlite.path` in [the settings file](/install/manage/#change-the-settings-file), then restart Tantalar. It has deleted nothing. |
| `needs … MB of free disk space to keep a copy of your database` | Free that much space, then start Tantalar again. |
| `This was the first start after the update` | The new version does not start. The first part of the message gives the reason. If you cannot solve it, [go back to the old version](/install/update/#if-the-new-version-does-not-work). |
| A line number, such as `at line 3, column 1` | [The settings file](/install/manage/#change-the-settings-file) has a mistake on that line or the next one, usually in the spaces at the start. Correct it, or put your copy of the file back, and restart Tantalar. In Docker, the copy commands also work while the container is stopped or keeps restarting. |

## Another device cannot open Tantalar

1. On the computer that runs Tantalar, open `http://localhost:8790`. If that fails too, Tantalar is not running.
2. On the other device, use [the computer's own address](/install/#open-tantalar), such as `http://192.168.1.20:8790`. `localhost` always means the device that you are holding.
3. Allow Tantalar in the computer's firewall. On Windows, open **Windows Security → Firewall & network protection → Allow an app through firewall**, select **Change settings** and tick **node.exe**, the program that runs Tantalar. It can also be called **Node.js JavaScript Runtime**. On Linux, open port 8790, and port 8096 for Jellyfin apps.
4. Open [the settings file](/install/manage/#change-the-settings-file) and look at `host`. With `127.0.0.1`, only the computer itself can connect. With `0.0.0.0`, other devices can too. Restart Tantalar after a change.

The Linux install sets `127.0.0.1` on a server with a public address. Read [Security](/help/security/) before you change it there.

## A movie or series is missing

1. Open **Control → Media → Libraries** and check that the file is in a folder on that list.
2. Select **Scan library**. The row shows how many files it found.
3. Open **Control → Media → Matching**. A file that Tantalar did not recognise waits there until you [match it](/use/matching/).
4. If only one person cannot see it, [check which libraries that person can open](/use/users/).

If the row says that titles lost files or that files are missing, [see what to do](/use/libraries/#if-files-are-missing). If a scan fails, select **More → Check access** on the library. [See what each result means](/use/libraries/#check-folder-access).

## A movie does not play

If the player shows a message, [find it in this list](/use/player/#if-a-movie-does-not-play) to see what to do. Otherwise:

- Try another quality in the player. A lower quality makes Tantalar convert the movie to a format that every browser can play.
- If Tantalar says that it could not find FFmpeg, the tool that converts video, restart Tantalar. It downloads FFmpeg again when it starts, so the server needs an internet connection. The Docker image already contains FFmpeg.
- If the picture stops and starts, choose a lower quality. An administrator can also [let the server use its graphics card](/use/playback/#convert-with-a-graphics-card).

## Download completed but no media appeared

Open **Control → Acquisition → Downloads** and find the download in the **Queue**.

- **Verifying**, **Repairing**, **Extracting**, **Awaiting import** or **Importing**: Tantalar is still working on it. Wait until the row disappears.
- **Completed**: you added this download with **Add Usenet job** or **Add Torrent job**, so Tantalar does not add it to your library. The **Detail** column shows where the files are.
- **Failed**: the **Detail** column gives the reason. [See what to do](/use/downloads/#fix-a-failed-download).
- **No row**: turn on **Show history**. If **Import handoff** says **Imported**, the file is in your library. Search for the title in Media. If that column is empty, somebody removed the download before Tantalar added it. [Choose a release](/use/titles/#choose-a-download-yourself) again.

## A download cannot be repaired or unpacked

If a download says **Post-processing tools are unavailable**, you do not need to install anything. Restart Tantalar while the server has an internet connection, and it downloads the tools. [Check that they are there](/use/acquisition/#check-that-repair-and-unpacking-work), then select **Retry** on the download.

If the tools are there, the release itself is usually damaged or needs a password. [Choose another release](/use/titles/#choose-a-download-yourself).

## Downloads stop because of the VPN

Tantalar stops downloads when the VPN connection fails, so that they never use your normal connection. [See what to do when the VPN page shows **Blocked**](/install/vpn/#if-the-page-shows-blocked).

## A plugin does not install

Find the message under [If the install fails](/plugins/install/#if-the-install-fails).

## An AI agent cannot connect

[See what to do](/mcp/setup/#if-it-does-not-connect).

## I forgot my password

An administrator can set a new one in **Control → People**. If you are the only administrator, read [the answer in the FAQ](/help/faq/#i-forgot-my-password-what-now).

## Ask for help

Ask in [GitHub Discussions](https://github.com/tantalarapp/tantalar/discussions). Say how you installed Tantalar, what you did and the exact message. Remove passwords, API keys and names of people or files that you do not want to show.

If you can open Tantalar, add the file from **Control → System → Health → Download support bundle**. It holds your version and the latest events, without passwords, keys, titles or folder names. If the problem is about one movie or folder, use **Download with titles and folders** instead.

Report a security problem [in private](/help/security/) instead.
