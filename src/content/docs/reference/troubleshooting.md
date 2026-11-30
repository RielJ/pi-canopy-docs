---
title: Troubleshooting
description: Symptoms, causes, and fixes for pairing, startup, build queue, worktree, and update problems.
sidebar:
  order: 4
---

Each entry gives the symptom, the cause, and the fix. The entries come from the messages and behavior of the server and the web app.

## Pairing and sign-in

### The page shows "Pair this device"

**Symptom.** The app shows **Pair this device**, and sometimes the line "This device was signed out."

**Cause.** The browser has no valid session. A session ends when someone revokes it in **Settings**, when you run `pnpm canopy sessions revoke --all`, or when the browser never paired. A revoked device gets a 401 on its next request.

**Fix.** Open a new pairing link. The server prints one at startup. To make another, run `pnpm canopy pair` in the repository, or open **⋯** and choose **Pair a device** in a browser that is still signed in.

### The pairing link does not work

**Symptom.** The link opens the pair screen again, or the app does not sign in.

**Cause.** A pairing link works once and expires after 5 minutes.

**Fix.** Run `pnpm canopy pair` and use the new link. Make one link for each device.

### The browser on this machine signed out after you set `publicUrl`

**Symptom.** After you set an `https` `publicUrl`, `http://127.0.0.1:7420` shows **Pair this device**.

**Cause.** With an `https` `publicUrl`, the server renames its session cookie. The old session no longer counts.

**Fix.** Open the app at `publicUrl` and pair the browser with a new link. [Tailscale Serve](/phone/tailscale/) covers the setup.

### Settings says the server lists devices only for a recent session

**Symptom.** **Devices** shows "The server lists devices only for a session paired in the last day. Pair this device again to see them."

**Cause.** The server refuses to list devices for a session older than one day.

**Fix.** Pair this browser again with `pnpm canopy pair`.

### A device on your tailnet does not sign in automatically

**Symptom.** With `tailscaleSignIn` on, a device still shows **Pair this device**.

**Cause.** Sign-in works only through `publicUrl`, not through `http://127.0.0.1:7420`. The server also signs in a device only when its Tailscale login is allowed and the device is not tagged. A device that you signed out in **Settings** gets the pair screen until it uses a pairing link.

**Fix.** Open the app at `publicUrl`. If the login is not yours, list it in `tailscaleSignIn` as `{ "logins": ["you@example.com"] }`. Otherwise pair the device with a link.

## Starting the server

### The server prints "another pi-canopy server is using" a directory

**Symptom.** The server exits with `another pi-canopy server (pid N, port P) is using <dir>`.

**Cause.** Only one server can use a data directory at a time. The release server from `just canopy` and a dev server share a directory only when you set `PI_CANOPY_DATA_DIR` to the same path.

**Fix.** Stop the other server, or set `PI_CANOPY_DATA_DIR` to a different directory. The recipes `just dev`, `just server`, `just web`, and `just start` already use `.pi/dev-data` and port 7421.

### `just canopy` says there is no release

**Symptom.** `just canopy` exits with ``pi-canopy: no release at <dir>/current. Run `just release` first.``

**Cause.** `just canopy` runs the `current` release, and none exists yet.

**Fix.** Run `just release`, then `just canopy`.

### The server refuses to start and names a config key

**Symptom.** The server exits with one of these messages:

- `<path> is not valid JSON`
- `<path> has invalid values for: <keys>`
- `publicUrl "<value>" is invalid: <reason>`
- `tailscaleSignIn needs publicUrl: the tailscale serve URL`
- `tailscaleSignIn needs bind 127.0.0.1 (now "<bind>"): other devices could forge the Tailscale login`
- `PI_CANOPY_PORT is not a port number`

**Cause.** The server validates `~/.config/pi-canopy/config.json` and `PI_CANOPY_PORT` at startup.

**Fix.** Correct the named key or variable. [Settings](/reference/settings/#network-settings) lists the valid values. `publicUrl` must be an `http` or `https` origin with no path. `tailscaleSignIn` needs both `publicUrl` and a loopback `bind`.

## Builds and worktrees

### A build waits as "Queued"

**Symptom.** A build thread shows **Queued #n** and does not start.

**Cause.** Each project runs a limited number of builds at once. The default is 2. The build waits until a slot is free.

**Fix.** Wait for a running build to finish. To run more builds at once, raise **Build limit** on the **Project** tab, or **Default build limit** on the **Global** tab. [Settings](/reference/settings/) describes both fields.

### The agent says its dependencies were not installed

**Symptom.** The first message of a build or scratch worktree has a note that ends with "dependencies not installed (`<reason>`). Install them before running the repo's scripts."

**Cause.** The server tried to install the repository's dependencies in the new worktree, and the install command failed. The note names the reason, such as the command that failed.

**Fix.** Tell the agent to install the dependencies, or fix the reason in the note and start a new turn. The server removes a partial `node_modules` folder, so the agent's own install starts clean.

## Updates and restarts

### An update does not finish

**Symptom.** After you run `just release` or choose **Update**, the server keeps running the old release. The log says `restart pending: N tool calls running`.

**Cause.** The server waits for running tool calls to finish before it restarts, so no `bash`, `write`, or `edit` call is cut off halfway. It waits at most `PI_CANOPY_RESTART_WAIT_MS`, which is 10 minutes by default.

**Fix.** Wait. To change the limit, set `PI_CANOPY_RESTART_WAIT_MS` in milliseconds when you start the server.

### The menu says "Update failed"

**Symptom.** The update row of the **⋯** menu says **Update failed**.

**Cause.** The release build failed. Typical steps that fail are the install, the web build, and the typecheck.

**Fix.** Open the row to read the build log. Fix the cause on `main`, then choose **Try again**. When `just release` fails, it deletes the half-built release and leaves `current` unchanged.

### A new extension has no tools

**Symptom.** You enabled an extension, and the page shows **Restart to load new tools**. The extension row says "Restart the server to load its tools."

**Cause.** The server loads extension tools only when it starts.

**Fix.** Choose **Restart** in the banner. Running threads pause and resume. If the dialog says the server was not started by a `just` recipe, stop the server in its terminal and start it again.

## Projects

### A project cannot be removed

**Symptom.** **Remove project** lists blocking threads with the reasons **Running**, **Queued**, **Merge conflict**, or **Driver awake**.

**Cause.** The server refuses to remove a project while work is live.

**Fix.** Choose **Stop all** in the dialog, then remove the project again. The folder, branches, and worktrees stay on disk.
