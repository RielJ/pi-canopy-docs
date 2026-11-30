---
title: Command line
description: The pnpm canopy commands, the just recipes that build and run a release, and the environment variables they read.
sidebar:
  order: 2
---

pi-canopy has two command-line entry points. `pnpm canopy` talks to the server's data directory. `just` builds, runs, and updates releases. Run both from the root of the pi-canopy repository.

## `pnpm canopy` commands

`pnpm canopy` starts the server from the working tree. The two subcommands run once and exit. They read the same data directory as the server and work whether the server is running or stopped.

| Command | What it does |
| --- | --- |
| `pnpm canopy` | Starts the server. |
| `pnpm canopy pair` | Prints a single-use pairing link, then exits. |
| `pnpm canopy sessions revoke --all` | Signs out every paired device, then exits. |
| `pnpm canopy --help` | Prints the usage text. `-h` is the short form. |

### `pnpm canopy pair`

The command prints a link for one device. The link expires after 5 minutes. In a terminal, the command also prints the expiry time and a QR code. When you pipe the output, it prints only the URL.

```sh
pnpm canopy pair | pbcopy
```

The link points at `publicUrl` when you set one in `config.json`. Otherwise it points at the server's `bind` address and port. See [Settings](/reference/settings/) for those keys. [Pair a phone](/phone/pairing/) walks through the whole flow.

### `pnpm canopy sessions revoke --all`

The command revokes every device session and prints how many it removed:

```text
Revoked 3 device sessions. Every device must pair again.
```

A revoked device gets a 401 on its next request, and its live connection closes at the next heartbeat. Unused pairing links stop working too. The command also signs out the browser on the machine that runs the server, so pair that browser again with `pnpm canopy pair`.

The command takes no other form. To revoke one device, use **Devices** in Settings.

### Exit codes

| Code | Meaning |
| --- | --- |
| `0` | The command succeeded. |
| `1` | The command failed. Causes are an invalid `config.json`, an unreadable auth secret, or a database error. The message goes to stderr. |
| `2` | The arguments are wrong, for example `pnpm canopy sessions revoke` without `--all`. The message and the usage text go to stderr. |

## Release recipes

A release is a copy of one commit, built in its own directory. Edits and branch switches in your working tree never change the server you work in.

| Recipe | What it does |
| --- | --- |
| `just release` | Builds a release of `main`. |
| `just release <ref>` | Builds a release of a commit, branch, or tag. |
| `just canopy` | Runs the `current` release on `127.0.0.1:7420`. |

### `just release`

`just release` exports the committed tree with `git archive`, so uncommitted files never ship. The target is `~/.local/share/pi-canopy/releases/<shortsha>-<YYYYMMDDHHMM>`. The script then does these steps in order:

1. Runs `pnpm install --frozen-lockfile`, the web build, and the typecheck in the release directory.
2. Writes a `RELEASE` file with the commit, the ref, and the build time.
3. Points `~/.local/share/pi-canopy/current` at the new release.
4. Deletes old releases. It keeps the 3 newest, the current one, and any release that a running process uses.
5. Sends `SIGUSR2` to a running server.

If a step before the swap fails, the script deletes the half-built release, leaves `current` unchanged, and exits with a non-zero code. An unknown ref exits with code 2 and prints `release: unknown ref: <ref>`.

### `just canopy`

`just canopy` runs the `current` release with `NODE_ENV=production` against `~/.local/share/pi-canopy`. It listens on `127.0.0.1` unless you set `bind`. It refuses to start until a release exists.

At startup the server prints the release and a pairing link. Only one server can use a data directory at a time. A second one exits with `another pi-canopy server (pid N, port P) is using <dir>`.

### Update a running server

Run `just release` again while `just canopy` is running. After the swap, the script sends `SIGUSR2`. The server then does these steps:

1. It waits for running tool calls to finish, so no `bash`, `write`, or `edit` call is cut off halfway. It waits at most `PI_CANOPY_RESTART_WAIT_MS` (10 minutes by default) and logs `restart pending: N tool calls running` once a minute.
2. It shuts down. Runs that were streaming a model reply pause.
3. `just canopy` starts the server again from the new `current`. Pi Durable resumes the paused runs.

Reload the browser tab afterward. You can also open **⋯** and choose **Update** in the app. It builds and installs a release of `main` the same way.

### Roll back

A rollback is a new release of an older commit. It updates the server the same way:

```sh
just release <older-sha>
```

## Working-tree recipes

These recipes run the code in your working tree. They use `<repo>/.pi/dev-data` and port 7421, so they never share the release's data or port. The data directory starts empty. Pair the browser again and add your projects once.

| Recipe | What it does |
| --- | --- |
| `just install` | Installs the dependencies from the lockfile. |
| `just dev` | Runs `just server` and `just web` together. |
| `just server` | Runs the server in watch mode on `127.0.0.1:7421` and prints a pairing link. |
| `just web` | Runs the web dev server on `127.0.0.1:5173`, proxying to port 7421. |
| `just start` | Builds the web app, then runs the server once without watching. |
| `just mock` | Serves the web app against mock data. No server runs. |

## Environment variables

| Variable | Used by | Effect |
| --- | --- | --- |
| `PI_CANOPY_DATA_DIR` | The server, `pnpm canopy`, `just release`, `just canopy` | The data directory. Default: `~/.local/share/pi-canopy`. |
| `PI_CANOPY_PORT` | The server | The port. It overrides `port` in `config.json`. The value must be a port number, or the server refuses to start. |
| `PI_CANOPY_RESTART_WAIT_MS` | The server | How long a restart waits for running tool calls, in milliseconds. Default: 10 minutes. |

`config.json` lives in `~/.config/pi-canopy`, not in the data directory. `PI_CANOPY_DATA_DIR` does not move it.
