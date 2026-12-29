---
layout: single
title: "uv: Force a dependency version with override-dependencies"
excerpt: Overrule a version that another package pins
date: 2026-12-23
categories:
    - til
tags:
    - python
    - til
    - uv
---

When a package I depend on pins one of its own dependencies too strictly, uv
lets me overrule it in the workspace root's `pyproject.toml`:

```toml
[tool.uv]
override-dependencies = [
    # Always install Werkzeug 2.3.0.
    "werkzeug==2.3.0",
    # Use itsdangerous 2.1.2 when requested by Flask 3.0.0.
    { package = { name = "flask", version = "3.0.0" }, dependencies = ["itsdangerous==2.1.2"] },
]
```

Flask 3.0.0 asks for Werkzeug 3 or later, but with the first override `uv lock`
resolves Werkzeug 2.3.0 anyway.

An override differs from a constraint. A constraint narrows what other packages
ask for, while an override replaces their request with yours. It also installs
nothing on its own: the package still has to be a direct or transitive
dependency. And `uv lock`, `uv sync` and `uv run` only read it from the
workspace root, not from other members or `uv.toml`.

Because an override silences the resolver, I add a comment saying why it's
there, so I know when it can go.

Via
[the uv settings reference](https://docs.astral.sh/uv/reference/settings/#override-dependencies).

<small>_Drafted with AI and edited by me._</small>
