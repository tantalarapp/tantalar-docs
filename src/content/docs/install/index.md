---
title: Install Tantalar
description: Install Tantalar on a Mac, a Windows PC or a Linux computer, or run it with Docker.
---

Install Tantalar on the computer that holds your movies and series. Your other devices connect to that computer, so it must be on and [awake](#keep-the-computer-awake) while you watch. On a Mac or Windows PC, Tantalar runs only while you are signed in to the computer, so sign in again after each restart.

For a NAS or a home server, use [Docker](/install/docker/) or read the [Unraid steps](/install/unraid/).

## Mac

You need macOS 11 or later.

1. Open **Terminal**. It is in **Applications → Utilities**.
2. Paste this line and press Return:

   ```sh
   curl -fsSL https://tantalar.app/install.sh | sh
   ```

You can also [download the Mac app](https://tantalar.app/download/mac), open the file and drag Tantalar to **Applications**. Then open it from there.

macOS blocks the downloaded app the first time, because Tantalar is not registered with Apple yet. Close the warning, but do not move the app to the Bin. Then open **System Settings → Privacy & Security**, scroll down, select **Open Anyway** and confirm. On macOS 11 and 12, the button is under **System Preferences → Security & Privacy → General**. The command above does not have this problem.

The first start downloads the tools that play video and unpack downloads. Then your browser opens Tantalar. While it runs, its icon stays in the menu bar at the top of the screen.

If macOS asks whether Tantalar can use a folder or a drive, allow it for the ones that hold your media.

## Windows

You need a 64-bit version of Windows.

1. [Download the Windows installer](https://tantalar.app/download/windows) and open it.
2. If you see **Windows protected your PC**, select **More info**, then **Run anyway**. Windows shows this for programs that it does not know yet.
3. Follow the installer's steps. You can keep the choices that are already set.

The first start downloads the tools that play video and unpack downloads. Then your browser opens Tantalar. While it runs, its icon stays in the taskbar, next to the clock. If you do not see it, select the arrow (**^**) there.

If Windows asks about network access for **Node.js JavaScript Runtime** or **node.exe**, the program that runs Tantalar, allow it, or your other devices cannot connect. This is the only step that needs administrator rights.

On Windows 11, a feature called **Smart App Control** can block Tantalar. The message then has no **Run anyway**. You cannot allow only one program, so turn the feature off under **Windows Security → App & browser control**, or use [Docker](/install/docker/). When it is off, Windows no longer blocks other unknown programs this way.

If you prefer a command to the installer, open **PowerShell** from the Start menu, paste this line and press Enter:

```powershell
irm https://tantalar.app/install.ps1 | iex
```

## Linux

You need a 64-bit Intel, AMD or ARM processor, and Ubuntu 22.04, Debian 12, Fedora 35 or a later version. On an older system or on Alpine Linux, use [Docker](/install/docker/).

```sh
curl -fsSL https://tantalar.app/install.sh | sh
```

Run it as your normal user. It asks for no password. When Tantalar is ready, the terminal shows the address to open. From then on, Tantalar starts with the computer.

- If the terminal cannot find `curl`, run `sudo apt install curl` first.
- If it says that Tantalar stops when you log out, run the command that it shows.

To run Tantalar as a system service instead, install it as root:

```sh
curl -fsSL https://tantalar.app/install.sh | sudo sh
```

This creates a user called `tantalar`, and Tantalar opens your files as that user. The user must be able to read your media folder. For example, this lets every user on the computer read `/srv/media`:

```sh
sudo chmod -R o+rX /srv/media
```

To let Tantalar add downloads there too, use `o+rwX`. If your media is in your home folder, use the normal install above.

### On a server with a public address

On such a server, you can open Tantalar only from the server itself, because the first person to open it creates the administrator account. Run this command on your own computer, with your user name on the server and its address, and leave it open. Then open `http://localhost:8790` on your own computer.

```sh
ssh -L 8790:localhost:8790 YOU@YOUR-SERVER
```

On some rented cloud servers, Tantalar cannot see that the address is public, so anyone can open it. There, keep port 8790 closed in the provider's firewall until you have your account.

To open Tantalar without SSH later, see [Watch away from home](/use/remote-playback/#on-a-server-with-a-public-address).

## Keep the computer awake

Your other devices cannot reach a computer that sleeps, and Tantalar does not keep it awake.

- **Windows 11:** Open **Settings → System → Power & battery**, which is called **Power** on some desktop PCs. Open the section that starts with **Screen, sleep**. Under **Make my device sleep after**, choose **Never**. A laptop has this setting twice: change the one for when it is plugged in.
- **Mac laptop:** Open **System Settings → Battery → Options** and turn on **Prevent automatic sleeping on power adapter when the display is off**.
- **Other Macs:** Open **System Settings → Energy** and turn on **Prevent automatic sleeping when the display is off**.

Older versions of macOS use other names. [Apple's page](https://support.apple.com/guide/mac-help/mchle41a6ccd/mac) shows them when you choose your version at the top.

Keep a laptop open and plugged in.

## Open Tantalar

On the same computer, open `http://localhost:8790`. On another device on the same home network, use the computer's address, such as `http://192.168.1.20:8790`.

To find that address:

- **Mac:** Hold the Option key and select the Wi-Fi icon at the top of the screen. The address is beside **IP Address**.
- **Windows:** Open **Settings → Network & internet**. Select **Wi-Fi** and then your network, or select **Ethernet**. The address is beside **IPv4 address**.
- **Linux:** The install command shows it at the end. To see it again, run `hostname -I`.

If the address stops working one day, look it up again. Your router can give the computer a new one.

If Tantalar does not open, see [Troubleshooting](/help/troubleshooting/).

Now [set up Tantalar](/install/first-run/).

To restart Tantalar, read its log or edit its settings file later, see [Restart, log and settings file](/install/manage/).

## Update Tantalar

When a new version is ready, open **Control → System → Updates** and select **Update now**. [Update Tantalar](/install/update/) has the steps for each kind of install.

## Remove Tantalar

Your settings, database and downloads stay in [Tantalar's folder](/install/manage/#find-tantalars-files), unless you delete them too. Your media folders always stay as they are.

**Windows:** Open **Settings → Apps → Installed apps**, find Tantalar, select the three dots beside it and then **Uninstall**. On Windows 10, the page is called **Apps & features**: select Tantalar there, then **Uninstall**. To delete the settings, database and downloads too, paste `%LOCALAPPDATA%` into the address bar of File Explorer, press Enter and delete the folder `Tantalar Server`. The box **Delete the application data** in the uninstaller does not delete them.

**Mac and Linux:** Run this command in a terminal, even if you dragged the app to **Applications**. If you only move the app to the Bin, its tools and the setting that starts it when you sign in stay behind. If you installed Tantalar as root, write `sudo sh` in place of `sh`. To delete the settings, database and downloads too, add `--delete-data` at the end.

```sh
curl -fsSL https://tantalar.app/install.sh | sh -s -- --uninstall
```
