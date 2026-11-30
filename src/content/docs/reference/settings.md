---
title: Settings
description: Every option on the Settings page, and every key in config.json that you can edit.
sidebar:
  order: 3
---

pi-canopy keeps settings at two levels. Global settings apply to every project. Project settings apply to one project and override the global value. This page lists both, then the network keys that only the `config.json` file holds.

To open the page, choose **⋯** and then **Project settings**. The page has two tabs, **Project** and **Global**.

## Where settings are stored

The server stores settings under `~/.config/pi-canopy`. It never writes to your repository.

| Level | File |
| --- | --- |
| Global | The `settings` key of `~/.config/pi-canopy/config.json` |
| Project | `~/.config/pi-canopy/projects/<id>.json` |
| Network | The other keys of `~/.config/pi-canopy/config.json`. See [Network settings](#network-settings). |

Each tab ends with a **Project config** or **Global config** section. It shows the whole file as JSON. The page checks the JSON before it saves it.

## Project tab

| Section | What it holds |
| --- | --- |
| **General** | The project's name, base branch, default model, default mode, and build limit. |
| **Skills** | The mode of each skill for this project. |
| **Extensions** | The switch of each extension for this project. |
| **Project config** | The project file as JSON. |
| **Danger zone** | **Remove project**. |

### General fields

| Field | What it does |
| --- | --- |
| **Name** | The project's name in the app. |
| **Base branch** | The branch that feature branches start from and merge back into. |
| **Default model** | The model a new thread starts with. **Global default** uses the global setting. |
| **Default mode** | **Discuss** or **Build** for the head of a new root. **Global default** uses the global setting. |
| **Build limit** | How many builds run at once in this project. Empty uses the global **Default build limit**. |

### Project config only

`driverWaveCap` sets how many waves a Grow driver launches before it stops waking itself. The default is 5. The form does not show it. Edit it in **Project config**.

### Remove project

**Remove project** hides the project in the app. Its folder, branches, and worktrees stay on disk. Adding the same folder again restores the project.

The server refuses to remove a project while work is live. The dialog then lists the blocking threads with a reason (**Running**, **Queued**, **Merge conflict**, or **Driver awake**). Choose **Stop all**, then try again.

## Global tab

| Section | What it holds |
| --- | --- |
| **General** | The default build limit, default model, default mode, and browse roots. |
| **Skills** | The mode of each skill for every project. |
| **Extensions** | The switch of each extension for every project. |
| **Devices** | The browsers paired with this server. |
| **Global config** | The global settings as JSON. |

### General fields

| Field | Default | What it does |
| --- | --- | --- |
| **Default build limit** | 2 | Builds that one project runs at once when it sets no build limit of its own. The value is per project, not a total across projects. It must be a whole number, 1 or more. |
| **Default model** | **pi default** | The model for new threads. **pi default** uses the default model in `~/.pi/agent/settings.json`. |
| **Default mode** | **Discuss** | The mode of a new root's head. |
| **Browse roots** | Your home folder | The folders that **Add project** may list, one absolute path per line. |

## Skills

The **Skills** section lists the skills that pi-canopy finds in `~/.pi/agent/skills` and `.agents/skills`. Each skill has one of three modes.

| Mode | What it does |
| --- | --- |
| **Auto** | The skill is in the agent's skill catalog. The agent loads it when a task matches. |
| **Manual** | The skill is not in the catalog. It loads only when you pick it with `/` or type `/skill:<name>`. |
| **Off** | The skill never loads. |

A skill with no mode at any level is **Manual**. On the **Project** tab, a mode overrides the global one for that project.

Two filter groups narrow the list. **All**, **Global**, and **Local** filter by where the skill lives. **Off**, **Manual**, and **Auto** filter by mode. Press the chosen mode again to show every mode. The counts on each group follow the other group.

## Extensions

The **Extensions** section lists the pi extensions that pi-canopy finds in `~/.pi/agent/extensions`, in `.pi/extensions`, and in pi packages. Each extension has an on or off switch.

- An extension with no switch at any level is off.
- A project switch overrides the global switch. The reset action on a project row removes the override.
- Changes apply to new threads.

Each row has badges for its scope, its source, and its support level. The level comes from a recording run the first time you enable the extension. A row can also list the API calls that pi-canopy skips for that extension.

| Support level | Meaning |
| --- | --- |
| **Supported** | The recording run found the extension supported. |
| **Partial** | The recording run found the extension partly supported. |
| **Unsupported** | The recording run found the extension unsupported. |
| **Not checked yet** | The extension has not been enabled yet, or its file changed since the last run. |

The server loads extension tools when it starts. After you enable an extension, or install or update one, a banner reads **Restart to load new tools**. Choose **Restart** to open a dialog that lists the runs in progress. Those runs pause and resume after the restart.

If the server was not started by a `just` recipe, it cannot start itself again. The dialog then says so, and you stop and start the server in its terminal.

### Add, update, and uninstall

Each of the two sections has an **Add** button. It installs a skill or a package into the scope of the current tab. A package install can run scripts on your computer, and the dialog warns you before it does.

**Check for updates** looks for newer versions. Nothing is checked until you press it. A row that pi-canopy installed then shows **Update**. Rows that pi-canopy installed also show **Uninstall**.

## Devices

The **Devices** section lists the browsers paired with this server. Each row shows the browser, when it signed in, and when it was last active. A device that signed in through Tailscale also shows its Tailscale name. Your own browser carries a **This device** badge.

| Control | What it does |
| --- | --- |
| **Pair a device** | Opens the dialog with a QR code and a single-use link. |
| **Revoke** | Signs out one other device. It then needs a new pairing link. |
| **Sign out all other devices** | Signs out every device except this one, after a confirmation. |

The server lists devices only for a session that was paired in the last day. If your session is older, the section says to pair this device again. To sign out every device from a terminal, including this one, run [`pnpm canopy sessions revoke --all`](/reference/cli/). [Pair a phone](/phone/pairing/) covers the full flow.

## Updates

Updates to pi-canopy itself are in the **⋯** menu, not in Settings.

- **Reload** loads the page again.
- **Update to `<sha>`** builds a release of `main` and installs it. It shows only for a server that runs a release with `just canopy` and knows its repository. The row then shows **Building**, then **Restarting…**, and the page reloads when the new release answers.
- **Update failed** opens the build log. **Try again** starts the update again.
- **Up to date · Reload** shows when the running release is the latest one.

See [Command line](/reference/cli/) for the same update from a terminal.

## Network settings

The server reads these keys from `~/.config/pi-canopy/config.json` at startup. Restart the server after a change. `pnpm canopy pair` and `pnpm canopy sessions revoke --all` read them too. If a value is invalid, the server refuses to start and names the key.

| Key | Default | What it does |
| --- | --- | --- |
| `bind` | `"127.0.0.1"` | The address the server listens on. It is always an allowed host. |
| `port` | `7420` | The port the server listens on. `PI_CANOPY_PORT` overrides it. |
| `publicUrl` | unset | The origin that `tailscale serve` or another reverse proxy exposes the server at, such as `https://box.tailnet.ts.net`. It must be an `http` or `https` origin with no path. Pairing links use it, its hostname is an allowed host, and its origin is trusted. With `https`, the session cookie is `Secure`. |
| `allowedHosts` | `[]` | Extra `Host` header names the server answers to, such as a MagicDNS name. `127.0.0.1`, `localhost`, and `bind` are always allowed. |
| `tailscaleSignIn` | `false` | `true` signs in devices of this machine's Tailscale login that open `publicUrl` through `tailscale serve`. `{ "logins": ["you@example.com"] }` names the allowed logins instead. It needs `publicUrl` and a loopback `bind`. |
| `trustedOrigins` | `[]` | Extra origins that may sign in and open the sync socket, such as the Vite dev server `http://127.0.0.1:5173`. The server always trusts `http://<host>:<port>` for every allowed host. |

[Tailscale Serve](/phone/tailscale/) shows how to use `publicUrl`, `tailscaleSignIn`, and `bind` together. [Security](/phone/security/) explains the risks of changing them.
