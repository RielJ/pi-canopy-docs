---
title: Security
description: What pi-canopy agents can do on your machine, who can direct them, what the server checks on each request, and how to lock everything down.
sidebar:
  order: 3
---

:::caution
pi-canopy agents run real tools on this machine. They run shell commands and edit files with your user's permissions, and anyone with a paired device can make them run commands. Keep `bind` on `127.0.0.1` unless another device needs to connect. Never expose the port to the internet. If you lose a paired device, [revoke it](/phone/pairing/) at once.
:::

## What an agent can do

Each agent is a Pi coding agent that runs as your user on your machine. It can read and write any file you can, and it can run any command you can. pi-canopy does not sandbox it. A branch builds in its own git worktree, which keeps its edits apart from your working tree, but the worktree is not a security boundary.

pi-canopy itself never pushes. A feature reaches your base branch only when you graft it, and that is a local merge.

## Who can direct the agents

Anyone who can sign in to the server can send messages to the agents, and each message can lead to a command. So a paired device has the same power over this machine as you have at its terminal.

Treat each of these as a key to your machine:

- A pairing link, until it is used or expires after 5 minutes. A link in a chat message, a screenshot, or a shell history is a credential.
- A device session. It lasts 30 days and renews while the device uses the app.
- With `tailscaleSignIn` on, any program on this machine that can open `publicUrl`. [Connect over Tailscale](/phone/tailscale/) lists the limits.

## Where the server listens

The server binds to `127.0.0.1` by default, so only processes on this machine can reach it. Tailscale Serve keeps that: the proxy runs on this machine and forwards to loopback, and the phone reaches the proxy over an encrypted tailnet connection.

Setting `bind` to another address opens the port to every device that can reach that address. On a LAN, that traffic is plain HTTP, and the session cookie is readable by anyone on the network. Do not do this on a network you do not control. Never forward the port from a router or expose it to the internet.

## What the server checks

The server checks each request before it does any work:

- **Host.** The `Host` header must name `127.0.0.1`, `localhost`, `bind`, the `publicUrl` host, or a name in `allowedHosts`. Any other host gets a 403 with `Host not allowed`. This blocks DNS-rebinding attacks, where a web page tricks your browser into sending requests to a local server under another name.
- **Origin on the sync socket.** The live connection at `/ws` accepts only a browser `Origin` that is trusted: `http://<host>:<port>` for each allowed host, `publicUrl`, and any `trustedOrigins`. A missing or unknown origin gets a 403 with `Origin not allowed`.
- **Session.** Every `/api` route and the sync socket need a valid device session. Without one, the server answers 401.

The session cookie is `HttpOnly` and `SameSite=Strict`. With an `https` `publicUrl`, it is also `Secure`.

## Lock everything down

If you lose a phone, or you are not sure who has a link, sign out every device from this machine:

```sh
pnpm canopy sessions revoke --all
```

The command works whether the server is running or stopped. A revoked device gets a 401 on its next request, and its live connection closes. Unused pairing links stop working too. It also signs out the browser on this machine, so pair it again with `pnpm canopy pair`.

To revoke one device, or all but the current one, use the **Devices** section in Settings. [Pair a phone](/phone/pairing/) shows where.

To stop reaching the server from other devices, remove `publicUrl` and `bind` from `~/.config/pi-canopy/config.json`, run `tailscale serve reset`, and restart the server.
