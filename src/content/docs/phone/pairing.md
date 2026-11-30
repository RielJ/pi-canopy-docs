---
title: Pair a phone
description: Pair a phone or another browser with pi-canopy using a one-time link or a QR code, and list or revoke paired devices.
sidebar:
  order: 1
---

pi-canopy has no passwords. A device gets in with a pairing link that works once. This page shows how to pair a phone, and how to list and revoke the devices that are paired.

The phone must be able to reach the server first. By default the server listens only on `127.0.0.1`, an address no other device can open. If you have not set that up, follow [Tailscale Serve](/phone/tailscale/) and come back here.

## Pair a phone

1. In the browser on this machine, open the app menu with the **More** (**...**) button at the top right.
2. Choose **Pair a device**. The dialog shows a QR code.
3. On the phone, scan the QR code with the camera.
4. Open the link that the camera offers. The phone opens pi-canopy and is signed in.

If you cannot scan the code, select **Copy** under **Or open this link on the device**, and send the link to the phone.

The dialog shows **Expires in** with a countdown. A link works once and expires after 5 minutes. When it expires, the QR code fades and a **New link** button appears. Each device needs its own link.

:::note
If the dialog says **Your phone can't reach this server yet**, the link points at `127.0.0.1`. The dialog lists two steps: run `tailscale serve --bg` with the server's address, and set `publicUrl` in `~/.config/pi-canopy/config.json`. [Tailscale Serve](/phone/tailscale/) covers both.
:::

## Pair from the terminal

To print a link without a browser, run this from the pi-canopy repo:

```sh
pnpm canopy pair
```

In a terminal, the command prints the link, its expiry time, and a QR code. When you pipe the output, it prints only the URL, so `pnpm canopy pair | pbcopy` copies the link. The command works whether the server is running or stopped.

The server also prints a pairing link at startup. A device with no session shows the **Pair this device** screen, which tells you where to get a link.

## What the phone gets

A used link becomes a device session. The session is a cookie in the phone's browser. It lasts 30 days and renews while you use the app. After 30 days without use, the phone shows **Pair this device** again, and you pair it with a new link.

The phone opens the same app. Here is the **Canopy** page on a phone.

![The Canopy page on a phone, showing a tree of threads with the statuses Done, Checking, Your turn, and Waiting on sibling.](../../../assets/screens/phone/phone-canopy.png)

## List the paired devices

1. Open the app menu and choose **Project settings**. The menu shows this item only inside a project.
2. Select the **Global** tab.
3. Find the **Devices** section. Its **Pair a device** button opens the same dialog as the app menu.

Each row shows the browser, the date it signed in, and when it was last active. Your current browser has a **This device** badge. A device that signed in with Tailscale shows its Tailscale name before the browser name.

The server lists devices only for a session paired in the last day. If the section says so, pair this device again with a new link.

## Revoke a device

To sign out one device, select **Revoke** on its row in **Devices**. You cannot revoke the browser you are using from this list.

To sign out every other device, select **Sign out all other devices**, then confirm with **Sign out others**. This device stays signed in.

To sign out every device, including this machine's browser, run:

```sh
pnpm canopy sessions revoke --all
```

The command prints `Revoked 3 device sessions. Every device must pair again.`, with your own count. It works whether the server is running or stopped. A revoked device gets a 401 on its next request, and its live connection closes at the next heartbeat. Unused pairing links stop working too. Pair this machine's browser again with `pnpm canopy pair`.
