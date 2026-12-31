---
title: The player
description: Play movies and series in your browser, change sound, subtitles and quality, and fix a movie that does not play.
---

Select **Play** on a movie or episode. Tantalar remembers your place in your account, so next time you carry on where you stopped, on any device. To start again, drag the bar back to the beginning.

Move the mouse or tap the screen to show the controls. In a series or a playlist, two of them go to the previous and the next video.

[![The player with its controls. Subtitles, Settings, Info and full screen are at the bottom right](/screens/player.webp)](/screens/player.webp)

Film: [Sintel](https://durian.blender.org/), © Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

## Subtitles

Select **Subtitles** and choose a language. To use a subtitle file of your own, select **Open subtitle file…** and choose an SRT or VTT file of up to 5 MB. Only you see it, and only until you leave the movie. To keep a subtitle for everybody, an administrator can [put the file beside the movie](/use/playback/#add-a-subtitle-file-to-a-movie).

Tantalar cannot show picture subtitles (PGS or VobSub), which copies of discs often contain.

## Sound, quality and speed

Select **Settings**:

| Setting | What you can do |
| --- | --- |
| **Version** | Choose between [copies](/use/versions/) of the same movie, such as 1080p and 4K. You see this only when there is more than one. |
| **Audio** | Choose another language or sound track, if the file has more than one. |
| **Quality** | Choose the size of the picture, from 360p up to the size of the file. A smaller one helps on a slow connection. On a screen without HDR, an HDR movie [stays at 1080p or less](/use/playback/#settings), even if you choose more. |
| **Mode** | Leave it on **Auto**. **Direct play** sends the file as it is. **Convert** changes it, while you watch, into a form that your browser plays. |
| **Encoder** | Leave it on **Auto**. This chooses what converts the movie: the graphics card (**GPU**) or the processor (**Software**). |
| **Speed** | Play from 0.5× to 2×. |
| **Autoplay next** | Start the next episode, or the next title in a playlist, when this one ends. It is on by default. You do not see it for a single movie. |

Your choices here and under **Subtitles** last until you leave the player, so the next episode keeps them.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| Space or K | Play or pause |
| J or ← | Back 10 seconds |
| L or → | Forward 10 seconds |
| Shift + P | Previous video in a series or a playlist |
| Shift + N | Next video in a series or a playlist |
| M | Sound off or on |
| C | Subtitles on or off |
| F | Full screen on or off |
| ? | Show the shortcuts |
| Esc | Close the open panel |

## Send a movie to your TV with AirPlay

In Safari, an **AirPlay** button appears when an Apple TV or another AirPlay screen is nearby. The TV gets the movie directly from Tantalar, not from your browser. So open Tantalar at an address that the TV can reach too, such as `http://192.168.1.20:8790`, not at `localhost`.

For other TVs and streaming boxes, [use a Jellyfin app](/use/jellyfin-clients/).

## If a movie does not play

Select **Try again** first, and a second time if the message comes back. If that does not help, look for a part of the message here. Some of these words are in the smaller text below it.

| Message | What to do |
| --- | --- |
| "The browser blocked autoplay" | Select **Play**. |
| "no playable file" | The file has gone, or its disk is not connected to the server. Tell an administrator. |
| "If the hard disk was asleep" | Wait. This is normal for a hard disk that stops when nobody uses it. |
| "taking longer than usual" or "The video stopped loading" | Check that your device can still reach Tantalar. If it can, choose a smaller **Quality**. If a long movie stops part-way, ask an administrator to [raise **Transcode cache limit for each stream**](/use/playback/#settings). |
| "This browser could not play the video" | Set **Settings → Mode** to **Convert**. |
| "already converting as many videos as it can" | Wait until someone finishes, or ask an administrator to [raise the limit](/use/playback/#settings). |
| "within 12 seconds" | The server is too slow for this movie, or the file is damaged. Choose a smaller **Quality**, or ask an administrator about [a graphics card](/use/playback/#convert-with-a-graphics-card). |
| "Playback session ended on the server" | An administrator stopped the movie, or your device slept for more than a minute. **Try again** carries on. |

**Info** shows whether the movie is played as it is or converted, and why.
