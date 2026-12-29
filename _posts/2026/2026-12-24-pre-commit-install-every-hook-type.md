---
layout: single
title: "pre-commit: Install every hook type at once"
excerpt: Set default_install_hook_types in the config
date: 2026-12-24
categories:
    - til
tags:
    - git
    - pre-commit
    - til
---

`pre-commit install` only installs the `pre-commit` hook by default, so a hook
set to run at `commit-msg` or `pre-push` never runs. Listing the hook types at
the top of `.pre-commit-config.yaml` fixes that for everyone who clones the
repo:

```yaml
---
default_install_hook_types:
    - commit-msg
    - pre-commit
    - pre-push
```

Now one command installs all three, and `--install-hooks` sets up the hook
environments straight away instead of on the first commit:

```shell
> pre-commit install --install-hooks
pre-commit installed at .git/hooks/commit-msg
pre-commit installed at .git/hooks/pre-commit
pre-commit installed at .git/hooks/pre-push
```

That lets me move slow checks such as `pylint` to `stages: [pre-push]` and keep
commits fast.

I install pre-commit with uv, with the `pre-commit-uv` plugin so it builds
Python hook environments with uv:

```shell
uv tool install pre-commit --with pre-commit-uv
```

Via [pre-commit.com](https://pre-commit.com/).

<small>_Drafted with AI and edited by me._</small>
