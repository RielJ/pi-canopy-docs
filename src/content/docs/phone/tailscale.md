---
title: Connect over Tailscale
description: Reach pi-canopy from a phone over HTTPS with Tailscale Serve, sign in without a pairing link, or fall back to plain HTTP. Includes the config.json network keys.
sidebar:
  order: 2
---

The pi-canopy server listens on `127.0.0.1`, so only this machine can open it. Tailscale Serve is the recommended way to reach it from a phone. The server stays on loopback, and the phone connects over HTTPS inside your tailnet.

These steps use the release server that `just canopy` runs on port 7420.

:::caution
Anyone with a paired device can make agents run shell commands on this machine. Read [Security](/phone/security/) before you open the server to another device.
:::

## Connect through Tailscale

You need Tailscale on this machine and on the phone, signed in to the same tailnet.

1. Keep `bind` on loopback. Leave it out of `~/.config/pi-canopy/config.json`, or set it to `127.0.0.1`.
2. Proxy your machine's tailnet name to the server port:

   ```sh
   tailscale serve --bg http://127.0.0.1:7420
   ```

   Tailscale Serve now answers at `https://<machine>.<tailnet>.ts.net` and forwards each request to port 7420. With `--bg`, it keeps running after you close the terminal and after a reboot. If HTTPS certificates are off in your tailnet, the command prints a link to turn them on. `tailscale serve status` shows the URL. Tailscale's [`tailscale serve` command reference](https://tailscale.com/docs/reference/tailscale-cli/serve) documents the syntax.

3. Set `publicUrl` in `~/.config/pi-canopy/config.json` to that URL. Keep the file's other keys.

   ```json
   {
     "publicUrl": "https://<machine>.<tailnet>.ts.net"
   }
   ```

4. Restart `just canopy`. The server logs `publicUrl is set: open the app at https://<machine>.<tailnet>.ts.net, not http://127.0.0.1:7420`.
5. From the pi-canopy repo, print a pairing link:

   ```sh
   pnpm canopy pair
   ```

   Or open the app menu in a browser that is already signed in at `publicUrl`, and choose **Pair a device**.

6. Scan the QR code with the phone's camera and open the link. The link works once and expires after 5 minutes, so make a new one for each device. [Pair a phone](/phone/pairing/) covers the dialog and the command.

The browser on this machine must pair again too. With an `https` `publicUrl`, the server renames its session cookie, so the session from `http://127.0.0.1:7420` no longer signs you in. Open the app at `publicUrl` and pair it with a new link.

`pnpm canopy pair` makes links for the server that uses `~/.local/share/pi-canopy`, the release's data directory. Set `PI_CANOPY_DATA_DIR` to pick another one.

## Sign in with Tailscale instead of a pairing link

With `tailscaleSignIn` on, a device that opens `publicUrl` through `tailscale serve` signs in without a pairing link. The server asks Tailscale which device and login made the request, using `tailscale whois`. It signs the device in only when the login is allowed and the device is not tagged.

By default, the allowed login is the one this machine is signed in to Tailscale with. Your own phone and laptop sign in. Devices shared with you from other accounts do not.

1. Set `tailscaleSignIn` next to `publicUrl` in `~/.config/pi-canopy/config.json`:

   ```json
   {
     "publicUrl": "https://<machine>.<tailnet>.ts.net",
     "tailscaleSignIn": true
   }
   ```

   To allow other logins, list them instead: `"tailscaleSignIn": { "logins": ["you@example.com"] }`.

2. Restart `just canopy`. The server logs `tailscale sign-in is on` with the number of allowed logins.
3. Open `publicUrl` on the phone. The app opens without the pair screen. In **Settings**, the **Global** tab, the **Devices** section shows the session under the device's Tailscale name.

Requests to `http://127.0.0.1:7420` never sign in this way, because they did not come through Serve. To sign out a device, revoke its session in **Devices**. The device then shows the pair screen, and it can sign in again only with a pairing link. A session that expires does not block the device.

Know these limits before you turn it on:

- Any program on this machine can open `publicUrl` and be signed in as you, including programs run by other accounts on the machine. Tailscale Serve sends your login with every request it proxies. Turn the setting off on a machine you share with people you do not trust.
- `bind` must stay `127.0.0.1`, `localhost`, or `::1`. The server refuses to start otherwise, because a device that could reach the server directly could forge the headers Serve adds.

## Connect over plain HTTP

Use this path only when Tailscale Serve is not an option. The traffic is plain HTTP, and the session cookie is not `Secure`. On a LAN, anyone on the network can read the traffic, including the session cookie. A tailnet IP is safer than a LAN IP, because Tailscale encrypts traffic between devices.

1. Remove `publicUrl` from `~/.config/pi-canopy/config.json`. When it is set, pairing links point at it.
2. Set `bind` to an address of this machine that the phone can reach. Use a LAN IP, or the tailnet IP that `tailscale ip -4` prints.

   ```json
   {
     "bind": "192.168.1.20"
   }
   ```

3. Restart `just canopy`. The server now listens only on that address, so open the app at `http://192.168.1.20:7420` on this machine too.
4. Run `pnpm canopy pair`, and scan the QR code with the phone. The link points at `http://192.168.1.20:7420`.

To reach the server by a name instead of the IP, such as the machine's MagicDNS name, add the name to `allowedHosts`.

## Stop proxying

To stop proxying, run `tailscale serve reset`. It removes every Tailscale Serve setting on this machine.

## Network keys in config.json

`~/.config/pi-canopy/config.json` holds the network keys below. The server reads them at startup, so restart it after a change. `pnpm canopy pair` and `pnpm canopy sessions revoke --all` read them too. If a value is invalid, the server refuses to start and names the key.

| Key               | Default       | What it does                                                                                                                                                                                                                                         |
| ----------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bind`            | `"127.0.0.1"` | The address the server listens on. It is always an allowed host.                                                                                                                                                                                     |
| `port`            | `7420`        | The port the server listens on. The `PI_CANOPY_PORT` environment variable overrides it.                                                                                                                                                              |
| `publicUrl`       | unset         | The origin that `tailscale serve` or another reverse proxy exposes the server at, such as `https://box.tailnet.ts.net`. It must be an `http` or `https` origin with no path. Pairing links use it, its hostname is an allowed host, and its origin is trusted. With `https`, the session cookie is `Secure`. |
| `allowedHosts`    | `[]`          | Extra `Host` header names the server answers to, such as a MagicDNS name. `127.0.0.1`, `localhost`, and `bind` are always allowed.                                                                                                                   |
| `tailscaleSignIn` | `false`       | `true` signs in devices that use this machine's Tailscale login and open `publicUrl` through `tailscale serve`. `{ "logins": [...] }` names the allowed logins. Needs `publicUrl` and a loopback `bind`.                                              |
| `trustedOrigins`  | `[]`          | Extra origins that may sign in and open the sync socket, such as the Vite dev server `http://127.0.0.1:5173`. The server always trusts `http://<host>:<port>` for every allowed host.                                                                |

The app writes the `settings` key of the same file from **Settings**.
