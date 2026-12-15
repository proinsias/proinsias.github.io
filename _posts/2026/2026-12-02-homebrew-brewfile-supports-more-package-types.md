---
layout: single
title: "Homebrew: Brewfile installs more than brew packages"
excerpt: brew bundle handles go, cargo, uv, krew, flatpak and winget too
date: 2026-12-02
categories:
    - til
tags:
    - homebrew
    - til
---

I've kept a [`Brewfile`](https://docs.brew.sh/Brew-Bundle-and-Brewfile) for a
while to capture [homebrew](https://docs.brew.sh) formulae/casks/taps, Mac App
Store apps, and VS Code extensions. TIL that it now also supports
[Go](https://go.dev/), [Cargo](https://crates.io/),
[npm](https://www.npmjs.com/), [uv](https://docs.astral.sh/uv/),
[Flatpak](https://flatpak.org/), [krew](https://krew.sigs.k8s.io/) and
[WinGet](https://github.com/microsoft/winget-cli) packages. `brew bundle` can
then install what would have needed separate `go install`, `cargo install`,
and/or `uv tool install` calls.

For example:

```ruby
cargo "ripgrep"
flatpak "com.visualstudio.code"
go "github.com/charmbracelet/crush"
krew "ctx"
uv "mkdocs"
winget "Steam", id: "Valve.Steam"
```

<small>_Drafted with AI and edited by me._</small>
