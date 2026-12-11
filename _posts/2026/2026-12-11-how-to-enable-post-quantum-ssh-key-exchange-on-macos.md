---
layout: single
title: "How to enable post-quantum SSH key exchange on macOS"
excerpt:
    A Mac skips post-quantum key exchange by default; one config line fixes it
date: 2026-12-11 17:19
categories:
    - posts
header:
    overlay_image: /assets/images/how-to-enable-post-quantum-ssh-key-exchange-on-macos.jpg
    overlay_filter: 0.5
    image_description: "Two people shaking hands against a plain grey wall"
    caption: >-
        Photo: [Amtec
        Photos](https://commons.wikimedia.org/wiki/File:Man_and_Woman_Shaking_Hands.jpg),
        [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) (resized)
    teaser: /assets/images/how-to-enable-post-quantum-ssh-key-exchange-on-macos-thumbnail.jpg
tags:
    - mac
    - security
    - ssh
---

Flavio Copes's
[post on post-quantum SSH key exchange on macOS](https://flaviocopes.com/macos-ssh-post-quantum/)
covers a gap: a modern Mac running OpenSSH 10 still uses a classical key
exchange by default, even when the server supports post-quantum encryption.

Flavio's fix is for the key exchange, which protects each connection. On macOS,
`/etc/ssh/crypto.conf` puts `ecdh-sha2-nistp256` first, so a Mac skips
post-quantum key exchange by default. He overrides that in `~/.ssh/config`:

> Put this line at the very top of `~/.ssh/config`, above any `Host` block, so
> it applies before anything else:

```text
KexAlgorithms ^mlkem768x25519-sha256,sntrup761x25519-sha512
```

The `^` moves these two algorithms to the front of the default list instead of
replacing it, so older servers still connect. Check the result against GitHub:

```shell
ssh -v -T git@github.com 2>&1 | grep "kex: algorithm"
```

After the change, Flavio gets `mlkem768x25519-sha256` there. A server too old
for post-quantum key exchange will still fall back to a classical one.

<small>_Drafted with AI and edited by me._</small>
