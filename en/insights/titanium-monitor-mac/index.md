---
title: "Slow Mac: how to find out what is slowing it down — G&G"
description: "What causes a slow Mac: processor, memory, swap, a nearly full disk. How to read it, and free space with Titanium Monitor, a free system monitor."
author: "Gian Angelo Geminiani"
publisher: "G&G Technologies"
lang: en
published: 2026-11-26
canonical: https://ggtechnologies.sm/en/insights/titanium-monitor-mac/
translation: https://ggtechnologies.sm/insights/titanium-monitor-mac/index.md
tags: [software]
---

# What makes a Mac slow, and how to find out with Titanium Monitor.

Which resources to check when a Mac slows down, from the processor to memory and disk, and how Titanium Monitor measures them and explains their state.

*For people who work on a Mac every day and want to understand what is weighing it down before acting.*

## Why it helps to know what is happening inside the Mac

When a Mac becomes slow, there is a specific cause behind it, and it can be identified: an app keeping the processor busy, memory that is not enough for the open apps, a nearly full disk. They are different causes, and each has a different remedy: quitting an app, restarting it, freeing space, or letting an operation finish that by its nature needs a lot of resources.

Identifying the cause avoids two opposite mistakes. The first is replacing or repairing a computer that is simply working hard. The second is ignoring a real signal, such as a program that starts by itself without anyone having installed it on purpose.

macOS already has a tool to see this, Activity Monitor, in the Utilities folder. It shows a great deal of data, but leaves the interpretation to the person using it. Titanium Monitor measures the same resources and, in addition, explains in plain words what they mean.

## What to check on a slow Mac

**The processor.** A high processor percentage is not a problem in itself: building a project, exporting a video or indexing the disk are jobs that keep it busy for a few minutes. What deserves attention, instead, is an app that stays at the top of the list for a long time without doing useful work, or a stuck process that no longer responds.

**Memory and swap.** On a Mac, free memory is not a good indicator. Apple explains that macOS gets the best performance by using all the memory available, and that unused memory does not make the computer faster. The indicator to watch is memory pressure, which macOS works out from free memory, the swap rate, the memory reserved for the system and the file cache.

Swap is memory that macOS moves temporarily to the disk when physical memory is not enough. Moderate use of swap is normal. If swap keeps growing while pressure stays high, the open apps need more memory than the Mac has installed.

**Disk space.** A nearly full disk slows the system down and can prevent updates from installing. Part of the space in use is made of caches and temporary files, which macOS and the apps recreate when they need them. Apple also points out a detail that is often missed: the space of a file moved to the Trash becomes available only once the Trash is emptied.

**Programs that start by themselves.** Many apps install components that stay active in the background, for example to check for updates. They usually serve the app that installed them, and it is useful to know which they are and where they come from. macOS checks software with Gatekeeper: an app distributed outside the Mac App Store should be signed with a Developer ID certificate and, as a rule, notarised by Apple, an automated check that looks for known malicious code.

## Titanium Monitor, the system monitor in the menu bar

[Titanium Monitor](https://ggtechnologies.sm/gg-releases/titanium-monitor/) is a system monitor for the Mac, free including future versions. It lives in the menu bar and shows the figures you choose, each with its symbol: processor, memory, free space, disk activity, network speed. One click opens a panel with CPU, GPU, memory and network, and the apps that use them most.

![The Titanium Monitor menu bar panel: CPU, GPU, memory and network, with the apps that use them most. The screenshots were drawn by the app on a demonstration Mac, with sample data.](https://ggtechnologies.sm/assets/shot-titanium-monitor-popover-en.png)

## The overview explains what is slowing the Mac down

The main window opens with the state of the Mac written in one sentence: an app keeping the processor busy, a stuck process, low memory, swap, a nearly full disk or overheating. Below are the CPU, GPU and memory gauges, the history charts and the heaviest apps. Where Apple Intelligence is on, the app can summarise the situation in a few lines, worked out on the Mac.

![The Titanium Monitor overview: at the top, the state of the Mac in plain words, then the CPU, GPU and memory gauges, the processor and network charts and the apps using the most resources.](https://ggtechnologies.sm/assets/shot-titanium-monitor-overview-en.png)

## Processes grouped by app, and a card for each one

A browser starts many helper processes. Titanium Monitor groups them under the app they belong to, so a browser takes a single row. For each app it shows processor, memory, GPU, network and energy, and lets you quit, force quit, suspend and resume it.

The card of each process says what it is and which app it belongs to, who signed the code and whether Apple checked it, and lists its open files and network connections. Where Apple Intelligence is on, the Explain button describes the process in a few sentences, with processing that happens on the Mac.

![The list of processes grouped by app and, on the right, the card of Xcode: Apple's check, the commands to quit the app, the explanation and the processor and memory charts.](https://ggtechnologies.sm/assets/shot-titanium-monitor-processes-en.png)

The app also points out the findings that deserve attention: invalid signatures, code with no known signer that runs from temporary folders or connects to the network, new programs that start by themselves. Each finding explains what it means, because a warning without an explanation is not enough to decide.

## Space is always freed through the Trash

Titanium Monitor shows how much each app and its data take. Caches, logs and the files Xcode rebuilds are chosen from a list, with the total always visible; the leftovers of apps already removed are moved one at a time. Everything goes through the Trash, so every choice can be undone until the Trash is emptied. The data of the apps stays where it is.

To uninstall an app, Titanium Monitor moves it to the Trash together with its data and, before you confirm, shows what its installer put in other folders.

## History and alerts

The history shows what weighed on the Mac and for how long, with charts of the last hour and the last day. It helps when the slowdown has already passed and you want to know what caused it. If turned on, a notification warns when the Mac stays under strain or memory runs out, with the name of the app responsible.

## Titanium Monitor keeps its data on the Mac

What the app measures stays on the Mac. It leaves only with an explicit click: the VirusTotal button sends the SHA-256 fingerprint of a program, a code that identifies it without containing it, and the Search button sends the name of a process to the search engine you chose. Once a day the app asks the G&G site which version is the latest, sending only its name and version; the check can be turned off in Settings.

## How to start using Titanium Monitor

1. Download Titanium Monitor from the [app page](https://ggtechnologies.sm/gg-releases/titanium-monitor/). It requires macOS 26 or later.
2. Choose in Settings which figures to show in the menu bar.
3. When the Mac is slow, open the overview and read the state at the top of the window.
4. If you need space, choose from the list what to move to the Trash, then empty it.

Titanium Monitor is part of the Titanium suite. The other apps are described on the [G&G products](/en/products/) page.

## Sources

- [View memory usage in Activity Monitor on Mac — Apple Support](https://support.apple.com/guide/activity-monitor/view-memory-usage-actmntr1004/mac)
- [Check if your Mac needs more RAM in Activity Monitor — Apple Support](https://support.apple.com/guide/activity-monitor/actmntr34865/mac)
- [Free up storage space on Mac — Apple Support](https://support.apple.com/102624)
- [Gatekeeper and runtime protection in macOS — Apple Platform Security](https://support.apple.com/guide/security/sec5599b66df/web)
- [Notarizing macOS software before distribution — Apple Developer](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)

---

*This article is for information purposes only. The behaviour of macOS is the one documented by Apple on the date of publication, and may change in later versions.*
