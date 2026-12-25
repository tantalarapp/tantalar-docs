---
title: Playback settings
description: See who is watching, limit streaming quality, and let a graphics card do the heavy work.
---

**Control → Playback** shows who is watching and decides how hard the server works to play a movie.

Browsers can play many MP4 files as they are. Tantalar calls this **direct play**, and it costs the server almost nothing. Tantalar converts other movies while you watch, which it calls a **transcode**. That is light work when your browser can show the picture as it is, as with many MKV files. It is heavy work when Tantalar must convert the picture too, as with many 4K movies.

## See who is watching

**Sessions** lists every movie that is playing, with the viewer, the browser or app and the position.

To end a movie, select **Stop session** and confirm. **Stop transcode** does the same for one that is being converted. The viewer can start it again.

A Jellyfin app that plays the original file carries on. To end that, [sign the app out](/use/jellyfin-clients/#sign-an-app-out).

## Settings

Change the settings under **Playback policy**, then select **Apply policy**. They apply to the next movie that someone starts.

| Setting | Default | What it does |
| --- | --- | --- |
| **Prefer direct play** | On | Plays a file as it is when the browser can. Off converts everything that people watch in a browser. |
| **Local bitrate ceiling** | 40000 kbps | The most data per second for a converted movie on your home network. Lower it if your network is slow. |
| **Remote bitrate ceiling** | 8000 kbps | The same for people who [watch from elsewhere](/use/remote-playback/). Keep it below the upload speed of your internet connection. |
| **Maximum concurrent transcodes** | 2 | How many movies the server converts at the same time, up to 32. A viewer who starts one more sees an error. |
| **Hardware acceleration** | Automatic safe default | Uses a graphics card when Tantalar can, otherwise the processor. **Software only** always uses the processor. |
| **Default audio language** | `und` | The language of the sound track to start with, as a code such as `en` or `eng`. `und` means the one that the file prefers. |
| **Subtitle handling** and **Default subtitle language** | **Viewer chooses**, `und` | **Prefer saved language** turns on subtitles in this language when a movie has them. With **Viewer chooses** and **Off by default**, viewers [turn them on themselves](/use/player/#subtitles). |
| **Idle session timeout** | 60 seconds | Ends a session when the viewer's device stops answering for this long. |
| **Transcode cache limit for each stream** | 10 GB | Disk space for each movie that is being converted. |

If long movies stop part-way, raise **Transcode cache limit for each stream**. That happens in Safari, on an iPhone or iPad and in Jellyfin apps, and in every browser if Tantalar runs on Windows. At home, a higher limit can also give converted movies a better picture.

After you change a ceiling, Tantalar also converts files above it that the browser could play as they are. Jellyfin apps still get such files as they are, unless the viewer chooses a smaller quality in the app.

Unless a viewer chooses a **Quality** in the player, a converted picture is at most 1080p at home and 720p elsewhere. "At home" means that the viewer has a private address, such as `192.168.1.20`. Somebody who [watches from elsewhere with Tailscale](/use/remote-playback/) usually counts as elsewhere. On [a server with a public address](/use/remote-playback/#on-a-server-with-a-public-address), that person counts as at home.

If you use a reverse proxy, a program that gives Tantalar its own web address, it must send the viewer's address in the `X-Forwarded-For` header, as Caddy and Nginx Proxy Manager do. Without the header, everyone counts as at home. With it, you can count as elsewhere even on your own network, so use an address such as `http://192.168.1.20:8790` there.

To see whether one movie would be converted, and why, go to **Playback compatibility check**. Type its name in **Catalog item**, choose it and select **Check playback**.

## Convert with a graphics card

A graphics card takes the conversion work off the processor. On a Windows or Linux computer, install the card's driver and restart Tantalar. A Mac needs no driver. Tantalar tests the card at each start. **GPU acceleration**, on the same page, shows the result:

| You see | What converts movies |
| --- | --- |
| **NVENC ready** | An NVIDIA card |
| **Quick Sync ready** | Intel graphics |
| **VAAPI ready** | Intel or AMD graphics on Linux |
| **VideoToolbox ready** | The graphics of your Mac |
| **No verified GPU encoder** | The processor |

**GPU readings unavailable** is normal for every card that is not from NVIDIA.

On Linux, Intel and AMD graphics are often closed to normal users. If you did not install as root, run `sudo usermod -aG video,render "$USER"` and restart the computer.

In Docker, you need a [Compose file](/install/docker/), and you must share the card with Tantalar first. On Unraid, [edit the stack](/install/unraid/#3-choose-your-folders) and select **Compose Up** instead of running the last command.

### Intel or AMD in Docker

The server must run Linux, and `ls /dev/dri` must list `renderD128`.

1. In your Compose file, add these lines to the `tantalar` service:

   ```yaml
       devices:
         - /dev/dri:/dev/dri
   ```

2. Restart Tantalar:

   ```sh
   docker compose up -d
   ```

**GPU acceleration** now says **VAAPI ready** or **Quick Sync ready**. If it does not, the image may have no driver for your card yet, and the processor does the work.

### NVIDIA in Docker

1. On the server, install the NVIDIA driver and the [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html), and do the **Configuring Docker** steps on that page.
2. In your Compose file, add these lines to the `tantalar` service:

   ```yaml
       runtime: nvidia
       environment:
         NVIDIA_VISIBLE_DEVICES: "0"
         NVIDIA_DRIVER_CAPABILITIES: compute,video,utility
   ```

   If the service already has an `environment` section, add the two lines there. `0` is the first card.

3. Restart Tantalar:

   ```sh
   docker compose up -d
   ```

**GPU acceleration** now says **NVENC ready**. If it does not, run `nvidia-smi` on the server. When that does not list the card, repeat step 1.

## Add a subtitle file to a movie

Put the file beside the movie and give it the same name, with the language before the ending: `Sintel (2010).en.srt` for `Sintel (2010).mkv`. SRT and VTT files of up to 5 MB work. The subtitle appears in the player the next time someone starts the movie.

## Turn off Media

If everyone watches in another app, turn off the **Tantalar Media** switch. People can then no longer browse or play in the browser. Control and Jellyfin apps keep working.
