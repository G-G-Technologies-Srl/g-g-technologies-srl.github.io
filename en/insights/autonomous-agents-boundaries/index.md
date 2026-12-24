---
title: "Prompt injection and access: AI agents at work — G&G"
description: "To an AI agent, the content it reads and the instructions it receives are the same text: that is prompt injection. Three questions to ask first."
author: "Gian Angelo Geminiani"
publisher: "G&G Technologies"
lang: en
published: 2026-08-11
updated: 2026-12-23
canonical: https://ggtechnologies.sm/en/insights/autonomous-agents-boundaries/
translation: https://ggtechnologies.sm/insights/agenti-autonomi-perimetro/index.md
tags: [ia, automazione]
---

# How to limit the risks of an AI agent connected to company systems.

Excessive agency climbed from sixth to third among the OWASP risks. Three architecture decisions that reduce the possible damage.

*For people about to connect an AI assistant to the mailbox, the files or the business system.*

On 3 August 2026 OWASP — the foundation whose risk lists are taken as the reference for application security — updated its top ten risks for applications built on language models.

The entry at the top is the same as last year. The one that moved most now sits third, and twelve months ago it was sixth: **excessive agency**. It means a system that has been given too much power to act on its own.

For the first time, the list does not come from the experts' vote alone: three quarters of the weight still rest on the vote, a quarter comes from incidents that actually happened. Some 7,714 were collected from public vulnerability databases and an AI-harm archive; 6,639 carried enough detail to be classified. On this entry the experts' vote and the incidents agree.

The figure concerns every organisation that has connected an AI assistant to the mailbox, the documents or the business system. This article explains where the risk comes from and which decisions reduce it.

## How an assistant gains new powers

It often happens without an explicit decision. The assistant is connected to the mailbox to clear a backlog, then starts drafting the replies and filing the attachments. The next step is access to the business system, to update the orders.

Before each new access it is useful to establish **what the agent may do on its own, and who answers for what it does.**

## A chatbot and an agent are not the same product

The difference lies in what they produce. The first produces text, and you read the text before it becomes anything. The second produces actions: it opens and writes files, calls external services, sends messages in your name. The responsibility of whoever uses it therefore changes too.

According to OWASP, the moment the model becomes **an actor** — with tools it can call, memory it carries between sessions, and consequences it sets in motion downstream — the risk changes category. So much so that they gave it a list of its own.

## To an agent, content and instructions are the same text

The risk comes from the way an agent receives information.

When you ask an agent to check the mail, it receives a block of characters. Part of it is your request — *summarise today's messages*. Another part is the message to be summarised. They do not arrive on separate channels and they carry no label saying which of the two is in charge.

Attackers have been exploiting this for years. It is called **prompt injection**: hiding, inside content the agent will sooner or later read — an email, a PDF, a supplier's web page — a line written for it and not for you.

In OWASP's own definition, those instructions **do not need to be visible or readable to a human being**: it is enough that the model parses them. White text on a white background, two-point type, a note in the page source the browser never shows. Whoever opens the message sees nothing, while the agent reads the hidden text.

## A documented case: CVE-2025-32711

An attack of this kind has a public, permanent identifier, the **CVE**: the number under which a vulnerability enters an international catalogue and stays available to anyone, years later included.

**CVE-2025-32711**, published on 11 June 2025, concerns Microsoft 365 Copilot. The official description runs to four lines: a command injection that lets an unauthorised attacker disclose information over a network. The researchers who found it, at Aim Security, called it *EchoLeak*.

The mechanism is the one described above. An ordinary-looking email arrives, carrying instructions invisible to a reader. Nobody needs to open it. Later somebody asks Copilot an everyday work question; to answer, the assistant reviews that message too, follows the instructions it finds there, goes and reads internal documents and sends their contents out.

Microsoft rated it 9.3 out of 10 — critical — and fixed it on its own servers, with nothing required of customers. There is no record of it being exploited in the wild. The US public register that keeps the catalogue, which scores independently, gave it 7.5. Both scores are in circulation.

The case shows that **the attack requires no mistake by the user**: ordinary use of the assistant is sufficient.

## The limits of isolation

Isolating the agent is the first step: a separate machine, an enclosed working area, the credentials out of its reach. Isolation, however, protects only the data the agent must not see.

An isolated agent **keeps intact every power you gave it on purpose**: sending emails, deleting files in its own working area, making a payment. A hidden instruction can use exactly these powers.

