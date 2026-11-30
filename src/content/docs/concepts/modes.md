---
title: Build and Discuss
description: What a thread can do in Discuss mode and in Build mode, how the build queue works, and how to switch a thread between the two.
sidebar:
  order: 2
---

Every thread runs in one of two modes. **Discuss** is for talking a problem through: the agent reads code, answers, and proposes plans. **Build** is for writing code: the agent edits files and commits on a branch of its own. A thread keeps its mode until you change it.

## Discuss runs at once

A Discuss run starts as soon as you send a message. It does not wait in the build queue.

A Discuss agent reads files. In most trees it also gets the `write`, `edit`, and `bash` tools, but its edits never touch your checkout:

1. Its first `write`, `edit`, or `bash` call creates an edit branch and an edit worktree for the thread. The branch starts from the head of the branch the edits will land on. That is the branch of the nearest ancestor thread that has one, or else the tree's feature branch.
2. From then on, the agent reads files from that worktree.
3. When the run ends, the server commits what the agent left uncommitted and merges the target branch into the worktree.
4. The server runs the quick checks: the `typecheck` and `lint` scripts from the repository root's `package.json`. If the repository has neither script, the edits land without checks.
5. If the checks pass, the edits land on the target branch.

If the checks fail or the merge conflicts, nothing lands. The agent gets one automatic turn with the output to fix it. If the second try fails too, the thread shows **Your turn** and waits for you.

The HEAD is the exception. It edits the feature branch directly in the feature's integration worktree, and its commit is the landing.

A Discuss thread gets no edit tools in two cases: under the **Grow** root, and in a project with no git repository.

## Build works in its own worktree

A Build thread gets its own git worktree on its own branch. The agent edits, runs, and commits there, and your checkout never changes. When the branch is Done, pi-canopy merges it into the tree's feature branch. [Worktrees and Graft](/concepts/worktrees-and-graft/) covers the details.

### Builds wait in a queue

Builds take a slot from the build queue. Each project runs up to its build limit at once, and the default limit is 2. Projects do not share slots, so two projects can each run 2 builds at the same time.

A build that waits for a slot shows **Queued #n**, where `n` is its place in line. Builds in one project start in the order they joined the queue.

To skip the queue for one thread, open **Run settings** and set **Build execution** to **Off-queue**. An off-queue build starts at once and does not count against the build limit.

## Switch modes from the composer

The composer shows the thread's mode on the mode chip next to the image button. You can switch in two ways:

- To send one message as a build, click **Build** next to **Send**. The draft goes out in build mode, and the thread switches to Build.
- To switch without sending, click the mode chip. It opens **Run settings**. Under **Phase**, pick **Discuss** or **Build**, then click **Save**. When the change starts a build, the button reads **Start build** instead.

**Run settings** also holds **Build execution**, the auto-complete option for branches, and, under **Advanced**, the setting for how the agent asks you questions. [Questions and Your turn](/concepts/questions/) covers that setting.

:::caution
In both modes the agent runs shell commands with your user's permissions. A worktree keeps edits out of your checkout, but it does not sandbox the commands. Read [Security](/phone/security/) before you pair another device.
:::
