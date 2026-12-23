---
title: "Ecodesign and the right to repair for hardware — G&G"
description: "Ecodesign, the right to repair and the battery regulation stack up: what changes for hardware designers, and what to decide before the architecture."
author: "Gian Angelo Geminiani"
publisher: "G&G Technologies"
lang: en
published: 2026-08-11
updated: 2026-12-23
canonical: https://ggtechnologies.sm/en/insights/durability-by-design/
translation: https://ggtechnologies.sm/insights/durabilita-per-progetto/index.md
tags: [wearable, robotica]
---

# European requirements on the longevity of electronic devices.

Ecodesign, the right to repair and batteries: what the rules ask for, with thresholds and deadlines, and seven decisions to take at design time.

*For people designing electronic devices, or placing them on the EU market.*

In the European Union the longevity of an electronic device is now a design requirement, with numeric thresholds, deadlines and a repairability score on the label. The deadline for transposing the right to repair directive also passed on 31 July 2026.

This article describes the rules on ecodesign, repair and batteries, and sets out the decisions hardware designers have to take before defining the product's architecture.

## The figures on electronic waste

The *Global E-Waste Monitor 2024* — the fourth edition, published by UNITAR and ITU on 20 March 2024 — measures how much electronic waste the world produces and how much of it comes back.

In 2022 the planet generated **62 million tonnes** of waste electrical and electronic equipment. Of that mass, **22.3%** is documented as properly collected and recycled. The rest followed routes nobody tracks. Projections point to more than **80 million tonnes a year by 2030**.

There is an economic figure too: roughly **US$62 billion** of recoverable raw materials is unaccounted for.

These numbers get quoted often, usually to conclude that we should recycle more. Recycling, however, acts only at end of life. The most recent European rules act earlier, on how long the device lasts, and settle it at design time.

## The rules and the dates they apply from

There is more than one rule, and their obligations fall on different parties.

| Rule | Applies from | What it requires |
|---|---|---|
| Ecodesign, Regulation (EU) 2023/1670 | 20 June 2025 | minimum design requirements: battery, spare parts, updates, resistance |
| Energy labelling, Regulation (EU) 2023/1669 | 20 June 2025 | repairability score from A to E on the label |
| Right to repair, Directive (EU) 2024/1799 | 31 July 2026, transposition deadline | duty to repair, and a further year of guarantee if you choose repair |
| Batteries, Regulation (EU) 2023/1542 | 18 February 2027 | portable batteries removable and replaceable by the user |

The first two are regulations: they apply directly and identically across the Union. The third is a directive, and each Member State has to transpose it: that means twenty-seven national laws starting from the same text. The fourth is a regulation again, and its date is the nearest of those still ahead.

## What ecodesign asks for, in practice

Regulation 2023/1670 covers mobile phones, cordless phones and slate tablets. But the requirements it sets are the best available description of what the Union means by "a device designed to last", and they are worth reading even if your product falls outside those categories, because they show the direction of European legislation.

The points that change the design:

- **The battery must withstand at least 800 charge cycles** while retaining at least 80% of its initial capacity.
- **Critical spare parts must be supplied within 5-10 working days**, and remain available for at least **7 years** after the model leaves the European market.
- **Operating system updates must be provided for at least 5 years** from the date the last unit of the model is sold.
- **Professional repairers must have fair access** to the software and firmware a repair needs.
- The device must resist drops, scratches, dust and water to defined thresholds.

The energy label carries a **repairability score from A to E**, with A marking the most repairable product. It goes into the public EPREL database, so it is comparable.

The score therefore makes it possible to compare the product with those of competitors, and it depends on decisions taken at design time.

## Software updates for five years

Of all the requirements, the one that weighs most on how you work is the least conspicuous: five years of updates after the last unit is sold.

If a model stays on the catalogue for three years, that obligation covers eight years from launch. Eight years of keeping a toolchain alive, recompiling, testing on hardware that is no longer manufactured, and retaining the people who wrote that code.

It is a maintenance commitment, not a feature to be delivered. And it has an architectural consequence: a product that depends on a proprietary cloud service inherits the lifespan of that service. If the service shuts down, the device goes inert even though the hardware still works perfectly.

From which comes a design rule worth writing down before you start: **the device's essential function has to work without a network.** The cloud may add to it; it cannot be the premise. It is the same principle that leads us to run models on board or on site rather than on somebody else's servers — and it holds for longevity as much as for confidentiality.

## A battery the user can replace

18 February 2027 is the nearest of the dates still open, and it is the one that bears most directly on the mechanical design.

Under Regulation (EU) 2023/1542, portable batteries must be **easily removable and replaceable by the end user**, without special tools, solvents, heat or professional skills. The deadline also concerns products already being designed: a glued enclosure has to be revised before that date.

The choice also affects how long the product lasts. In most portable devices the battery is the first component to run out: long before the processor, the display or the sensors. A product whose battery cannot be changed has a useful life equal to that of its cell, whatever the rest of the datasheet says.

