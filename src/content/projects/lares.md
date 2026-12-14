---
title: Lares
summary: Tell your AI agent what to remember. Lares turns the files it maintains on your computer into an agenda, a budget and custom views.
image: ../../assets/projects/lares.png
imageAlt: Lares showing tasks from the fictional demo vault grouped by due date
tags: [TypeScript, React, Rust, Tauri]
period: 2026 – present
status: beta
tier: flagship
order: 1
links:
    - { label: Website, url: 'https://lares.dawichi.dev', kind: site }
    - { label: Repository, url: 'https://github.com/dawichi/lares', kind: repo }
caseStudy: true
---

## What happens after the conversation?

“Remind me to check the winter wipers on December 17.” It's easy to put that
in a chat. A week later, I want to see it alongside everything else I need
to do for the car, even if I've forgotten which conversation it was in.

In the [fictional demo vault](https://github.com/dawichi/lares/tree/main/demo-vault),
that task is a row in a Markdown table. The agent can find it by topic.
The dashboard can find it by date. I can open the same row in a text editor.

## Why keep the files in charge?

I wanted to be able to change agents or stop using the dashboard without
having to export my own records. Lares uses Markdown for notes and tasks,
CSV for structured records and YAML for configuration. Local Git history
makes changes reviewable.

The trade-off is that an ordinary edit can break a table. The dashboard
surfaces data issues so I can trace a problem back to the file.

## One way to make changes

The dashboard reads the vault. When I want to record an outcome, it prepares
a prompt for the agent. That adds a handoff, but it keeps the rules for
updating related records in one place. I can still edit the files myself.

The desktop dashboard runs locally without network access. The agent has
its own privacy boundary. An agent that reads a file may send its contents
to its model provider.

## A new view without a new screen

A monthly breakdown of car costs and a board of interview stages need very
different layouts. An agent can define either view in files alongside the
records. The same renderer handles tables, charts and boards.

[Explore the demo data and setup guide](https://github.com/dawichi/lares#readme)
