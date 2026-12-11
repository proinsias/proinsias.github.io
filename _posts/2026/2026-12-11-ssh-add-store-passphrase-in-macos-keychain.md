---
layout: single
title: "ssh-add: Store the passphrase in the macOS Keychain"
excerpt: Use the --apple-use-keychain flag
date: 2026-12-11
header:
    overlay_image: /assets/images/ssh-add-store-passphrase-in-macos-keychain.jpg
    overlay_filter: 0.5
    image_description: "A bunch of brass keys on a ring, lying on dark fabric"
    caption: >-
        Photo:
        [Pittigrilli](https://commons.wikimedia.org/wiki/File:Various_keys_on_keyring.jpg),
        [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) (resized)
    teaser: /assets/images/ssh-add-store-passphrase-in-macos-keychain-thumbnail.jpg
categories:
    - til
tags:
    - mac
    - ssh
    - til
---

On macOS, `ssh-add --apple-use-keychain` adds a key to the SSH agent and stores
its passphrase in the Keychain:

```shell
ssh-add --apple-use-keychain ~/.ssh/id_ed25519
```

The older `-K` and `-A` flags are deprecated in favor of `--apple-use-keychain`
and `--apple-load-keychain`.

If Homebrew's OpenSSH comes first in your `PATH`, `ssh-add` is its build, which
doesn't have these flags. Call Apple's copy directly:

```shell
/usr/bin/ssh-add --apple-use-keychain ~/.ssh/id_ed25519
```

<small>_Drafted with AI and edited by me._</small>
