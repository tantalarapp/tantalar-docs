---
title: API keys and webhooks
description: Let your own scripts and other programs read from Tantalar, control it and get its events.
---

With an API key, your own scripts and other programs can read from Tantalar, add movies and series, and control downloads. With a webhook, Tantalar tells them when something happens. Only administrators can set these up.

## Make an API key

Give a key only to programs you trust.

1. Open **Control → Integrations → API and webhooks**.
2. Select **New API key**. Enter a **Key name** that tells you which program uses it.
3. If the key should stop working by itself, enter a date in **Expires (optional)**, such as `2027-12-31`. It stops at the start of that day, in UTC.
4. Tick the scopes, which are what the key may do, under **Read access** and **Write access**. Tick only what the program needs.
5. Select **Create key**, then **Copy key**. Tantalar shows the key only once.

| Scope | What the key can do |
| --- | --- |
| `events.read` | Read the events on your server, past and live. |
| `plugins.read` | List the plugins and their state. |
| `plugins.invoke` | Run any plugin operation. This is close to full control of the server. |
| `operations.read`, `config.read` | Not for scripts. An AI agent gets its key in [Connect an AI agent](/mcp/setup/). |
| `library.read` | List your libraries, their files and the last scans, without the folders on your server. |
| `library.write` | Scan a library. |
| `acquisition.read` | Search for movies and series, and list your managed titles, the wanted ones and their releases. |
| `acquisition.write` | Add and change managed titles, search for releases and start downloads. |
| `queue.read` | Read the list of downloads. |
| `queue.write` | Pause, resume, retry, reorder and remove downloads. |
| `serving.read` | See what each person watched, and play what they can play. |
| `serving.write` | Change what each person has watched, and where they stopped. |

A key cannot delete your files, change the server's settings or manage accounts, unless it has `plugins.invoke`.

## Use the key

Send it in the `Authorization` header. This asks for the ten newest library events:

```sh
curl -H "Authorization: Bearer YOUR_KEY" \
  "http://YOUR-SERVER:8790/api/v1/events?limit=10&typePrefix=dev.tantalar.event.library."
```

`limit` is the number of events, and `typePrefix` keeps only those whose name begins with that text.

<div class="settings">

| Address | Scope | What you get |
| --- | --- | --- |
| `GET /api/v1/events` | `events.read` | Events, newest first. 100 at a time, or up to 500 with `limit`. |
| `/api/v1/events/feed` | `events.read` | A WebSocket, a connection that stays open and sends each new event. |
| `GET /api/v1/plugins` | `plugins.read` | The plugins on the server. |
| `GET /api/v1/queue` | `queue.read` | The downloads. Each one has a `title`, a `jobId` and a `state`. |
| `POST /api/v1/queue/JOB_ID/actions` | `queue.write` | Changes one download. |

</div>

To change a download, use a key with both `queue.read` and `queue.write`. Ask for the list and find the `jobId` of the download. Its `state` is `queued`, `downloading`, `paused`, `completed` or `failed`. With the program `jq`, this command shows the `jobId` of each download that is running:

```sh
curl -s -H "Authorization: Bearer YOUR_KEY" "http://YOUR-SERVER:8790/api/v1/queue" \
  | jq -r '.jobs[] | select(.state == "downloading") | .jobId'
```

This pauses one download that is running:

```sh
curl -X POST -H "Authorization: Bearer YOUR_KEY" -H "Content-Type: application/json" \
  -d '{"action":"pause"}' "http://YOUR-SERVER:8790/api/v1/queue/JOB_ID/actions"
```

The other actions are `resume`, `retry`, `remove` and `prioritize`. `remove` always keeps the downloaded files. To delete them too, use **Remove** in [Downloads](/use/downloads/#pause-retry-or-remove). `prioritize` also needs a number. Downloads with a lower number start first, and 1 is the front of the queue: `{"action":"prioritize","priority":1}`.

`401` means that the key is wrong, expired or revoked. `403` means that it lacks the scope, or that no key may do this.

## Replace a key

1. Select **Rotate** beside the key, then **Create replacement**. The replacement keeps the permissions and expiry date.
2. Select **Copy replacement** before you leave the page. You cannot see the value again.
3. Install and test the replacement in each program that uses the original. Both keys work at this point.
4. Tick the box to confirm installation. Select **Revoke original key**.

If you need more time, select **Keep both and close**. Revoke the original when each program uses the replacement. Have one administrator change a key at a time.

## Revoke a key

Select **Revoke** next to the key, then **Revoke key**. The server refuses new requests with that key. You cannot restore it.

## Send events to another program

A webhook sends every event to a web address that you choose. Your program uses a secret, a long random text, to check that a message comes from your server.

1. Make a secret, for example with `openssl rand -hex 32`. [Set an environment variable](/install/manage/#set-an-environment-variable) with a name such as `MY_WEBHOOK_SECRET` and the secret as its value.
2. Open **Control → Integrations → API and webhooks**.
3. Select **New webhook**. In **Destination URL**, enter the address of your program, such as `http://192.168.1.20:9000/tantalar`.
4. In **Signing secret variable name**, enter the name `MY_WEBHOOK_SECRET`, not the secret itself.
5. Select **Add webhook**, then **Test delivery** next to its address.

If the line under the address says **delivered (status 200)**, your program got the message. If it says **signing env var missing**, Tantalar does not have the secret. Check the name, then do step 1 again.

To stop sending, select **Delete** next to the address. Tantalar deletes it at once.

The `type` in each message is the name of the event, and `payload` holds its details. These are the most useful ones:

| Begins with | Sent when |
| --- | --- |
| `dev.tantalar.event.download.` | A download starts waiting, makes progress, finishes or fails. |
| `dev.tantalar.event.import.` | Tantalar adds a download to your library, or fails to. |
| `dev.tantalar.event.library.` | A library is added, changed or checked, or a scan finishes. |
| `dev.tantalar.event.playback.` | Someone starts, continues or stops watching. |
| `dev.tantalar.event.tunnel.health.changed` | The VPN goes down or comes back. |

The **Operation** column in **Control → Audit → Trace** shows the exact name of each event. To see its details, select the event, then **Raw**. To send only some events, use a [flow](/use/flows/) with a **Custom HTTP request** instead of a webhook. Flows show the same events with short names, such as `import.completed`.

## Check a message

Each message is a `POST` request with the event as JSON. The `x-tantalar-signature` header looks like `t=1798164779,v1=1fb148cc…`.

To check it, take the number after `t=`, a full stop and the unchanged request body. Calculate their HMAC-SHA256 with your secret. The result, in hexadecimal, must equal the text after `v1=`.

Answer with any `2xx` code within 10 seconds. If you do not, Tantalar tries three more times, one straight after the other, then gives up on that event.
