---
title: Automate with flows
description: Make Tantalar run steps for you after an event or at set times, and test them first.
---

A flow runs steps for you when something happens in Tantalar, or at set times. It can pause downloads every evening, scan a library after a download, or send a message to your phone.

Only administrators can make flows, in **Control → Flows**.

## Make your first flow

This flow pauses your downloads every evening, so that they do not slow down what you watch.

1. Select **New flow** and change the name to `Evening pause`.
2. Choose **Schedule** and enter `daily 18:00`. The time is in UTC, not your local time: 18:00 in UTC is 19:00 in Berlin in winter and 20:00 in summer.
3. Select **Add block**, then **Pause downloads**.
4. Turn on **Enabled** and select **Save**.

The downloads stay paused until you resume them. To do that every night, make a second flow with `daily 23:00` and **Resume downloads**. A download that Tantalar adds after 18:00 still starts.

To check the flow now, select **Test run**. It shows **Dry run ok** and pauses nothing.

## Choose when it starts

- **Event:** pick one from the list, such as `import.completed`, which happens when Tantalar has added a download to your library. To run for one library only, select **Add filter**. Keep `{{event.payload.libraryName}}` and **equals**, and enter the library's name under **Compare with**. If you add more filters, all of them must match.
- **Schedule:** enter a time such as `every 15m`, `every 1h` or `daily 03:00`. Daily times are in UTC. If Tantalar is off at that time, the flow runs when Tantalar starts again.

## Choose what it does

