---
title: Worktrees and Graft
description: Where a build writes its code, how pi-canopy blocks git push, and how a finished feature reaches your base branch.
sidebar:
  order: 3
---

pi-canopy never touches your checkout and never pushes. Each build writes in a git worktree of its own. Finished builds collect on a feature branch, and the feature reaches your base branch only when you graft it.

## Each build gets a worktree and a branch

When a Build thread starts, pi-canopy creates a branch and a worktree for it:

- The branch is `pi-canopy/<thread-slug>-<id6>`, where `<thread-slug>` comes from the thread's title and `<id6>` is six hex characters derived from the thread's id.
- The worktree is `<dataDir>/worktrees/<rootId>/<thread-slug>-<id6>`. For a release server, `<dataDir>` is `~/.local/share/pi-canopy`.

In a feature tree, the branch starts from the feature branch `canopy/feat-<slug>`. If the thread depends on other branches, their work is merged into the worktree before the first turn.

### Dependencies install before the first turn

A fresh worktree has no `node_modules`, so tests and type checks could not run in it. When pi-canopy creates a build worktree, it installs the dependencies once:

1. If the repository has a lockfile that pi-canopy recognizes, it installs offline from the package manager's local store. The worktree gets its own `node_modules`, and the install uses no network.
2. If the install fails, or there is no lockfile, pi-canopy tells the agent, and the agent installs the dependencies itself.

## Two layers block `git push`

A build agent runs shell commands, so pi-canopy blocks pushes in two places:

1. **The command guard.** Before the `bash` tool runs a command, a check reads the command text and rejects any command that would push.
2. **The git environment.** Every command runs with git config entries set through `GIT_CONFIG_COUNT`. They rewrite every push URL to a path under `/dev/null`, which is no repository, so `git push` fails whatever command started it. Fetches are not rewritten. The entries change no repository's config.

:::caution
Both layers block git. A program that pushes without the `git` binary, such as an HTTP client or a `gh` API call, gets past them.
:::

## Done branches merge into the feature branch

When a Build branch in a feature tree is Done, pi-canopy merges it into the feature branch with `git merge --no-ff`. The merge runs in the feature's integration worktree, one branch at a time.

If a merge conflicts, the branch shows **Your turn**, and its chat offers **I resolved it**. Resolve the conflict in the integration worktree, where the merge stopped. Then click **I resolved it**, and pi-canopy commits the resolution.

## Graft the feature into your base branch

When every thread in the tree is complete, the HEAD's chat shows **Graft into main**. The button names your base branch, so it may read **Graft into develop** or another name. The same control sits in the **Canopy** toolbar.

![The HEAD's chat after every branch is done. A fork card reads Fork 1/1 settled. Below it the feature bar shows the branch canopy/feat-kakemono-source-rotation, the line The HEAD marked the feature done, and a Graft into main button.](../../../assets/screens/concepts/graft.png)

Click **Graft into main** to land the feature. pi-canopy squashes the feature branch into one commit on the base branch, with the HEAD's tree-done summary as the commit message. The bar then reads **Merged into main**.

You can also ask the HEAD to merge. The HEAD calls its `merge_feature` tool, and the chat shows an approval card with the reason "merge this feature into the base branch". Click **Approve** to merge, or **Deny** to tell the agent to go another way.

If the merge conflicts, the bar reads "Merging into main stopped on a conflict" and lists the conflicting files. Your base branch is left as it was. Fix the feature branch, then click **Merge again**.

### Clean up after the merge

After a merge, the bar offers **Clean up** and **Keep**. **Clean up** removes the feature's worktrees and merged branches. **Keep** leaves them and hides the offer.

## What pi-canopy never does

- It never runs `git push`. The commits stay on your machine until you push them yourself.
- It never writes to your base branch before you graft or approve the merge.
- It never puts a build or a Discuss edit in your checkout. Both happen in worktrees.

## Related pages

- [Build and Discuss](/concepts/modes/) explains the build queue and Discuss edits.
- [Trees](/concepts/trees/) explains the feature branch and the `[Tree done]` message.
