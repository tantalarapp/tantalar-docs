---
title: Restart, log and settings file
description: Restart Tantalar, read its log, find its files, edit the settings file and set an environment variable.
---

The steps depend on how you installed Tantalar.

## Restart Tantalar and read its log

| Installed on | Restart | Log |
| --- | --- | --- |
| Mac, Windows | Select the icon, then **Quit Tantalar**. Open it again from **Applications** (Mac) or the Start menu (Windows). | Select the icon, then **Open log**. |
| Linux | `systemctl --user restart tantalar` | `journalctl --user -e -u tantalar` |
| Linux, as root | `sudo systemctl restart tantalar` | `sudo journalctl -e -u tantalar` |
| Docker Compose | `docker compose restart tantalar` | `docker compose logs tantalar` |
| Unraid | Restart the `tantalar` container on the **Docker** page. | Open the log of the container there. |

On Linux, press `q` to close the log.

The icon is in the menu bar on a Mac, and in the taskbar next to the clock on Windows. On Windows, right-click it to open its menu.

On a Mac or Windows, Tantalar runs only while you are signed in to the computer. The menu has **Start when I sign in**, which is on after the install.

## Find Tantalar's files

Tantalar keeps its settings, database and downloads in one folder:

| Installed on | Folder |
| --- | --- |
| Mac | `~/Library/Application Support/Tantalar` |
| Windows | `%LOCALAPPDATA%\Tantalar Server` |
| Linux | `~/.local/share/tantalar` |
| Linux, as root | `/var/lib/tantalar` |

On a Mac, this folder is hidden. In Finder, select **Go → Go to Folder…**, paste the path and press Return. On Windows, paste the path into the address bar of File Explorer and press Enter.

In Docker, the settings are in `/config` and the rest is in `/data`. These folders are inside the container, so you do not see them on your server. On Unraid, the database is in `/sqlite` and the downloads are in `/media/downloads`.

## Change the settings file

You change almost everything in Tantalar itself. A few guides ask you to edit the settings file, `tantalar.yaml`. Spaces at the start of a line matter in this file. Copy them exactly as a guide shows them. Before you edit the file, save a copy of it under another name, so that you can put it back.

**Mac, Windows and Linux:** open `tantalar.yaml` in the `config` folder inside [Tantalar's folder](#find-tantalars-files) with a text editor. On Windows, right-click the file, select **Open with** and choose **Notepad**. If you installed as root on Linux, run `sudo nano /var/lib/tantalar/config/tantalar.yaml`. Save the file, then [restart Tantalar](#restart-tantalar-and-read-its-log).

**Unraid:** edit `/mnt/user/appdata/tantalar/config/tantalar.yaml`, then restart the `tantalar` container on the **Docker** page.

**Docker Compose:** run these commands in the folder with `compose.yml`.

1. Copy the file out of the container:

   ```sh
   docker compose cp tantalar:/config/tantalar.yaml tantalar.yaml
   ```

2. Edit it with a text editor and save it.
3. Copy it back and restart:

   ```sh
   docker compose cp tantalar.yaml tantalar:/config/tantalar.yaml
   docker compose restart tantalar
   ```

## Set an environment variable

An environment variable is a value that Tantalar reads when it starts. A few guides ask for one, for example to store a password. Use the name and the value from the guide instead of `NAME` and `VALUE`.

- **Docker Compose:** add it to the `tantalar` service in `compose.yml`, in its `environment` section if it has one. If the value contains a `$`, type it twice. Then run `docker compose up -d`. On Unraid, select the stack's icon, then **Edit Stack**. Change the **Compose** tab and select **Okay**. Then select the icon and **Compose Up**.

  ```yaml
      environment:
        NAME: "VALUE"
  ```

- **Linux:** run `systemctl --user edit tantalar`, or `sudo systemctl edit tantalar` if you installed as root. Add these lines above the line that ends with `below this comment will be discarded`, and save. If the value contains a `%`, type it twice. Then [restart Tantalar](#restart-tantalar-and-read-its-log).

  ```ini
  [Service]
  Environment="NAME=VALUE"
  ```

- **Windows:** search the Start menu for **Edit environment variables for your account**, select **New…** at the top, and enter the name and the value. Select **OK** in both windows. Then quit Tantalar and open it again.
- **Mac:** in Terminal, run `launchctl setenv NAME VALUE`. Then quit Tantalar and open it again. Repeat this after each restart of the Mac.
