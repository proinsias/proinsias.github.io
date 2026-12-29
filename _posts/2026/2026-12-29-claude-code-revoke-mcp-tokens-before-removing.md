---
layout: single
title: "Claude Code: Revoke an MCP server's tokens before removing it"
excerpt: claude mcp remove deletes the tokens but doesn't revoke them
date: 2026-12-29
categories:
    - til
tags:
    - claude
    - security
    - til
---

While cleaning up my Claude Code setup, I learned that removing a remote MCP
server isn't the same as signing out of it. `claude mcp remove` deletes the
OAuth tokens and client registration that Claude Code stored, but it doesn't ask
the service that issued them to revoke them.

To revoke them, log out first and then remove the server:

```shell
claude mcp logout <name>
claude mcp remove <name>
```

Logging out asks the authorization server to revoke the tokens, if it supports
revocation. Inside a session, the **Clear authentication** option for the server
in `/mcp` does the same. If the service lists the apps connected to your
account, remove Claude Code there too.

Via [the Claude Code MCP docs](https://code.claude.com/docs/en/mcp).

<small>_Drafted with AI and edited by me._</small>
