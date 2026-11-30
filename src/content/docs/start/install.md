---
title: Install and run pi-canopy
description: Build a release of pi-canopy, run it on port 7420, pair your browser, and add a project.
sidebar:
  order: 1
---

pi-canopy is a local web app. You build it from its git repository, run the server on your machine, and open it in a browser on the same machine. This page takes you from a fresh clone to a chat in a project.

:::caution
pi-canopy agents run shell commands and edit files with your user's permissions. Anyone with a paired device can make them do it. The server listens on `127.0.0.1` by default, and you should keep it that way until another device needs to connect. Read [Security](/phone/security/) before you open the port to a phone.
:::

If you only want to look at the interface, open the [live demo](/demo/). It runs the web app on sample data with a mock API, and no agents run there.

## What you need

- Node 24 or later. The repo uses [fnm](https://github.com/Schniz/fnm) to pick the version.
- `pnpm`.
- [`just`](https://github.com/casey/just) and `git`.
- A logged-in `pi` CLI. pi-canopy reads `~/.pi/agent/auth.json` and `~/.pi/agent/settings.json`, so it uses your `pi` credentials and your default model. It also loads your pi extensions and skills from `~/.pi/agent`.

## Build a release

Run a release for daily work. A release is a separate copy of one commit, so editing the repo or switching branches never changes the server you are using.

1. Clone the repository.

   ```sh
   git clone https://github.com/RielJ/pi-canopy.git
   cd pi-canopy
   ```

2. Install the dependencies.

   ```sh
   just install
   ```

3. Build a release of `main`.

   ```sh
   just release
   ```

   `just release` exports the committed tree into `~/.local/share/pi-canopy/releases/<shortsha>-<YYYYMMDDHHMM>`. It installs the dependencies there, builds the web app, runs the typecheck, and points `~/.local/share/pi-canopy/current` at the new release. If a step fails, it deletes the half-built release and leaves `current` as it was.

   To build another commit, branch, or tag, pass it as an argument: `just release <ref>`.

## Run the server

1. Start the current release.

   ```sh
   just canopy
   ```

   The server listens on `127.0.0.1:7420` and keeps its data in `~/.local/share/pi-canopy`. It refuses to start until a release exists. Only one server can use a data directory at a time. A second one exits with `another pi-canopy server (pid N, port P) is using <dir>`.

2. Find the pairing link in the startup output. It looks like `http://127.0.0.1:7420/pair#ott=<token>`.

3. Open the link in your browser. The link works once. If it has expired or you used it already, run `pnpm canopy pair` in the repo to print a new one.

   Opening the link signs this browser in with a device session. Later visits to `http://127.0.0.1:7420` need no link while that session lasts.

## Add a project

A project is any git repository on this machine.

1. Open **⋯** and choose **Add project**. On a fresh install with no project, the page shows an **Add project** button instead.
2. Type a path or pick a folder in the browser. An empty or missing folder gets a **git init and add** button, or **Create, git init and add** when the folder does not exist yet.
3. Click **Add project**.
4. On the setup step, set the name, the base branch, the defaults, and the build limit. Click **Save**, or **Skip** to keep the defaults.

Then follow [Your first feature](/start/first-feature/) to take one idea from a chat to a merge.

## Update and roll back

Run `just release` again while `just canopy` is running. The release script sends the server `SIGUSR2`, and the server restarts onto the new release:

1. The server waits for running tool calls to finish, so no `bash`, `write`, or `edit` is cut off halfway. It waits at most `PI_CANOPY_RESTART_WAIT_MS` (10 minutes by default) and logs `restart pending: N tool calls running` once a minute.
2. The server shuts down. Runs that were streaming a model reply pause.
3. `just canopy` starts the server again from the new `current` release. Pi Durable resumes the paused runs.
4. Reload the browser tab.

You can also update from the app. The **⋯** menu shows an `Update to <sha>` entry when a newer `main` exists. It builds and installs a release the same way.

To roll back, build an older commit. A rollback is a new release of that commit, and it updates the same way.

```sh
just release <older-sha>
```

## Run from the working tree

If you are changing pi-canopy itself, run the working tree next to your release. These recipes use `<repo>/.pi/dev-data` and port 7421, so they never touch the release's data or port.

```sh
just dev
```

`just dev` starts the server and the web dev server. Open the pairing link that the server prints, then open `http://127.0.0.1:5173`. The dev data directory starts empty, so pair the browser and add your projects again. `just mock` serves the web app against mock data with no server.