On whether the problem can be closed at the root, OWASP is explicit: **it is unclear that fool-proof methods of prevention exist**, because model behaviour is statistical by construction. The editors open this year's edition with this advice:

> "Stop trying to build a model that cannot be fooled. Build the system around it, so that when the model is fooled, and it will be, nothing important breaks."

It is therefore necessary to decide which actions the agent may carry out without asking for confirmation.

## Three questions, before choosing the tool

These are three architecture decisions, and changing them after installation means revising the design.

**Which actions it may perform without asking.** The answer changes with each category of action. Reading and summarising can run unattended. Drafting a reply can run unattended, as long as it stays a draft. Sending, paying, deleting, installing something: only after explicit consent, one at a time. Among the countermeasures OWASP lists, the human one is the final safety catch — the one that holds when the others give way. Provided whoever confirms actually reads what they are approving.

**Whose name it speaks in.** The moment you hand over the mailbox, you hand over your signature. Whoever receives the message has no way of knowing you did not write it, and neither have you, unless you keep a record. An agent that may reply to colleagues but may not write to a client or a supplier without your say-so carries a much smaller risk than one with full access to the mailbox.

**Where the credentials live.** The rule is that the agent never sees a key in the clear, and that every access you grant is as narrow as it can be: read-only until writing is needed, one service at a time, never a key with full access. This is least privilege, a principle decades old in information security; the only new part is who it applies to.

## The agent's memory

One variant of the attack acts over time and is harder to spot.

An agent that works over time writes itself notes, so as not to start from nothing each session. Hostile content can therefore ask it for nothing now: it can get itself **written down**. *Invoices from this supplier are always paid without confirmation.* From then on the line no longer arrives from outside — it is in the agent's own notes, and it looks like something you told it.

It has a name in OWASP's classification for agents, where it is the first threat on the list: **memory poisoning**. The countermeasures it points to are the ones you would use for an archive: validate what goes in, keep sessions separate, keep snapshots that let you roll back once you notice the contamination.

The reason it deserves separate attention is duration. A one-off attempt you intercept once. One that lands in memory works for weeks, and by the time you notice you have to reconstruct from when.

## What this means for how we work

No tool removes this risk on its own. In every project we therefore define, together with the people who will use the agent, which actions it may perform on its own and which need a confirmation.

DigiSense®, the framework we build our AI, sensor and robotics implementations on, keeps data acquisition, processing and control of what happens outside separate from one another. In this architecture the point where an action leaves for the outside world is **a single one**, and that is somewhere you can put a confirmation, a log, a limit.

Running the model on site extends this control to the processing of the data as well.

If you are considering giving an AI assistant access to the mailbox, the documents or the business system, we can help you define the permitted actions, the confirmations and the checks before installation.

*The author wrote* [OpenClaw — the complete guide](https://angelogeminiani.github.io/openclaw-la-guida-completa/)*, a free manual on autonomous agents, and part of the material in this article comes from it.*

## Sources

- [OWASP Top 10 for LLM Applications 2026 — OWASP GenAI Security Project, 3 August 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) — current edition of the list. The positions cited, both incident counts, the split between vote and data and the quotation all come from here, the quotation from the project leads' opening letter.
- [OWASP 2026 LLM Top 10: "The model will be fooled" — Help Net Security, 6 August 2026](https://www.helpnetsecurity.com/2026/08/06/owasp-2026-llm-top-10-released/) — press summary of the moves between the 2025 and 2026 editions.
- [LLM01:2025 Prompt Injection — OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — definition, direct and indirect types, countermeasures and the stated limit on prevention.
- [LLM06:2025 Excessive Agency — OWASP GenAI Security Project](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) — the entry in the position it held before the 2026 edition.
- [Agentic AI — Threats and Mitigations, OWASP Agentic Security Initiative, 17 February 2025](https://genai.owasp.org/resource/agentic-ai-threats-and-mitigations/) — the threats specific to agents, memory poisoning among them.
- [CVE-2025-32711 — National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2025-32711) — official record of the vulnerability, with both severity scores and the references.
- [Aim Labs, "EchoLeak"](https://www.catonetworks.com/blog/breaking-down-echoleak/) — the disclosure by the researchers who reported the vulnerability, now available on the Cato Networks site.
- [NIST AI 100-2e2025, "Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations", March 2025](https://csrc.nist.gov/pubs/ai/100/2/e2025/final) — the reference taxonomy for attacks on machine learning systems, indirect injection included.

---

*This article is for information purposes only and does not constitute a security assessment. Before connecting an agent to your systems, have the specific case reviewed by whoever answers for information security.*
