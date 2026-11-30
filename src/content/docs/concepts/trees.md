---
title: Trees
description: How pi-canopy lays work out as a tree of threads, from the root and its HEAD down to branches that wait on each other and report back.
sidebar:
  order: 1
---

A long piece of work with an agent rarely fits in one chat. A topic splits into sub-questions, some of them depend on others, and some turn into code. pi-canopy keeps that work as a tree of threads, and the **Canopy** page draws the tree.

![The Canopy page showing one tree. A HEAD card at the top reads Waiting 2/6. Below it two Done threads lead to a fork with two branches, one Checking and one at Your turn, and two more threads below them each read Waiting 0/1.](../../../assets/screens/concepts/graph.png)

## A root is one topic in one repo

A **root** is the top thread of a tree. It belongs to a project, and a project is a git repository on your machine. Every thread under the root works on that repository.

A root becomes a feature root the first time code is written in its tree, either by a Build thread or by an edit in a Discuss thread. pi-canopy then creates the branch `canopy/feat-<slug>` from the project's base branch. Every change in the tree collects on that branch until you graft it into the base branch. [Worktrees and Graft](/concepts/worktrees-and-graft/) covers the git side.

## The HEAD leads the tree

The root of a feature tree is its **HEAD**. The **Canopy** page labels its card `HEAD`. The HEAD holds the brief, proposes plans, launches branches, and checks the finished work against the brief.

Each thread in a tree has a role, and pi-canopy computes it from the thread's place in the tree:

| Role | What it is |
| --- | --- |
| HEAD | The root of a feature tree. |
| Sub-head | A Discuss thread that a plan launched under the HEAD or under another sub-head. It leads its own part of the tree. |
| Build branch | A Build thread in a feature tree. It writes code in its own worktree. |
| Helper | Any other Discuss thread in a feature tree, such as a manual fork or a side quest. |

The role decides which tools an agent gets. For example, a Discuss thread under the **Grow** root gets no edit tools.

## Forks split a thread into branches

Any thread can fork. Open the thread's **⋯** menu and pick **Fork conversation** to start a branch from it, or **Spin off a side quest**. A plan that the agent proposes and you launch forks too: it creates one branch per item in the plan.

The branches of one fork form a fork group. The chat shows the group as a card with **Add branch**, **Pull N completed now**, and **Cancel fork**. While branches are open, the parent shows the status **Waiting n/m**, where `n` branches of `m` have settled.

To end a branch from its own chat, open **⋯** and pick **Complete branch** or **Drop branch**. A completed branch writes a summary of what it did. The status reads **Completing…** while it writes.

## Branches can wait on each other

A branch can depend on other threads in the same root. You set dependencies on the plan card before you launch it. A thread cannot depend on itself or on its own descendants, and pi-canopy refuses a dependency that closes a cycle.

While any dependency is not Done, the branch shows **Waiting on sibling**. When every dependency is Done, the branch shows **Ready**. A Build branch then starts from its dependencies' work: its worktree merges their branches before the first turn. If a dependency gets new commits after that, the branch shows **Behind dep**.

## Summaries flow back up

When every branch of a fork has finished, pi-canopy sends the parent one message that starts with `[Fork settled] Every branch of this fork has finished. Their results:`, followed by each branch's summary. The parent's agent reads the results and carries on. To pull in the branches that are already Done without waiting for the rest, click **Pull N completed now** on the fork card.

A fork message reaches only the fork's own parent. In a deep tree, the HEAD would not learn that a thread three levels down finished last. So when every thread in a feature tree has finished, pi-canopy sends the HEAD one more message that starts with `[Tree done] Every node of your tree is finished:`. It lists every thread with its outcome. The HEAD checks the work against its brief and marks the feature done. Once every thread is complete, the HEAD's chat offers **Graft into main**. The button names your base branch, so it may read differently.

## Related pages

- [Build and Discuss](/concepts/modes/) explains what each thread can do.
- [Statuses](/concepts/statuses/) lists every status a thread card can show.
- [Seeds and Grow](/concepts/seeds-and-grow/) shows how a tree starts from a task or a feature idea.
