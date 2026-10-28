---
title: Connect an AI agent with MCP
sidebar:
  order: 1
---

Tantalar exposes an MCP server for compatible AI clients. Start with read-only access. Tool availability depends on enabled server capabilities.

## Create a connection

1. Open **Administration → Integrations → MCP**.
2. Create a read-only key.
3. Run the protocol test.
4. Choose **Copy configuration with key**.
5. Paste it into the client's private MCP configuration.
6. Test the connection from that client.

The client must support Streamable HTTP and custom headers. Authentication uses the `x-tantalar-key` header. The explicit copy contains a credential. The displayed template and placeholder-only copy do not contain it.

**Clear key** removes the credential from the setup form. It does not replace key revocation. Revoke a compromised or unused key through key management.

## Remote clients

A passing server-side protocol test does not prove a remote client can connect. Loopback refers to the server or container itself.

Use **Remote access setup** for a trusted HTTPS reverse proxy. Preserve `x-tantalar-key`. Configure the HTTPS client endpoint and enable a non-loopback bind only behind that proxy. Do not expose the MCP listener directly.

## Read-only scope

Keep mutation tools disabled. Grant only the read scopes needed for the client. A key's permissions and the server's enabled tools both apply. The MCP interface does not offer unrestricted commands or account administration.

Do not paste keys into prompts, screenshots or public issues. Inspect audit activity when diagnosing an unexpected call.
