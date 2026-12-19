---
title: Quarry
summary: Build SQL queries visually and inspect the rows after each step. Quarry shows the generated SQL alongside the results for SQLite and MySQL.
image: ../../assets/projects/quarry.png
imageAlt: Quarry demo filtering orders by delivery status and sorting the eight matches by total
tags: [Tauri, Rust, Angular, SQLite]
period: 2026 – present
status: released
tier: side
order: 2
links:
    - { label: Repository, url: 'https://github.com/dawichi/quarrydb', kind: repo }
    - { label: Website, url: 'https://quarrydb.app', kind: site }
caseStudy: true
role: Design & engineering
caseStudyIntro: A query starts with 15 orders and returns eight. Where did the other seven go? I built Quarry so you can follow the rows through each step of a SQL query and see exactly where the result changes.
---

## One result per step

The idea for Quarry came from chaining `.filter()` and `.map()` in JavaScript.
Each operation takes the previous one’s output. I wanted to build SQL queries
the same way and see the rows after every step.

In the example above, the filter keeps eight delivered orders. Sorting by
total puts the largest order first. The count stays at eight. You can select
either step to inspect its rows alongside the SQL.
[Try it with the sample orders](https://quarrydb.app/)

## Which ID did I just filter on?

Joining orders with customers gave me two columns called `id`. MySQL could
reject the query. SQLite could quietly filter on the wrong column and
return a perfectly plausible result.

I made the SQL compiler track the columns each step produces. The order
keeps `id`, and the customer’s ID becomes `customers_id`. The interface uses
that same information to show which columns are available as you rearrange
the query.

[Explore the SQL compiler](https://github.com/dawichi/quarrydb/blob/main/packages/shared/src/pipeline-sql.ts)

## What if someone edits the same row?

Quarry also lets you edit data. You can stage several changes in the Angular
interface and review them together before saving.

I built the Rust database layer to apply those changes in one transaction.
If a row has changed since you loaded it, the entire batch rolls back. You
can check the conflict without wondering which edits went through.

[Download Quarry for SQLite and MySQL](https://quarrydb.app/#download)
