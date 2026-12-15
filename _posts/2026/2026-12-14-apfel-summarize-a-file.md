---
layout: single
title: "apfel: Summarize a file"
excerpt: Attach a file to an apfel prompt with the -f flag
date: 2026-12-14
header:
    overlay_image: /assets/images/apfel-summarize-a-file.jpg
    overlay_filter: 0.5
    image_description:
        "A thick stack of loose papers in a ring binder, seen from the edge"
    caption: >-
        Photo: [Niklas
        Bildhauer](https://commons.wikimedia.org/wiki/File:FileStack.jpg), [CC
        BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) (resized)
    teaser: /assets/images/apfel-summarize-a-file-thumbnail.jpg
categories:
    - til
tags:
    - ai
    - cli
    - mac
    - til
---

`apfel` is a command-line wrapper around the on-device Apple Intelligence model.
Its `-f` flag attaches a file to your prompt, so summarizing a document locally
and privately is now a one-liner:

```shell
apfel -f report.pdf "Summarize this"
```

You can repeat `-f` to attach several files, as in
`apfel -f a.txt -f b.txt "Compare these files"`.

The model runs locally and has a small context window. `apfel --model-info`
reports 4096 tokens, so a long report may not fit.

To install `apfel`, use Homebrew:

```shell
brew install apfel
```

<small>_Drafted with AI and edited by me._</small>
