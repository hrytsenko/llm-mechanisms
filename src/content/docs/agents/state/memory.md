---
title: "Memory"
description: "Memory carries knowledge across sessions."
tier: situational
sidebar:
  order: 2
---

Memory carries knowledge across sessions.

There are two types: reference memory, which you author to steer the agent, and learned memory, which the agent or platform accumulates across sessions. The harness loads reference memory as instructions that stay in context on every turn. Learned memory loads through progressive disclosure: a summary or index at session start, with details pulled in on demand. Writing learned memory is a separate flow: the agent records memories during the session, or the platform extracts and consolidates them after the session completes.

## Considerations

- Review what the agent writes to learned memory — it steers every later session.
- Instruct the platform what to keep when it consolidates memory — by default, it may prefer less relevant facts.

## Specifics

- Anthropic loads reference memory from user and project folders, and lets the agent write learned memory as notes during the session, loading their index at startup.
- OpenAI injects a memory summary into a sandboxed agent's prompt, leaving details in workspace files, and distills and consolidates memory in two phases after the session.
- Google provides a memory tool the agent uses to read learned memory by semantic search, and a memory service where a model extracts and consolidates memories from a completed session.

## References

- [Memory | Anthropic](https://code.claude.com/docs/en/memory)
- [Memory | OpenAI](https://openai.github.io/openai-agents-python/sandbox/memory/)
- [Memory | Google](https://adk.dev/sessions/memory/)
