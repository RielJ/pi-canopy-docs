---
title: Questions and Your turn
description: How an agent asks you a question, how you answer it on the question card, and what lands on the Your turn page.
sidebar:
  order: 5
---

An agent in a tree can ask a question of another thread, such as its parent or the thread that owns a file, or of you. A question for you ends the agent's turn. The thread shows **Your turn**, and the **Your turn** page lists it.

## Answer on the question card

When an agent needs a decision from you, it calls its `ask_user` tool. The chat draws the call as a card titled **Question for you**, or **Questions for you** when there are several.

![A chat with a Questions for you card. It shows question 1 of 2, titled Rotation: How should wallpaper rotation behave with multiple displays? Three options follow, then a Type my own answer row and the Previous and Next buttons.](../../../assets/screens/concepts/question.png)

To answer a question:

1. Click an option. Some questions accept more than one option, and there each option toggles on and off.
2. To answer in your own words instead, click **Type my own answer** and type in the box that opens.
3. To add context to a picked option, click **Add a note** and write a note for the agent.
4. Click **Send answers**.

With two or more questions, the card shows one question at a time. Move between them with **Previous**, **Next**, or the question chips at the top. Picking an option never moves you to the next question. To see every question at once, click the list button next to the count, which switches between **Show as list** and **Show one at a time**.

**Send answers** works once at least one question has an option or a note. Questions you leave blank are sent as unanswered. Your draft stays in the browser tab until you send it, so you can switch threads and come back.

Your answers go to the agent as a normal message from you, and the agent picks up from there. You can also type a reply in the composer instead. Any message you send answers every open question on the card, and the card then reads **Answered in chat**.

### Ask in the reply text instead

By default, agents ask with the question card. To have the agent ask in its reply text instead, open **Run settings**, expand **Advanced**, and set **When the agent needs you** to **Ask in the reply text**. In that mode every finished turn shows **Your turn**.

## Questions between threads

Agents in a tree also message each other without you:

- `ask` sends a question and waits for the answer. It can go to the parent, to another thread by its title, or to the thread that owns or last changed a file.
- `reply` answers an open `ask`.
- `send` passes information without waking the other thread.

While a thread waits on an `ask`, it shows **Waiting on parent** or **Waiting on _name_**. If the first recipient does not answer in time, the server hands the question to the parent, and the pill adds "(handed over from _name_)". An `ask` addressed to you ends the turn and shows **Your turn**, the same as a question card.

## What lands on Your turn

The **Your turn** page lists the threads that need you, grouped under these headings:

| Group | What it lists |
| --- | --- |
| **Your turn** | Threads that show **Your turn**: a question, an approval, a conflict, or another cause listed on [Statuses](/concepts/statuses/). |
| **Failed** | Threads whose last run failed. |
| **Behind dep** | Threads whose dependency got new commits after they started. |
| **Plan to review** | Plans an agent proposed that wait for you to review and launch them. |
| **Ready** | Branches whose dependencies are all Done and that do not start on their own. |
| **Replaced after a conflict** | Fresh branches that replaced a dropped branch after a conflict, until they are Done. |

A group with no rows does not appear. Archived threads and everything under them stay off the page.