In wearable medical devices this tangles with other constraints — water resistance, sterilisation, size — that pull the other way. It is a genuine engineering trade-off, and it has no off-the-shelf answer: it has to be settled up front, knowing what is being traded for what.

## What the directive does not cover

The right to repair directive has a narrower scope than is often reported.

The guarantee extension — **twelve additional months** when you choose repair rather than replacement — applies to consumer goods generally.

The manufacturer's duty to repair within reasonable time and cost, on the other hand, **applies only to products already covered by European repairability requirements**, listed in Annex II to the directive. Today these include, among others, washing machines and washer-dryers, dishwashers, refrigerators, electronic displays, servers and data storage products, mobile and cordless phones, tablets, tumble dryers. Batteries for e-bikes and e-scooters join from 18 February 2027.

Three limits worth knowing before you build a strategy on top:

1. **"Reasonable" is not defined.** The text asks for reasonable prices for spare parts and tools without saying what that means. Practice will settle it.
2. **Transposition is uneven.** As of 30 July 2026 only a minority of Member States had notified the Commission that transposition was complete. Anyone selling across several countries will face different obligations in each, for a while.
3. **The supporting machinery comes later.** The European repair platform is due to have its common interface by 31 July 2027 and to be fully operational from 1 January 2028. National incentive measures must be notified by 31 July 2029.

## The rules for anyone designing from San Marino

We design from the Republic of San Marino, which is not a Member State of the Union. The obligations for products destined for the European market remain the same.

European product law applies according to **where the product is placed on the market**, not where it was drawn. A device destined for a customer in Italy, Germany or France has to meet those requirements regardless of where the people who designed it sit.

## Seven decisions to take at design time

Taken once the design is finished, these decisions mean revising the product.

1. **Decide the product's useful life before the architecture**, and write it down. Battery, spare parts, updates and maintenance cost all follow from that number.
2. **Make the battery replaceable**, or accept knowingly that the product's life is the cell's life. If the constraint is real — sealing, size, sterilisation — record it alongside what it costs you.
3. **Count the spare parts you will hold in stock** for seven years after sales end, and put them in the cost of the product, not in the cost of after-sales service.
4. **Treat software updates as a multi-year commitment**, with an owner and a budget. Not as a line in the launch plan.
5. **Do not make the essential function depend on a remote service.** If your cloud goes dark, the object has to carry on doing the thing it was bought for.
6. **Write the disassembly procedure while you design**, not at the end. If it takes an engineer to write it afterwards, the product was not meant to be opened.
7. **Check the repairability score you would get today**, with the design as it stands. It is the only way to find out in time that you do not like the letter.

## What this means for how we work

Compliance with these rules depends on decisions taken in the first weeks of a project, which is why we address them at the start.

DigiSense®, the framework we build our sensor, AI and robotics implementations on, keeps data acquisition, processing and machine control separate. The three layers are updated independently: a module can be replaced without changing the others, which makes it easier to maintain a product that has to stay current for years.

If you are designing a device, or you have one on the catalogue that will fall under these rules, we can examine together the intended useful life and the parts of the design that need adapting.

## Sources

- [Global E-Waste Monitor 2024 — UNITAR, ITU](https://ewastemonitor.info/the-global-e-waste-monitor-2024/) — 2022 data on electronic waste generation, collection and recycling, and projections to 2030.
- [Regulation (EU) 2023/1670 — ecodesign requirements for smartphones, cordless phones and tablets](https://eur-lex.europa.eu/eli/reg/2023/1670/oj/eng) — text of the act.
- [Delegated Regulation (EU) 2023/1669 — energy labelling](https://eur-lex.europa.eu/eli/reg_del/2023/1669/oj/eng) — repairability score and product information.
- [European Commission, "New EU rules for durable, energy-efficient and repairable smartphones and tablets start applying", 20 June 2025](https://single-market-economy.ec.europa.eu/news/new-eu-rules-durable-energy-efficient-and-repairable-smartphones-and-tablets-start-applying-2025-06-20_en) — official summary of the requirements in force.
- [Directive (EU) 2024/1799 on the right to repair — EUR-Lex summary](https://eur-lex.europa.eu/EN/legal-content/summary/common-rules-promoting-the-repair-of-goods-and-amending-related-eu-legislation.html) — scope, obligations and deadlines.
- [Right to Repair Europe, "The Right to Repair Directive: what changes on 31 July?", 30 July 2026](https://repair.eu/news/the-right-to-repair-directive/) — state of transposition and products covered by Annex II.
- [Regulation (EU) 2023/1542 on batteries and waste batteries — EUR-Lex summary](https://eur-lex.europa.eu/EN/legal-content/summary/sustainability-rules-for-batteries-and-waste-batteries.html) — removability of portable batteries and deadlines.
- [EPREL database — European Commission](https://eprel.ec.europa.eu/screen/home) — public registry of energy labels.

---

*This article is for information purposes only and constitutes neither legal advice nor a conformity assessment. For your specific product, consult a notified body or a qualified adviser.*
