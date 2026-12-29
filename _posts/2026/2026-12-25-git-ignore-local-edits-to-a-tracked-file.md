---
layout: single
title: "Git: Ignore local edits to a tracked file"
excerpt: Mark it skip-worktree so personal changes never get staged
date: 2026-12-25
categories:
    - til
tags:
    - git
    - til
---

Some tracked files, like a config file, need my own values locally, and those
changes must never be committed. `.gitignore` doesn't help, because git keeps
tracking a file it already knows. Instead, I tell git to skip it in the working
tree:

```shell
# Ignore my local changes to a tracked file.
git update-index --skip-worktree config.yml

# Track changes again.
git update-index --no-skip-worktree config.yml

# List the files I've marked.
git ls-files -v | grep '^S'
```

While the flag is set, `git status` shows nothing for the file, even after I
edit it.

`--assume-unchanged` looks similar, but it is a performance hint, and git may
still check the file. `--skip-worktree` says what I mean: I changed this on
purpose. The flag lives in my local index, so I set it again in each clone.

One catch: if someone changes the file upstream, `git pull` stops with "Please
commit your changes or stash them before you merge." To get the upstream change
and keep my edit:

```shell
git update-index --no-skip-worktree config.yml
git stash
git pull
git stash pop  # Resolve any conflict here.
git update-index --skip-worktree config.yml
```

For values that change often upstream, a separate untracked local config file is
less work.

Via
[this Stack Overflow answer](https://stackoverflow.com/questions/21756531/git-ignore-local-changes-to-portions-of-tracked-files).

<small>_Drafted with AI and edited by me._</small>
