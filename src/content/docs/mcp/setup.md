---
title: Connect an AI agent
description: Give your AI agent a key, and choose what it can see and do on your server.
---

This lets an AI agent, such as Claude Code, [use your server](/mcp/). You need an administrator account, and an agent that connects to MCP servers over HTTP and lets you add a header.

## Find the address

It depends on where the agent runs:

- **On the computer where you installed Tantalar, without Docker:** the address is `http://localhost:8642/`, and it already works. Go to [Make a key](#make-a-key).
- **On another computer, if Tantalar runs without Docker and you can sign in to its server with SSH:** run this command on the agent's computer and leave it open. The address is then `http://localhost:8642/` there too.

  ```sh
  ssh -L 8642:localhost:8642 YOU@YOUR-SERVER
  ```

- **In all other cases, and always with Docker:** first [open an address](#open-an-https-address).

## Open an HTTPS address

Tantalar accepts agents from another computer only through HTTPS, even inside your home. With Docker, an agent on the same computer needs HTTPS too. So you need a reverse proxy, a web server that gives other services an HTTPS address, such as Caddy or Nginx Proxy Manager. The guide of your proxy shows how to get an HTTPS address. If you have no proxy, it is easier to [install Tantalar without Docker](/install/), because an agent on the same computer then connects directly.

1. If Tantalar runs in Docker, open your Compose file. Under `ports`, copy the line for 8790 and change 8790 to 8642 in both places. Then run `docker compose up -d`.
2. In your reverse proxy, send an address of your own, such as `https://agents.example.com`, to port 8642 on the server. Do not add a sign-in page to this address, because an agent cannot use it. Do not open port 8642 on your router.
3. In **Control → Integrations → MCP**, select **Show server settings**, then **Show advanced settings**.
4. Change **Bind address** to `0.0.0.0`, so that the proxy can reach Tantalar. Skip this step only if the proxy and Tantalar run on the same computer, both without Docker.
5. Turn on **Traffic uses a trusted reverse proxy with TLS**.
6. In **Client endpoint**, enter your address, such as `https://agents.example.com/`.
7. Select **Apply configuration**. The page now shows **Server ready** and your address.

## Make a key

1. In **Control → Integrations → MCP**, enter a **Key name**, such as the name of your computer. If the key should stop working by itself, choose a date in **Expiry (optional)**. It stops at the start of that day, in UTC.
2. To change what the agent can see, select **Show connection permissions**. These three boxes are ticked at first:
   - `events.read`: the events, such as downloads and playback
   - `operations.read`: the state of the plugins, which every agent can also see in the health check
   - `config.read`: the server's configuration

   You can also tick `library.read` (your files), `acquisition.read` (managed titles and searches), `queue.read` (downloads) and `serving.read` (what each person watched). With `serving.read`, the key can also play your movies.
3. Select **Create read-only key**. Tantalar also tests your address.
4. When you see **Protocol test passed**, select **Copy configuration with key**. Tantalar does not show the key again after you leave the page.

## Let an agent make changes

This lets an agent add titles, start and control downloads, scan libraries and mark things as watched. An agent can misunderstand you, so allow only what you need.

1. In **Control → Integrations → MCP**, select **Show server settings**, then **Show advanced settings**.
2. Turn on **Enable the global mutation gate** and select **Apply configuration**.
3. [Make a key](#make-a-key). Under **Write scopes**, tick what the agent may change: `library.write`, `acquisition.write`, `queue.write` or `serving.write`. Then select **Create key with write scopes**.

To stop all changes at once, turn off **Enable the global mutation gate** and select **Apply configuration**. Programs that use the same key outside MCP keep their access until you revoke the key.

## Add it to your agent

Paste the configuration into your agent's MCP settings. If the agent asks for each part, enter the address, the header name `x-tantalar-key` and the key.

For Claude Code, run this instead. Take both values from the configuration that you copied: `YOUR_ADDRESS` is after `"url"`, and `YOUR_KEY` is after `x-tantalar-key`.

```sh
claude mcp add --scope user --transport http tantalar YOUR_ADDRESS --header "x-tantalar-key: YOUR_KEY"
```

Then ask: "Use Tantalar to check that every plugin works." The request appears in **Control → Audit → MCP calls**.

## Remove an agent

In **Control → Integrations → MCP**, select **Revoke** next to the key, then **Revoke key**. The server refuses new requests with that key. To keep access during a change, [replace the key](/use/integrations/#replace-a-key) first.

## Turn off the server for agents

Tantalar listens for agents on port 8642 of its own computer, even when no agent has a key. To stop that:

1. In **Control → Integrations → MCP**, select **Show server settings**.
2. Turn off **Enable Streamable HTTP**.
3. Select **Apply configuration**. The page now shows **No active endpoint**.

## Change the limits

At first, an agent can make 120 requests a minute, and one answer can be up to 1 MB and take up to 30 seconds.

1. In **Control → Integrations → MCP**, select **Show server settings**, then **Show advanced settings**.
2. Change **Requests per minute**, **Maximum result (bytes)** or **Timeout (ms)**.
3. Select **Apply configuration**.

## If it does not connect

| What you see | What to do |
| --- | --- |
| **Server needs attention** | Another program probably uses port 8642. Select **Show server settings**, enter another **Port**, such as `8643`, and select **Apply configuration**. Use that port in the address too. |
| "The server rejected the API key" | Make a new key. |
| "The endpoint did not accept the transport request" | Check that your reverse proxy runs and sends the address to port 8642. |
| The test passes, but the agent cannot connect | The test runs on the server. Check that the agent's computer can open the address too. |
| "insufficient scope" | The key lacks a permission. Make a new key with that box ticked. |
