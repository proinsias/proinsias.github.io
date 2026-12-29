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
db=$(ls -td ~/Library/Mail/V*/MailData/Envelope\ Index | head -n 1)
if [ -f "$db" ]; then
    /usr/bin/sqlite3 "$db" vacuum
else
    echo "No Mail index found" >&2
fi
open -a Mail
```

The `V*` matches the versioned folder name, which changes between macOS
releases. If an upgrade left more than one, `ls -t` picks the index that changed
most recently. If `sqlite3` can't open the file, give your terminal app Full
Disk Access in System Settings, under Privacy & Security.

Via
[Brett Terpstra](https://brettterpstra.com/2012/09/15/vacuuming-your-mail-app-index-still-works-wonders/).

<small>_Drafted with AI and edited by me._</small>
