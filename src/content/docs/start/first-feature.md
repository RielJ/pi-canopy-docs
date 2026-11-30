---
title: Your first feature
description: Take one idea from a chat on Grow to a merge into your base branch, with the plan, the tree, a question, a build, and Graft.
sidebar:
  order: 2
---

This walkthrough takes one feature from an idea to a commit on your base branch. You describe the feature, review a plan, launch the plan as a tree of branches, answer one question, and graft the finished work into `main`. The screenshots come from the [live demo](/demo/), so your names and numbers differ.

You need a running server and one project. If you have neither, start with [Install and run pi-canopy](/start/install/).

## Describe the feature on Grow

1. Open **Grow**.
2. Click the box that says **Describe a feature to build…**, and write what you want. A few sentences are enough. On an empty page, the **Describe a feature** button focuses the box for you.
3. Click **Send**.

**Send** opens a planning chat. A driver agent talks the feature through with you, and nothing is built until you approve a plan. The chat starts in Discuss, so the agent reads code and answers without starting a build. See [Build and Discuss](/concepts/modes/) for what each mode can do.

## Review the plan

When the agent has enough, it proposes a plan as a card in the chat. The card is headed **Plan · 6 branches**, with one entry per branch.

![A plan card headed Plan · 6 branches. Each branch has a title, a one-line brief, a Build tag, the branch it waits on, a parent, and the files it owns.](../../../assets/screens/start/plan.png)

Each branch lists its title, a short brief, its mode, the branch it waits for, its parent, and the files or folders it owns. A branch that says **After Lock the source contract** does not start until that branch is done.

Check the card against what you asked for, then pick one action under it:

- **Edit plan** opens the plan in an editor. Change the branches, then click **Save**, or **Cancel** to drop your changes.
- **Discard** drops the plan. A **Restore** button brings it back.
- **Launch 6 branches** creates the branches. The button shows the real count.

Click **Launch** when the plan is right.

## Watch the tree on Canopy

Open **Canopy**. It shows the feature as a tree. The top node is the HEAD, the thread that coordinates the feature. Each branch hangs under its parent, and a status pill sits on every node.

![The Canopy page. A HEAD node with the status Waiting 2/6 sits above six branch threads. Two are Done, one is Checking, one is Your turn, and two are Waiting.](../../../assets/screens/start/graph.png)

Branches with nothing to wait for start on their own. A branch that waits on a sibling stays idle, with a dashed border, until that sibling is done. Click any node to open its chat. [Trees](/concepts/trees/) explains the structure, and [Statuses](/concepts/statuses/) lists every pill.

Builds queue. A project runs 2 builds at a time by default, and you can change that limit in the project's settings.

## Answer a question

Agents ask when they need a decision. A branch that asks gets the **Your turn** pill, and the **Your turn** page lists it. Open the branch.

![A Questions for you card. The question asks how wallpaper rotation should behave with multiple displays. Three option buttons and a Type my own answer row sit under it.](../../../assets/screens/start/question.png)

1. Click an option to pick it. A pick does not move you on.
2. If no option fits, click **Type my own answer** and write one.
3. When the card has more than one question, click **Next** and **Previous** to move between them.
4. On the last question, click **Send answers**.

The agent reads your answers and continues. [Questions and Your turn](/concepts/questions/) covers what else lands on the **Your turn** page.

## Open a building branch

Open any branch that shows **Building**. The chat shows the agent's messages, its reasoning, and each file it edits as a diff. The right panel shows where the branch sits: its ancestors, its siblings, its children, and what it waits on.

![A branch chat with the Building status. The agent edited RefreshScheduler.swift, and a diff shows the two lines it changed. A fork card below lists a branch that waits on a sibling.](../../../assets/screens/start/building.png)

A build works in its own git worktree on its own branch, so it never touches your checkout. You can reply while it runs. See [Worktrees and Graft](/concepts/worktrees-and-graft/).

## Graft into main

When every branch is done, the HEAD marks the feature done and posts a summary. Open the HEAD's chat. A card shows the feature branch and the summary, with one button.

![The HEAD chat after all branches finish. A card shows the branch canopy/feat-kakemono-source-rotation, the summary, and a Graft into main button.](../../../assets/screens/start/graft.png)

Click **Graft into main**. The label names your project's base branch, so it reads **Graft into develop** if that is your base.

pi-canopy then merges the feature locally. The base branch gets one squashed commit, and the HEAD's summary is the commit message. If the merge conflicts, the base branch stays as it was. Fix the feature branch, then click **Merge again**.

![The HEAD chat after the merge. A card reads Merged into main, with Clean up and Keep buttons.](../../../assets/screens/start/merged.png)

After the merge, the card offers two choices. **Clean up** removes the feature's worktrees and its merged branches. **Keep** leaves them in place.

## What happened in git

- Each branch built in its own worktree, on its own branch.
- **Graft into main** merged the feature into your local `main` as one squashed commit.
- Nothing was pushed. pi-canopy never pushes. To publish the feature, run `git push` yourself.

## Next steps

- [Trees](/concepts/trees/) explains roots, forks, and how a branch's summary flows back to its parent.
- [Seeds and Grow](/concepts/seeds-and-grow/) covers tasks and the Grow driver in depth.
- [Pair a phone](/phone/pairing/) connects another device to your server.
