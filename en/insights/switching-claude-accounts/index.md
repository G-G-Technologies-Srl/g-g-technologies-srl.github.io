---
title: "Switching Claude accounts with a shortcut — G&G"
description: "Switching Claude accounts with a shortcut: a working day with one profile for each job, examples of use and the plan limits for each profile."
author: "Gian Angelo Geminiani"
publisher: "G&G Technologies"
lang: en
published: 2026-12-04
canonical: https://ggtechnologies.sm/en/insights/switching-claude-accounts/
translation: https://ggtechnologies.sm/insights/cambiare-account-claude/index.md
tags: [software, ia]
---

# Switching Claude accounts with a shortcut, and keeping each job in its place.

Switching accounts costs attention, confidentiality and order. A day with one profile for each activity shows how to win them back, and where to start.

*For people who use Claude with more than one account and want to move between them while keeping the thread of their work.*

## The moment the account is the wrong one

The scene is familiar to anyone who uses Claude for work. It is mid-morning, a client's contract is open and Claude is summarising its clauses. Halfway through the answer, the name in the window gives the account away: it is the personal one. That document has just entered an account that the firm does not manage.

The second scene is quieter, and more frequent. The personal account is needed for ten minutes. One signs out, signs back in, waits for the code in the mailbox and finds an empty window. Back on the company account, the line of reasoning that was being followed has broken off.

Taken alone, the two episodes are small. Repeated every day, they consume attention and leave open a risk that nobody chose to take.

## Switching accounts costs attention, confidentiality and order

Switching Claude accounts takes a few minutes. The real price is paid elsewhere, in three ways.

**Attention.** Every sign-out and every new sign-in interrupts the work just when it is under way. Finding the point where one had stopped takes an effort that the clock does not record, and that is repeated at every switch.

**Confidentiality.** When accounts alternate in the same window, choosing the right account is left to memory, precisely on the days when memory is busy with other things. A client's documents must stay in the account of the organisation that is responsible for them, always, even at seven in the evening.

**Order.** Each account has its own projects, its own history and its own connections to other services. If the accounts alternate in the same place, the settings alternate too, and at every switch something has to be connected again.

Claude Desktop, Anthropic's application for Mac and Windows, allows one sign-in at a time. As long as the accounts share a window, the boundary between one job and another depends on the alertness of the person working. That boundary deserves a firmer guarantee.

## With Titanium Profiles each account has its own window

People who use several accounts have work with several identities: the firm and the person, the first client and the second, the company and the spare-time project. These boundaries already exist in contracts, in responsibilities and in invoices. Titanium Profiles brings them onto the screen.

