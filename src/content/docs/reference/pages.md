---
title: Pages
description: What each pi-canopy page shows, and the main actions on it. Covers Your turn, Threads, Canopy, Seeds, Grow, Settings, and the app menu.
sidebar:
  order: 1
---

The top bar has the five main pages, left to right: **Your turn**, **Threads**, **Canopy**, **Seeds**, and **Grow**. On a phone the bar keeps the icons and drops the labels. The **⋯** menu is at the right end. Settings has no tab. You open it from the menu.

Four of the tabs can show a count badge:

| Tab | The badge counts |
| --- | --- |
| **Your turn** | The rows on the page. |
| **Threads** | The threads that wait on you. |
| **Seeds** | The tasks that are ready. |
| **Grow** | The active Grow threads. |

## Your turn

**Your turn** lists what needs you across every root in the project. Each row is a thread. Click a row to open its chat. The page sorts rows into these groups, in this order, and hides a group that has no rows:

| Group | What the rows are | Action on the row |
| --- | --- | --- |
| **Your turn** | Threads that ask you a question. | Open the chat. |
| **Failed** | Threads whose last run failed. | A retry button. |
| **Behind dep** | Threads whose dependency has moved on since they started. | Open the chat. |
| **Plan to review** | Threads with a pending plan. | Open the chat at the plan card. |
| **Ready** | Branches that are ready to start and do not start by themselves. | **Start**. |
| **Replaced after a conflict** | A notice for a branch that was replaced after a conflict. | Open the chat. |

**Start** sends the branch's brief as its first message. When no group has rows, the page says **Nothing needs you.** and offers **Open Chats**.

## Threads

**Threads** lists every conversation in the project, newest activity first. Use it to get back into a chat. Each row shows the title, a status pill, and a line of details. A branch has a branch chip. A closed tree's head has an outcome chip.

| Control | What it does |
| --- | --- |
| Search field | Filters the list by title. |
| **New chat** | Opens a dialog that starts a new root. |
| **Closed & archived** | Switches the list to closed trees and archived threads. |
| **Archive** on a row | Puts the thread away. In the **Closed & archived** view, the button is **Unarchive**. |
| **Reopen** on a row | Reopens a closed tree. It shows on the head of a closed tree. |
| **Show in graph** on a row | Opens the thread on **Canopy**. |

[Statuses](/concepts/statuses/) lists every status pill.

## Canopy

**Canopy** draws each root as a tree of threads, with statuses, dependencies, and the forks between them. Click a node to open its chat. The context menu of a node (right-click, or press and hold on a touch screen) has **Open chat** and **Copy link**. It also lets you complete or drop an open branch and archive a thread. On a root's head, it lets you close or reopen the whole tree in place of archiving.

The bar above the graph has these controls:

| Control | What it does |
| --- | --- |
| **Root** select | Picks one root, or **All roots** with the number of roots. |
| **List view** | Switches between the canvas and a list. The tooltip says **Show as a list** or **Show the graph**. |
| **Filter threads** | Opens the filter. A badge shows how many filters are active. |
| **Plant a root** | Opens a dialog that starts a new root. |

The filter holds these controls:

| Control | What it does |
| --- | --- |
| **Search titles** | Keeps threads whose title has the words. |
| **Status** | Keeps threads in the groups you pick: **Your turn**, **Running**, **Queued**, **Waiting**, **Ready**, **Idle**, **Done**, and **Dropped**. |
| **Mode** | Keeps **Discuss** or **Build** threads. |
| **Tags** | Keeps threads with the tags you pick. It shows only when threads have tags. |
| **Hide settled** | Hides done, dropped, and archived threads. |
| **Show merged features** | Shows feature trees that are already merged into the base branch. |
| **Clear** | Removes every filter. |

When the root you picked is a feature root, the toolbar also shows a button with the merge state of its feature branch: **Not merged**, **Merge conflict**, or **Merged into** followed by the base branch name. The button opens the feature bar, which has **Graft into** followed by the base branch name, for example **Graft into main**. [Trees](/concepts/trees/) explains roots, forks, and branches.

## Seeds

**Seeds** lists the project's tasks. A task is a bug, a question, or a feature that you or an agent filed. Click a task to open its details in a side sheet.

| Control | What it does |
| --- | --- |
| Search field | Searches the title, slug, tags, and body. |
| **State** chips | Filters by state: **All open**, **Ready**, **Taken**, **Waiting**, and **Done**. Each chip shows its count. |
| **Tags** chips | Filters by tag. A chip shows `#tag` and its count. You can pick several. |
| **New task** | Opens a dialog to file a task. |

A task is in one of these states:

| State | Meaning |
| --- | --- |
| **Ready** | The task is open and can start. |
| **Taken** | A thread is working on it. |
| **Waiting** | Another task blocks it. |
| **Done** | The task is closed as done. |
| **Dropped** | The task is closed as dropped. |

The side sheet shows the kind (**Bug**, **Question**, or **Feature**), the slug, the state, the tags, the description, **Blocked by** and **Blocks** links, and the **Threads** that took the task. Its buttons are:

| Button | What it does |
| --- | --- |
| **Start** | Opens **Start a chat**. The task's title and description become the brief. Shows only while no thread has taken the task and it is open. |
| **Open thread** | Opens the thread that took the task. |
| **Edit** | Edits the task. |
| **Close as done** | Closes the task as done. |
| **Drop** | Closes the task as dropped. |
| **Reopen** | Reopens a closed task. |
| **Delete** | Deletes the task. It shows only for a task that no thread ever took and that no other task waits on. |

[Seeds and Grow](/concepts/seeds-and-grow/) explains how tasks relate to trees.

## Grow

**Grow** is where you describe a change to the project. The card at the top is labelled **Describe a change**. Its text box says **Describe a feature to build…**. Send opens a planning chat with a driver agent, and the hint under the card says: "Nothing is built until you approve." Every driver starts in Discuss mode.

Below the card, the page lists this project's Grow threads. Before the first one, the list shows an empty state with an action that puts the cursor in the card. [Your first feature](/start/first-feature/) walks through a Grow thread from idea to merge.

## Settings

**Settings** has a **Project** tab and a **Global** tab. To open it, choose **⋯** and then **Project settings**. [Settings](/reference/settings/) lists every option.

## The ⋯ menu

The **⋯** button is at the right end of the top bar. The menu shows the app name with a `dev` or `prod` chip, a status card, an update row, and the actions.

The status card has these rows:

| Row | What it shows |
| --- | --- |
| **Project** | The active project. Click it to switch projects. |
| **Server** | Whether the page's live connection to the server is up. |
| **Runs** | The state of the runs. |
| **Queue** | The state of the build queue. |
| **Version** | The version the server runs. |

The update row is **Reload** unless the server runs a release started with `just canopy`. For a release, it offers **Update to `<sha>`** when a newer commit is on `main`, and **Up to date · Reload** otherwise. [Command line](/reference/cli/) describes the update.

The actions are:

| Action | What it does |
| --- | --- |
| **Switch project** | Lists your projects, and has an add-project entry. |
| **Project settings** | Opens Settings. Shows only inside a project. |
| **Pair a device** | Shows a QR code and a single-use link for your phone. |
| **Closed & archived** | Opens **Threads** with closed trees and archived threads. Shows only inside a project. |

[Pair a phone](/phone/pairing/) covers the **Pair a device** dialog.
