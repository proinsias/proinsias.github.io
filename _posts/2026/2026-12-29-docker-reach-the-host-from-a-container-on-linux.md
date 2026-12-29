---
layout: single
title: "Docker: Reach the host from a container on Linux"
excerpt: Map host.docker.internal to host-gateway
date: 2026-12-29
categories:
    - til
tags:
    - docker
    - til
---

On Docker Desktop for macOS and Windows, a container reaches a service on the
host at `host.docker.internal`. On Linux that name doesn't exist until I add it.
Since Docker Engine 20.10, the special `host-gateway` value maps it to the
host's address:

```shell
docker run --add-host=host.docker.internal:host-gateway myimage
```

Or in `docker-compose.yml`:

```yaml
services:
    app:
        image: myimage
        extra_hosts:
            - "host.docker.internal:host-gateway"
```

Now the same connection string works on my Mac and on a Linux CI runner. The
service on the host still has to listen on an address the container can reach,
not only on `127.0.0.1`.

Via
[this Stack Overflow question](https://stackoverflow.com/questions/24319662/from-inside-of-a-docker-container-how-do-i-connect-to-the-localhost-of-the-mach).

<small>_Drafted with AI and edited by me._</small>
