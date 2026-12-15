---
layout: single
title: "macOS: Reset privacy permissions with tccutil"
excerpt: Make an app ask for access again
date: 2026-12-14
header:
    overlay_image: /assets/images/macos-reset-privacy-permissions-tccutil.jpg
    overlay_filter: 0.5
    image_description:
        "An open rusty padlock hanging from a bolt latch on a weathered wooden
        door"
    caption: >-
        Photo:
        [Partonez](https://commons.wikimedia.org/wiki/File:Squire_Old_English_Padlock_and_Latch.jpg),
        [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
    teaser: /assets/images/macos-reset-privacy-permissions-tccutil-thumbnail.jpg
categories:
    - til
tags:
    - macos
    - til
---

If you denied a macOS app access to something like Photos and the prompt never comes
back, reset that permission with `tccutil`, giving it the service name and the
app's bundle identifier. For example:

```shell
> tccutil reset Photos com.ci.sonas.mac
Successfully reset Photos approval status for com.ci.sonas.mac
```

The next time the app asks for Photos, macOS shows the permission prompt again.

The service can be any category in the privacy database, and the bundle identifier
is optional. Leave it off to reset the service for every app, or use `All` as
the service to reset every service for one app:

```shell
tccutil reset AddressBook
tccutil reset All com.apple.Terminal
```

<small>_Drafted with AI and edited by me._</small>
