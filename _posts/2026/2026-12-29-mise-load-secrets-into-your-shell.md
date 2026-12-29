---
layout: single
title: "mise: Load secrets into your shell with _.source"
excerpt: Source a script so its exports reach your shell
date: 2026-12-29
categories:
    - til
tags:
    - mise
    - shell
    - til
---

I wanted a project's shell to get `GITHUB_TOKEN` from `gh auth token` without
writing the token into a file. An `enter` hook didn't work: a plain hook runs in
its own process, so its `export`s never reach my shell.

`_.source` under `[env]` does work. mise runs the script with bash, takes the
variables it exports and adds them to the environment it manages:

```toml
# mise.local.toml
[env]
_.source = ".mise.local.env.sh"
```

```bash
# .mise.local.env.sh
export GITHUB_API_TOKEN=$(gh auth token)
export GITHUB_TOKEN=${GITHUB_API_TOKEN}
export MISE_GIT_TOKEN=${GITHUB_API_TOKEN}
```

mise reruns the script each time it computes the environment, so keep it fast.
Both files are personal, so I keep them out of git:

```shell
echo 'mise.local.toml' >> .gitignore
echo '.mise.local.env.sh' >> .gitignore
```

Via [the mise environments docs](https://mise.jdx.dev/environments/).

<small>_Drafted with AI and edited by me._</small>
