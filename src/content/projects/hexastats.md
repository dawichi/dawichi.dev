---
title: Hexastats
summary: League of Legends stats platform for comparing players, built on the Riot Games API.
image: ../../assets/projects/hexastats.png
imageAlt: Hexastats player page showing champion win rates, KDA bars and a list of recent matches
tags: [NestJS, SvelteKit, TypeScript, Redis]
period: 2021 – 2024
status: archived
statusNote: Retired after Riot API changes
tier: side
order: 5
links:
    - { label: Repository, url: 'https://github.com/dawichi/hexastats', kind: repo }
caseStudy: true
---

## Which friend do I win with most?

Hexastats started as a script to compare League of Legends stats with
friends. As more friends asked to join, I turned it into a web app.
It took match data from Riot’s API and turned it into side-by-side
visual comparisons of win rates, champion performance and personal records.

It became my most-starred repository, with more than a thousand commits
over three years.

## How do ten matches become months of history?

A player’s first lookup started with ten recent matches. My NestJS backend
saved the stats and match IDs in Redis. On later visits, it checked which
matches it had already counted and folded new results into the player’s
history. Players could also load older matches.

Say I’d played 50 games with one champion and played two more today.
Averaging the two batches would give today’s games half the weight.
I weighted each batch by its game count so all 52 games counted equally.
[See how I merged the stats](https://github.com/dawichi/hexastats/blob/fbfb15821d85aa35836cc864f08892dd20c076a7/backend/src/modules/math/math.service.ts#L244-L288)

## Why it was archived

When Riot changed the format of its match data, I had two problems to
solve. Hexastats had to read the new format, and the results still had to
make sense alongside months of saved stats. With each breaking change, that work
grew. Eventually I decided to archive the project.

That experience shaped [Board Vault](/projects/board-vault/). I gave it
its own game catalogue so a group can pick a game without calling an
external API.
