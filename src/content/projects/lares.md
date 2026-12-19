---
title: Lares
summary: Tell your AI agent what to remember. Lares turns the files it maintains on your computer into an agenda, a budget and custom views.
image: ../../assets/projects/lares.png
imageAlt: Lares Daily dashboard showing past-due tasks and items ready for review in separate columns
tags: [TypeScript, React, Rust, Tauri]
period: 2026 – present
status: beta
tier: flagship
order: 1
links:
    - { label: Website, url: 'https://lares.dawichi.dev', kind: site }
    - { label: Repository, url: 'https://github.com/dawichi/lares', kind: repo }
caseStudy: true
role: Design & engineering
caseStudyIntro: Lares grew out of my personal notes and a dashboard I use every day at work. In both systems, an AI agent organizes plain files. I built Lares so other people could use the same approach with their own records.
---

## How do you share a workflow?

When I shared my work setup with two coworkers, I had to decide what would
still be useful once I took out my notes, my projects and my reminders.

For Lares, I separated the rules the agent follows from the records it keeps.
You can try the dashboard with a fictional [demo vault](https://github.com/dawichi/lares/tree/main/demo-vault),
then start your own with just the parts you need.

After I released Lares, both coworkers switched to it. A third coworker
started with Lares from day one. Their feedback helps me decide what to
improve next.

## When is a reminder actually late?

In the demo, submitting a meter reading and deciding whether to renew a lease
both have dates. Miss the first and you’re late. The second is a prompt to
think about a decision.

I split the Daily screen into **Past due** and **Ready for review**. Only
missed deadlines turn red. That way, I can see what needs action without
treating every open question as an emergency.

## Why keep the files in charge?

I wanted to be able to delete Lares and still read everything I’d saved.
I used Markdown for notes and tasks, CSV for structured records and YAML for
configuration. Git keeps a history of changes.

That freedom comes at a cost. A single edit can break a table, so I built a
data issues view that helps me trace errors back to the file.

## Why is the dashboard read-only?

Closing a task can also mean updating a related decision. I wanted one place
to define how those changes fit together. When I click **Record outcome**,
Lares prepares a prompt I can paste into my agent.

It costs an extra step. In return, the dashboard and the agent don’t need
separate rules for updating the same records.

The desktop dashboard works offline. Files the agent reads may go to its
model provider.

[Explore the demo vault and setup guide](https://github.com/dawichi/lares#readme)
