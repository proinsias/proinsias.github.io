---
layout: single
title: "How to find and upgrade SSH and PGP keys"
excerpt: Replace keys on 256-bit curves
date: 2026-12-11 16:32
categories:
    - posts
header:
    overlay_image: /assets/images/how-to-find-and-upgrade-ssh-and-pgp-keys.jpg
    overlay_filter: 0.5
    image_description:
        "Four old iron keys of different sizes lying on a white linen cloth"
    caption: >-
        Photo: [Gunnar
        Creutz](https://commons.wikimedia.org/wiki/File:Gamla_nycklar_8498.jpg),
        [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) (resized)
    teaser: /assets/images/how-to-find-and-upgrade-ssh-and-pgp-keys-thumbnail.jpg
tags:
    - gpg
    - security
    - ssh
---

I know I need to update my public-key encryption keys, given the [news](https://www.nytimes.com/2026/12/07/us/politics/nsa-encryption-ai.html) that
elliptic curve cryptography may be less secure than previously known, but how?

I came across [Seth Larson's](https://sethmlarson.dev/about)
[post on finding and upgrading SSH and PGP keys](https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys).

> I don't think this is a "drop everything and do this now" situation, but the
> timeline of "next three months" seems prudent.

Here's how to list the at-risk keys registered with your SSH agent, and GPG if you use it:

```shell
ssh-add -L | grep -E '^[^ ]*(nistp256|25519)' | grep -vE '^[^ ]*ml-?dsa'
gpg -k --keyid-format long | grep -E '^(pub|sub|sec|ssb)[#>]? +[^/ ]*(25519|256)' | grep -viE 'ky[0-9]|dil[0-9]|ml-?kem|ml-?dsa'
```

You can also check if your SSH agent can generate post-quantum SSH keys:

```shell
ssh -Q key | grep -i mldsa
```

GitHub doesn't support post-quantum ML-DSA for SSH [yet](https://github.com/orgs/community/discussions/214623), so one choice is to use P-384 for now and use the [recommended](https://blog.stribik.technology/2015/01/04/secure-secure-shell.html) 100 rounds of key derivation function calls and a `user@host-YYYYMMDD` comment (makes rotation audits easier):

```shell
ssh-keygen -a 100 -t ecdsa -b 384 -C "$(whoami)@$(hostname -s)-$(date +%Y%m%d)"
```

Unfortunately, my favorite password manager [1Password](https://1password.com) does not support P-384 [yet](https://www.1password.community/developers-69/feature-request-post-quantum-ssh-key-support-ml-dsa-26388/index1.html), so instead I'll use RSA-4096:


```shell
ssh-keygen -a 100 -t rsa -b 4096 -C "$(whoami)@$(hostname -s)-$(date +%Y%m%d)"
```

Once the new key works, I'll unregister the old one from my services and remove it from my SSH agent and various machines.

<small>_Drafted with AI and edited by me._</small>