| Block | What it does |
| --- | --- |
| **Rescan library** | Scans the library that the event is about. To scan at set times, [change the library's schedule](/use/jobs/) instead. |
| **Refresh metadata** | Fetches the details of the movie or series in the event again. |
| **Pause downloads** | Pauses the downloads that are running or waiting, or only the torrents or the Usenet ones. Downloads added later still start. This block and **Resume downloads** leave out downloads in [qBittorrent or SABnzbd](/use/download-apps/). |
| **Resume downloads** | Resumes the paused downloads, including those you paused yourself. |
| **Send webhook** | Sends a message with your own **Note** to a [webhook](/use/integrations/#send-events-to-another-program). Enter the webhook's ID, which you see next to it in **Control → Integrations → API and webhooks**. |
| **Add activity note** | Writes a note of your own, which you read in the flow's **History**. |
| **Condition** | Compares a detail of the event with a value that you enter. If they match, the blocks under **Then** run. If not, those under **Otherwise** run. |
| **Wait** | Waits 1 to 300 seconds. |
| **Custom HTTP request** | Sends a web request, for example [a message to your phone](#send-a-message-to-your-phone). |
| **Custom script** | Runs [a script that you put on the server](#allow-web-requests-and-scripts). |

[![A flow with an event, a condition and different blocks under Then and Otherwise](/screens/flow-editor.webp)](/screens/flow-editor.webp)

To switch a block off without deleting it, select it, turn on **Mute this block** and select **Save**.

## Use details from the event

An event brings details, such as the title of the movie that arrived. You can put them in a note or a message. For example, this flow writes a note with the title of each movie or episode that arrives:

1. Make a flow with the event `import.completed`.
2. Select **Add block**, then **Add activity note**.
3. In the **Message** field, replace the text with `Arrived: `. Then select `event.payload.title` under **Variables**. Tantalar adds `{{event.payload.title}}`, which becomes the title when the flow runs.
4. Turn on **Enabled** and select **Save**.

**Variables** lists the details of three events only: `import.completed`, `download.failed` and `tunnel.health.changed`. For another event, type the name yourself, such as `{{event.payload.libraryId}}` for `library.rescan.completed`. To find the names, open **Control → Audit → Trace**, select an event of that kind, then **Raw**.

To read a note, open the flow, select **History** and open a run marked **Live**, a real run and not a test. Then select **Show rendered values** under the note.

## Send a message to your phone

This works with an app that turns web requests into messages, such as [ntfy](https://ntfy.sh/).

1. [Allow the address](#allow-web-requests-and-scripts) of its server, such as `ntfy.sh`.
2. Make a flow with the event `download.failed`.
3. Select **Add block**, then **Custom HTTP request**. Leave **Method** on **POST**.
4. Under **URL**, enter the address that the app gives you, such as `https://ntfy.sh/YOUR-TOPIC`. With ntfy.sh, everybody who knows the topic can read your messages, so choose a name that nobody can guess.
5. Select **Add header**, then enter `Content-Type` and `text/plain`. Without it, the reason arrives in quotation marks.
6. Under **Body**, replace the text with `Download failed: ` and select `event.payload.error` under **Variables**.
7. Turn on **Enabled** and select **Save**.

For Discord, allow `discord.com` and enter the address of your Discord webhook under **URL**. In step 5, enter `application/json` instead of `text/plain`. In step 6, enter this **Body**:

```json
{"content":"Download failed: {{event.payload.error}}"}
```

## Test a flow

In the list above the blocks, choose a sample that fits the flow's event and select **Test run**. Tantalar goes through the steps without carrying them out, and actions show **Dry run ok**. With unsaved changes, the button says **Save and test run** and saves them first.

If the result says **Skipped: trigger did not match**, the sample does not fit the event. Choose another one. If none fits, turn on the flow and cause the event yourself, for example with a scan. Then look in **History**.

## Stop or delete a flow

In the list of flows, select **Pause** next to the flow. **Enable** starts it again. **Delete** removes the flow and its history.

## Start from a template

**From template** offers three flows. Each stays off until you turn on **Enabled**.

- **VPN drop guard** pauses all downloads when the [download VPN](/install/vpn/) goes down. When it comes back, all paused downloads resume.
- **Failed download triage** notes why a download failed.
- **4K import alert** notes each movie or episode that Tantalar adds in 4K, and fetches its details again. Other imports get a note with their quality.

## Allow web requests and scripts

Both are off at first. Add the lines you need at the end of the settings file, `tantalar.yaml`, and restart Tantalar. [Change the settings file](/install/manage/#change-the-settings-file) shows how.

```yaml
flows:
  http:
    allowHosts: ["192.168.1.20", "ntfy.example.com"]
  scripts:
    enabled: true
    dir: /home/anna/scripts
```

The bottom of the **Flows** page shows what is on.

In Docker, you can [set environment variables](/install/manage/#set-an-environment-variable) instead: `TANTALAR_FLOWS_HTTP_ALLOW_HOSTS` with the names and addresses separated by commas, and `TANTALAR_FLOWS_SCRIPTS_ENABLED` with the value `true`. A variable replaces the matching line of the file.

**Web requests** go only to the names and addresses in `allowHosts`. Leave out `http://` and the port there, but include them in the block's **URL**.

To keep a password out of the flow, put the whole header value, such as `Bearer YOUR_TOKEN`, in an environment variable. Its name must start with `TANTALAR_FLOW_SECRET_` and end with a word of your own in capitals, such as `NTFY`. [Set an environment variable](/install/manage/#set-an-environment-variable) shows how. In the block, select **Add secret header**, then enter the header's name, such as `Authorization`, and `env:` followed by the name of the variable, without a space.

**Scripts** work on a Mac, on Linux and in Docker, but not on Windows. They can read and change every file that Tantalar can, so add only those you trust. Put them in one folder, give its full path in `dir`, and make them executable with `chmod +x`. In the block, choose the file under **Script**. To give the script a detail of the event, select **Add argument**. Select the new field, then a name under **Variables**.

In Docker, leave out the `dir` line. Make a folder called `scripts` next to your Compose file, put your executable scripts in it, and copy it into the container. Copy it again after each change:

```sh
docker compose cp scripts tantalar:/config/
```

On Unraid, put the folder in `/mnt/user/appdata/tantalar/config` instead.

## Limits

- A flow has up to 20 blocks. Its event or schedule counts as one. A condition cannot contain another condition.
- A run stops at the first step that fails, or after 60 seconds, not counting waits.
- An error answer to a web request does not stop the run. Its step in **History** shows **ok: false**.
- A web request stops after 5 seconds, and a script after 15. With **Timeout (ms)**, you can raise that to 15 seconds for a web request and 30 for a script.
- **History** keeps the last 200 runs of each flow, including test runs.
