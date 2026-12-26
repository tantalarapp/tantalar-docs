---
title: Use a VPN for downloads
description: Send torrent and Usenet downloads through your VPN provider.
---

Tantalar can send its downloads through a WireGuard VPN, so that other people see the VPN's address instead of yours. If the VPN stops, the downloads stop too. They never switch to your normal connection by themselves.

Playing movies, loading posters and searching indexers still use your normal connection. So do [qBittorrent and SABnzbd](/use/download-apps/).

You need a VPN provider that offers WireGuard files. OpenVPN files do not work. You also need Tantalar in [Docker Compose](/install/docker/) on a server with Linux 5.6 or newer, which includes WireGuard. To see the version, run `uname -r`. If you started Tantalar with one `docker run` command, it [starts empty](/install/docker/#start-it-without-a-compose-file) when you change to Compose.

On a Mac, a Windows PC or Linux without Docker, use your VPN provider's own app instead. It covers the whole computer. If you manage Linux services yourself, **Control → Acquisition → VPN** also has steps for a **Linux service**.

## 1. Prepare Docker

:::caution
This step gives the Tantalar container more control over your server's network and turns off one of Docker's protections, AppArmor. Do it only if you want the VPN.
:::

1. Save [compose.vpn.yml](/examples/compose.vpn.yml) in the same folder as your `compose.yml`.
2. In that folder, tell Docker to use both files and start Tantalar again:

   ```sh
   echo "COMPOSE_FILE=compose.yml:compose.vpn.yml" >> .env
   docker compose up -d
   ```

3. Open **Control → Acquisition → VPN**. The page shows **Connect your VPN**.

If the page shows **Prepare the server** instead, Docker did not use the second file. Check that both files and `.env` are in the same folder, then run `docker compose up -d` again.

### On Unraid

1. Select the stack's icon, then **Edit Stack**. On the **Compose** tab, find the line `environment:`.
2. Paste these lines directly above it:

   ```yaml
       tmpfs:
         - /run/netns:rw,nosuid,nodev,noexec,size=1m
       cap_add:
         - NET_ADMIN
         - SYS_ADMIN
       security_opt:
         - apparmor=unconfined
   ```

3. Paste this line directly below it:

   ```yaml
         TANTALAR_INSTALL_VPN_TOOLS: "1"
   ```

4. Select **Okay**. Then select the stack's icon and **Compose Up**.

## 2. Connect

1. On your VPN provider's website, create a WireGuard configuration for Linux and download the `.conf` file.
2. On Tantalar's **VPN** page, choose the file under **WireGuard file**.
3. Under **Protect**, leave **Native Torrent** and **Native Usenet** ticked. These are Tantalar's own torrent and Usenet downloads. If you untick one, it uses your normal connection.
4. Select **Connect**.

When the page shows **Protected**, downloads go through the VPN. **Partly protected** means that only one of the two does.

If Tantalar refuses the file, the page shows why. It refuses extra lines, such as `PostUp`, `PostDown` or `Table`. Delete them in a text editor and choose the file again. `DNS` must be an IP address, and `AllowedIPs` must be `0.0.0.0/0`, with or without `::/0`.

### See the address yourself

Tantalar does not show which address other people see. A torrent address check shows it: a web page that gives you a magnet link and then lists the address that connects. [ipleak.net](https://ipleak.net/) has one.

1. On that page, select **Activate** under **Torrent Address detection**. Then right-click **this Magnet Link** and copy the link.
2. In Tantalar, open **Control → Acquisition → Torrents** and select **Add Torrent job**.
3. Type any **Title**, paste the link under **Magnet link, torrent URL or server path** and select **Add to Downloads**. Within about ten seconds, Tantalar says **Download provider rejected the job**. That is normal, because the link has no movie.
4. Go back to the web page. After a moment, a line with **IP:** appears under **Torrent Address detection**. It must not be the address that your server has without the VPN. If the server is in your home and you are too, that is the one under **Your IP addresses** at the top of the page. If you rent the server, your hosting provider shows it.

## If the page shows Blocked

The VPN does not work, so Tantalar has stopped the protected downloads. This can take three minutes to appear. When the VPN is back, the page usually shows **Protected** again by itself. If it does not, for example because Tantalar restarted in the meantime:

1. Check that your VPN account is active, then select **Retry connection**.
2. If that does not help, download a new file from your provider and select **Replace WireGuard file**. Choose the file and select **Connect**.

Downloads that were running when the VPN stopped may have failed. When the page shows **Protected**, open [Downloads](/use/downloads/) and select **Retry** on each failed row.

## Indexers on your home network

Protected downloads cannot reach your home network. If you run a program there that manages several indexers, searches still work, but **Grab** shows **The indexer could not provide the release file**. Add the indexer's own internet address instead, or turn off the VPN for that kind of download.

## Stop using the VPN

Without the VPN, other people can see your server's IP address. Turn off the **VPN** switch beside **Native Torrent** or **Native Usenet**, then select **Confirm direct connection**. To use the saved file again, turn the switch on.

To take back the extra permissions from step 1, first turn off both switches, or the protected downloads stop. Then delete the line `COMPOSE_FILE=compose.yml:compose.vpn.yml` from `.env` and run `docker compose up -d`. On Unraid, delete the lines that you pasted, select **Okay**, then select the stack's icon and **Compose Up**. The **VPN** page then shows **Prepare the server**.
