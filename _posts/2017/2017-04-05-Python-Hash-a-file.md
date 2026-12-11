---
layout: single
title: "Python: Hash a file"
date: 2017-04-05
last_modified_at: 2026-12-11 15:33:21
excerpt: Using the hashlib module
categories:
    - til
tags:
    - python
    - til
---

```python
import hashlib

BLOCKSIZE = 65536  # Divide file into blocks, so we can handle large files.
hash = hashlib.sha1()  # Or use older `hashlib.md5()`.

with open('file.txt', 'rb') as a_file:
    buf = a_file.read(BLOCKSIZE)
    while len(buf) > 0:
        hash.update(buf)
        buf = a_file.read(BLOCKSIZE)

print(hash.hexdigest())
```

Via
[pythoncentral.io](https://web.archive.org/web/20260726011736/https://www.pythoncentral.io/hashing-files-with-python/).
