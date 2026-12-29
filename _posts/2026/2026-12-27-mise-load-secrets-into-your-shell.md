---
layout: single
title: "mise: Load secrets into your shell with _.source"
excerpt: Source a script so its exports reach your shell
date: 2026-12-27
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
if token=$(gh auth token) && [ -n "$token" ]; then
    export GITHUB_API_TOKEN="$token"
    export GITHUB_TOKEN="$token"
    export MISE_GIT_TOKEN="$token"
fi
```

The check means that when `gh` can't give me a token, the script sets nothing
instead of exporting empty tokens, and `gh`'s own error message still shows why.

mise reruns the script each time it computes the environment, so keep it fast.
Because the config has an `[env]` section, mise only loads it once I trust it. A
mise command I type in the terminal usually trusts it for me. If mise skips the
file, `mise trust` fixes that.

Both files are personal, so I keep them out of git:

```shell
echo 'mise.local.toml' >> .gitignore
echo '.mise.local.env.sh' >> .gitignore
```

Via [the mise environments docs](https://mise.jdx.dev/environments/).

<small>_Drafted with AI and edited by me._</small>
