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
---

## The idea

Writing a query from scratch is slow, and most database GUIs hide what they
are doing. Quarry sits in between: you build a query as a pipeline of steps
(filter, join, group, sort), each step shows its intermediate result, and the
generated SQL is always visible and copyable. Like chaining
`.filter().map()` on an array, but for SQL.

## How it's built

- A **Tauri 2** desktop shell in **Rust** handles the native window, file
  dialogs, the OS keyring and the database connections.
- The UI is **Angular** with Signals for all state, styled with Tailwind CSS.
- The [landing site](https://quarrydb.app) is built with Astro and imports the
  app's pipeline types from a shared package, so its interactive demo stays in
  sync with the real app.

## Try it

[Try the interactive query builder](https://quarrydb.app) or download the desktop app for SQLite and MySQL.
