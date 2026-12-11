# Examples

Real TILs from this repo, shown with the footer now required on every AI draft.

## Short, code-first

From `_posts/2023/2023-05-01-git-create-an-empty-commit.md`:

````markdown
---
layout: single
title: "Git: Create an empty commit"
excerpt: Using the allow-empty flag
date: 2023-05-01
categories:
    - til
tags:
    - git
    - til
---

Sometimes you need to trigger a CI/CD pipeline without changing any files:

```shell
git commit --allow-empty -m 'Empty commit'
git push
```

Via
[Daniel Genezini](https://dev.to/dgenezini/7-tips-for-improving-your-productivity-with-git-ajg).

<small>_Drafted with AI and edited by me._</small>
````

## Standard, link-based discovery

From `_posts/2026/2026-12-01-use-multiple-claude-accounts-with-mise.md`: open
with the personal problem, explain the mechanism, show the config (wrapped in
`{% raw %}` because it contains `{{ env.HOME }}`), list short caveats as
bullets, and end with the footer.
