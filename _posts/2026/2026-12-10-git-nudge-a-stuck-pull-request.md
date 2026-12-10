---
layout: single
title: "Git: Nudge a stuck pull request"
excerpt: Push an empty commit when GitHub is stuck on "Processing updates"
date: 2026-12-10
header:
    overlay_image: /assets/images/git-stuck-pr.jpg
    overlay_filter: 0.5
    image_description: "A traffic jam in Nairobi"
    caption: >-
        Photo:
        [Musyajackson](https://commons.wikimedia.org/wiki/File:Traffic_Jam_in_Nairobi.jpg),
        [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
    teaser: /assets/images/git-stuck-pr-thumbnail.jpg
categories:
    - til
tags:
    - git
    - github
    - til
---

Sometimes a pull request (PR) gets stuck on "Processing updates" and never shows
my new commits, even though `git push` says everything went through. Pushing an
empty commit nudges GitHub into refreshing it:

```shell
git commit --allow-empty -m "chore: trigger PR update"
git push
```

If I don't want an extra commit in the history, I can amend the latest commit
and force push instead:

```shell
git commit --amend --no-edit
git push --force-with-lease
```

Via
[this GitHub community discussion](https://github.com/orgs/community/discussions/118716).

<small>_Drafted with AI and edited by me._</small>
