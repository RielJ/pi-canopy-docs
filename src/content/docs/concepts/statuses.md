---
title: Statuses
description: Every status pill a thread can show in pi-canopy, what it means, and what to do about it.
sidebar:
  order: 4
---

Every thread card and chat header shows one status pill. The server works the status out from the thread's state each time it changes, so every open browser tab shows the same pill. A thread shows the first status in this table that applies to it.

| Pill | What it means | What to do |
| --- | --- | --- |
| **Archived** | You archived the thread. Archived threads are hidden by default. | Nothing. |
| **Dropped** | The branch was dropped. | Nothing. |
| **Done** | The thread is complete. | Nothing. Reopen it from its fork card if it needs more work. |
| **Completing…** | The agent is writing the thread's completion summary in the background. | Wait. |
| **Checking** | The thread finished, and the server is running its acceptance checks. | Wait. |
| **Checks queued** | The acceptance checks wait in the check queue. | Wait. |
| **Waiting on _name_** | The agent asked another thread in the tree a question and waits for the answer. | Wait, or open the other thread. |
| **Waiting on parent** | The agent asked its parent thread a question and waits for the answer. With "(handed over from _name_)", the question went to another thread first and moved to the parent after a timeout. | Wait, or open the parent. |
| **Building** | A Build run is active. | Watch the chat, or leave it. |
| **Discussing** | A Discuss run is active. | Watch the chat, or leave it. |
| **Splitting** | A Split with AI task is running for the thread. | Wait. |
| **Queued #n** | The build waits for a slot in the build queue. `n` is its place in line. | Wait, or set **Build execution** to **Off-queue** in **Run settings**. |
| **Merged** | The feature was grafted into the base branch. Only a feature's HEAD shows it. | Nothing. **Clean up** removes the feature's worktrees and merged branches. |
| **Failed** | The last run failed, or a completion summary failed. | Open the thread, read the error, and click **Retry**. |
| **Waiting n/m** | The thread has an open fork. `n` of its `m` branches have settled. | Work in the branches, or keep chatting here. |
| **Looping** | Two of the parent's verdicts on the thread's work name the same failure. | Open the thread and decide how to go on. |
| **Your turn** | The thread waits for you. The causes are listed below. | Open the thread and act. |
| **Behind dep** | A dependency got new commits after this thread's worktree started. | Open the thread from the **Behind dep** group on **Your turn**. |
| **Waiting on sibling** | At least one of the thread's dependencies is not Done. | Wait for the dependencies. |
| **Ready** | A branch that has not started, and all its dependencies are Done. | Open it and click **Start**. |
| **Idle** | Nothing is running, and nothing needs you. | Send a message when you want more. |

## Why a thread shows Your turn

**Your turn** has several causes. The thread shows the same pill for each, and its chat shows what it needs:

- The agent asked you a question. [Questions and Your turn](/concepts/questions/) covers the question card.
- A tool call waits for your approval, such as a merge into the base branch.
- A turn finished, and the thread is set to ask its questions in the reply text.
- The parent judged the thread failed after the last allowed reopen.
- A merge of the thread's branch conflicted.
- The tree's spend reached its budget. Automatic turns in the tree pause until you raise the budget.
- A Discuss thread's edits failed the quick checks or conflicted twice, so they did not land.

**Your turn** wins over **Behind dep**, **Waiting on sibling**, and **Ready**. A build with a merge conflict often still has open dependencies, and it must still ask for you.
