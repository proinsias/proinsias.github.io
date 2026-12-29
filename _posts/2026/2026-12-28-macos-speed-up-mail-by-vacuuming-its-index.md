---
layout: single
title: "macOS: Speed up Mail by vacuuming its index"
excerpt: Compact the SQLite database behind Mail
date: 2026-12-28
categories:
    - til
tags:
    - macos
    - sqlite
    - til
---

Mail keeps its message index in a SQLite database called `Envelope Index`. Over
the years it bloats and Mail slows down. SQLite's `VACUUM` rebuilds the database
without the wasted space.

Quit Mail first so the database isn't in use, then vacuum it and reopen Mail:

```shell
osascript -e 'tell application "Mail" to quit'
/usr/bin/sqlite3 ~/Library/Mail/V*/MailData/Envelope\ Index vacuum
open -a Mail
```

The `V*` matches the versioned folder name, which changes between macOS
releases. If `sqlite3` can't open the file, give your terminal app Full Disk
Access in System Settings, under Privacy & Security.

<small>_Drafted with AI and edited by me._</small>