[Titanium Profiles](https://ggtechnologies.sm/gg-releases/titanium-profiles/) is a free application for macOS and Windows, developed by G&G Technologies. It gives each profile its own data folder and starts a separate Claude Desktop for each one, with its own sign-in. All the profiles stay open together, each in its own window, with the name, colour and icon chosen by the person who uses them. Switching Claude accounts becomes a keyboard shortcut.

## A working day with every account open

This is how an ordinary day goes with Titanium Profiles.

When the computer starts, the profiles needed every day open by themselves, for example ‘Firm’ in blue and ‘Personal’ in green. Each window carries its own name and colour: the account is recognised before the first word is written.

At nine a client's request arrives. The shortcut of the ‘Firm’ profile brings its window to the front, from any application. The contract is opened there, in the account the firm has subscribed to, and the conversation stays there.

Mid-morning, it is time for the notes for a conference. Another shortcut brings the ‘Personal’ profile to the front. The firm's window stays open exactly as it was, ready for the next request.

In the afternoon, a long piece of work with Claude Code, the Anthropic tool that writes and edits program code, uses up a good part of the plan. The Titanium Profiles overview shows, for each profile, how much of the 5-hour and weekly limits has been used, and at what time a limit that has been reached resets. It is known in advance which account still has room, and the work is organised accordingly.

![The overview: for each profile its state, how much of the 5-hour and weekly limits has been used and the estimated cost of Claude Code today and over the last seven days. The screens are drawn by the app with example profiles and data.](https://ggtechnologies.sm/assets/shot-titanium-profiles-limits-en.png)

At the end of the day, the same overview reports the estimated cost of the work done with Claude Code in each profile, calculated at Anthropic's API list prices. It is the figure needed to check whether a subscription matches actual use, and to justify a new one.

The same method fits different jobs. The examples that follow concern a consultant, a developer, a professional and a trainer.

## The consultant who works for several clients

A consultant works for three clients, and each has given them a seat in its own company Claude account. With one profile per client, each project stays in its account: the conversations about the first client's accounts stay in its history, those of the second in its own.

When the work for one client intensifies, the overview shows how much of the plan limits that account has used. The consultant warns the client in good time and plans the delivery on the real room of each account.

## The developer with different rules for the company and for themselves

A developer uses Claude Code for work code and for a personal project. The employer has its own skills, that is folders of instructions that teach Claude to carry out a task in a precise way, and its `CLAUDE.md`, the file of project rules that Claude Code reads at every session.

Each profile can have its own Claude Code folder. The employer's rules thus apply only to work for the employer, and the personal ones stay personal. The page of each profile lists its skills and points out those that run scripts or pre-approve tools: before using a skill received from others, one can see what it is allowed to do.

![The page of a profile: the use of the plan limits, the estimated cost of Claude Code, the skills with the warnings on those that run scripts or pre-approve tools, and the customisations.](https://ggtechnologies.sm/assets/shot-titanium-profiles-skills-en.png)

## The professional who adds the account of a new client

A professional has carefully configured the MCP servers of her work profile. MCP, the Model Context Protocol, is the open standard through which Claude connects to external tools, such as a folder of documents or a ticketing system.

When a new client gives her an account, the new profile starts with the tools already in place. The app copies MCP servers from one profile to another: first it shows which servers will be copied, hides keys and tokens and saves a backup of the destination configuration. Skills are copied in the same way. The first day for the new client starts with the work, with the configuration already done.

## The trainer who projects Claude in front of a class

A trainer uses Claude during a course, with the screen projected in the room. Their work account contains conversations with clients that the class must not see.

With a dedicated ‘Course’ profile, the projected window contains only the course material. The profile's colour confirms, before the screen is shared, which window is in front. Participants see examples prepared for the occasion, and the clients' confidentiality stays intact.

## Questions about security and installation

**Does Titanium Profiles modify Claude Desktop?**
No. Claude Desktop remains Anthropic's original application: Titanium Profiles starts it with a different data folder for each profile and reads its local files in read-only mode. Anthropic's updates install as always and reach every profile.

**Does it read my conversations or my credentials?**
No. The app does not read cookies, session tokens or passwords, and does not read prompts, conversations or answers. From the Claude Code files it takes the counts that the statistics need.

**What leaves my computer?**
A single request a day to the G&G site to learn the latest version, with the app's name and version. The check can be turned off.

**Can I damage a profile's data by opening it twice?**
No. Two Claude Desktop instances on the same data folder can damage it, so Titanium Profiles checks what is running before every launch and opens each profile only once.

**If I stop using it, do I find Claude Desktop as it was?**
Yes. The standard profile uses the sign-in already on the computer and leaves every file where it is. Whoever stops using Titanium Profiles finds Claude Desktop exactly as it was.

**What does it cost?**
Titanium Profiles is free, including future versions.

**Is it an official Anthropic tool?**
No. It is an unofficial tool, not affiliated with Anthropic, and it relies on a behaviour of Claude Desktop that an update could change. It also has some declared limits. The first sign-in of a new profile is done with ‘Continue with email’ and the code typed into its window, because signing in with Google always reaches the main instance. All instances share the same icon in the Dock or in the taskbar.

## The first step is a second profile

The right moment to start is the next account switch. One begins with a single profile, next to the account already in use.

1. Download Titanium Profiles from the [app's page](https://ggtechnologies.sm/gg-releases/titanium-profiles/). It requires macOS, or Windows 10 or 11, and Claude Desktop already installed.
2. Leave the standard profile to the account already in use: it stays as it is.
3. Create a second profile for the other account, with a recognisable name and colour, and sign in from its window with ‘Continue with email’.
4. Assign a keyboard shortcut to each of the two profiles.
5. After a week of work, open the overview and read, profile by profile, the plan limits and the estimated cost of Claude Code.

After a few days the gesture becomes automatic: a shortcut, the right window, the colour that confirms the choice. Attention goes back where it is needed, to the contract, the code, the client. The boundaries of the work stay where they always were, and from that moment the computer respects them too.

The examples for law firms, assistants and business owners, and how to read the cost estimate, are in the article [Several Claude accounts on one computer](/en/insights/multiple-claude-accounts/).

## Sources

- [Titanium Profiles — app page](https://ggtechnologies.sm/gg-releases/titanium-profiles/)
- [What is the Model Context Protocol (MCP)? — modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro)
- [Manage costs effectively — Claude Code documentation](https://code.claude.com/docs/en/costs)

---

*This article is for information purposes only. The behaviour of Claude Desktop and Claude Code and the API prices are those documented by Anthropic on the date of publication, and may change.*
