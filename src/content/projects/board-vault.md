---
title: Board Vault
summary: Find a game that fits tonight’s group, see why it works and decide who brings the box. Board Vault combines private collections, RSVPs and play history.
image: ../../assets/projects/board-vault.png
imageAlt: Board Vault Home showing a fictional group’s next game night, shortlisted games and recent sessions
tags: [Angular, NestJS, TypeScript, Turso, Clerk]
period: 2024 – present
status: released
tier: flagship
order: 2
links:
    - { label: Repository, url: 'https://github.com/kois-studio/board-vault', kind: repo }
    - { label: Website, url: 'https://board-vault.com', kind: site }
caseStudy: true
role: Design & engineering
caseStudyIntro: Five people are coming over. We have an hour, and the only person who owns our favorite game just cancelled. What can we play? I designed Board Vault’s recommendations around that question.
---

## Which games can we actually play?

Board Vault combines the shelves of the people coming to game night. I built
the tools for planning a night and expanding the catalogue behind it.

I separated **what’s playable** from **what’s a good fit**. A game needs to
seat everyone, and someone coming has to own it. The group can then favor a
familiar game or try something they’ve never played together.

Each suggestion explains why it made the list. The same inputs produce the
same ranking, so I can reproduce a surprising result in a test.
[Read the scoring rules](https://github.com/kois-studio/board-vault/blob/main/docs/adr/0002-deterministic-explainable-recommendations.md)

## Does everyone need an account?

Getting ten friends together is hard enough without asking all of them to
create an account.

I separated **player profiles from user accounts**. One person can set up
the whole group, add the games each friend owns and record who played.
Even friends who never sign up count when Board Vault suggests what to play.

When a friend joins, they can choose **“This is me”** and review the games
and preferences the group recorded for them. They decide which games to
copy to their own shelf. Their past game nights stay with them.
[See how claiming a profile works](https://github.com/kois-studio/board-vault/blob/main/docs/adr/0027-this-is-me-and-undoing-a-takeover.md)

## Can people find the games they own?

When registration opened, the catalogue mostly reflected what one group
played. I built a check against 342 popular games, including the local titles
people search for. The catalogue had 167 of them.

I built a tool to import titles in batches and added missing games by hand.
Coverage on that list rose **from 49% to 98%**, or 336 of 342 games.
[See how I measured it](https://github.com/kois-studio/board-vault/commit/0de4b81dec3236674daefadb21fdb9f0b7fcf393)

[Try a sample game night](https://board-vault.com/#how-it-works)
