---
title: Seeds and Grow
description: How Seeds keeps a project's tasks with their blockers, and how Grow turns a feature idea into a planned tree of threads.
sidebar:
  order: 6
---

Besides a new chat, a tree can start from a task on **Seeds** or from a feature conversation on **Grow**. Seeds holds the work you have not started yet. Grow is where you talk a feature through before any code is written.

## Seeds holds the project's tasks

The **Seeds** page lists the tasks of one project. A task is one of three kinds, and the page groups tasks by kind:

- **Bug**
- **Question**
- **Feature**

You file a task with **+ New task**. Agents file tasks too, with their `file_task` tool, and find open tasks with `search_tasks`.

### A task's state comes from its threads and blockers

pi-canopy works out each task's state. You never set it by hand.

| State | Meaning |
| --- | --- |
| **Ready** | Nobody has taken the task, and no blocker is open. |
| **Taken** | A live thread has taken the task. At most one thread holds a task at a time. |
| **Waiting** | At least one blocker is not Done. |
| **Done** | The thread that took the task finished. |
| **Dropped** | The task was dropped. |

A task's state follows the thread that took it. When that thread is Done, the task is Done. When the thread is dropped, the task is free again and shows **Ready** or **Waiting**. When the thread is reopened, the task reopens too.

### Blockers order the work

A task can wait on other tasks. Open a task to see its **Blocked by** and **Blocks** lists. Agents add blockers with their `link_blocker` tool. pi-canopy refuses a blocker that closes a cycle.

A task waits while any blocker is not Done. A Dropped blocker still blocks, so remove the link when you drop a blocker.

### Start a tree from a task

1. Open the task on **Seeds**.
2. Click **Start**. The button shows only while no thread holds the task.
3. The dialog opens a new chat with a `Task: <title>` chip. Type a first message, or send it empty. With an empty message, the server uses the task's title and body.
4. Send the message. pi-canopy creates a new root, the root takes the task, and the new HEAD's chat opens.

If another thread takes the task while the dialog is open, sending fails and the draft stays in the dialog.

## Grow plans a feature before it is built

The **Grow** page is for changing a project. At the top, a composer asks you to "Describe a feature to build…". Below it, the page lists the project's earlier feature conversations.

When you send a description, pi-canopy starts a driver: a Discuss thread that talks the feature through with you. A driver always starts in Discuss, and it has no edit tools. All drivers of a project sit under the project's Grow root, which runs no turns of its own.

The driver works with you in this order:

1. It asks questions and reads the code until the feature is clear.
2. It takes a matching task from **Seeds**, or files a new one.
3. It proposes a plan. The plan card lists each branch with its brief, its mode, and its dependencies.
4. You review the plan, edit it if you want, and click **Launch**. The button counts the branches, for example **Launch 3 branches**.

The first launch creates the feature tree. pi-canopy creates the branch `canopy/feat-<slug>` from the project's base branch and a new root whose HEAD gets a brief. The brief comes from the driver's title, its summary when it has one, and the plan. The plan's branches start under that root. From then on, the tree works like any other: see [Trees](/concepts/trees/).

The driver stays linked to its feature. On the HEAD's feature bar, **Driver:** links back to the conversation that planned it.

## Related pages

- [Trees](/concepts/trees/) explains roots, HEADs, and branches.
- [Questions and Your turn](/concepts/questions/) covers **Plan to review**, where proposed plans wait for you.
- [Worktrees and Graft](/concepts/worktrees-and-graft/) follows a feature from its branches to your base branch.
