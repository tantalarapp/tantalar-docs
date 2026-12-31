---
title: Watch in a Jellyfin app
description: Play your Tantalar library on a TV, phone or tablet with an app made for Jellyfin.
---

Apps made for Jellyfin, another media server, can play your Tantalar library on a TV, phone or tablet. You do not need to install Jellyfin itself. For apps made for Emby, see [Watch in an Emby app](/use/emby-clients/).

## Turn it on

Jellyfin apps can connect after you add two lines to the settings file. On [Unraid](/install/unraid/) with our Compose file, this is done already.

:::caution
Never open port 8096 on your router. Passwords and movies cross this connection without encryption, so keep it on your home network. To watch from elsewhere, [use a private connection](/use/remote-playback/).
:::

1. Open the settings file as shown in [Change the settings file](/install/manage/#change-the-settings-file). Add these lines at the end:

   ```yaml
   jellyfin:
     enabled: true
   ```

2. Save the file and restart Tantalar, as shown there.
3. With Docker Compose, also open the port. In `compose.yml`, add this line under `ports`:

   ```yaml
         - "8096:8096"
   ```

   On a server with a public address, write `"127.0.0.1:8096:8096"` instead. Then run `docker compose up -d`.

   Without a Compose file, run `docker rm -f tantalar`, then your `docker run` command again with `-p 8096:8096` in it.

**Control → System → Jellyfin clients** now says **Listening on port 8096**.

[![The Jellyfin clients page, which says Listening on port 8096 and gives the server address](/screens/jellyfin.webp)](/screens/jellyfin.webp)

### If something else uses port 8096

This is often a Jellyfin server on the same computer.

- **Mac, Windows and Linux:** The **Jellyfin clients** page says **Not listening**. On that page, type `8098` in **Port for apps**, select **Save port** and restart Tantalar.
- **Docker Compose:** Docker says that the address or port is already in use. Write `"8098:8096"` in step 3. Then type `8098` in **Port for apps** on the **Jellyfin clients** page and select **Save port**, so that the page shows the right **Server address**.

Then use port 8098 in the app.

## Connect an app

| Your device | App |
| --- | --- |
| Apple TV, iPhone or iPad | Zuno, Infuse or Swiftfin |
| Mac | Zuno or Infuse |
| Android phone or tablet | Findroid |
| Android TV or Fire TV | The official **Jellyfin** app, from the app store on the TV |

The official Jellyfin app works only on Android TV and Fire TV. On phones, tablets, computers and LG TVs it does not open Tantalar. On a Windows or Linux computer, [watch in the browser](/use/player/).

1. In the app, add a Jellyfin server.
2. Type the **Server address** from **Control → System → Jellyfin clients**, such as `http://192.168.1.20:8096`. If you see `<server address>` in it, type [the address of the computer that runs Tantalar](/install/#open-tantalar) there. The app cannot find Tantalar by itself.
3. Type your Tantalar username and password. Quick Connect, the sign-in with a code, does not work.

You see the same libraries as in the browser.

## What works

Movies and episodes that the app can play arrive in full quality. Tantalar converts the others, to at most 1080p at home and 720p elsewhere. Findroid plays only original files, so [use the browser](/use/player/) for a movie that your phone cannot play.

If you keep [several copies](/use/versions/) of a movie, choose one in the app's version menu.

Your place in a movie, what you have watched and your favourites are the same in the app and in the browser. A heart on a season or an episode marks the whole series.

These parts stay in the browser:

- playlists
- similar titles and pages for actors
- subtitle files that lie beside a movie. Subtitles inside the movie work.
- everything in **Control**, even for administrators

While a movie is being converted, you cannot turn on its subtitles.

## Watch without a connection

On an Android phone or tablet, Findroid can download a movie or episode, for example for a flight.

1. At home, download the movie in Findroid and check that it plays.
2. Before you leave, turn on **Offline Mode** in Findroid's settings.
3. When you have a connection again, turn it off, close Findroid fully and open it again. Tantalar then saves your place.

## Sign an app out

1. Open **Control → System → Jellyfin clients** and find the device under **Signed-in devices**.
2. Select **Revoke**, then **Sign out app**.

The app is signed out, but movies that Findroid downloaded stay on the phone. The person can sign in again with their password. To prevent that, [reset the password](/use/users/#reset-a-password) or [deactivate the account](/use/users/#stop-somebodys-access).

## If the app cannot connect

- **Off** on the **Jellyfin clients** page means that Tantalar did not read the setting. Check the `jellyfin` lines and restart Tantalar.
- **Not listening** means that the port did not open. The page shows the reason, for example that [something else uses the port](#if-something-else-uses-port-8096).
- **Listening** means that Tantalar is ready. Check that the device is on your home network or [connected with Tailscale](/use/remote-playback/), that you typed the server's address and not `localhost`, and that the server's [firewall](/help/troubleshooting/#another-device-cannot-open-tantalar) allows port 8096.
