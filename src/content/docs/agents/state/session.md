---
title: "Session"
description: "A session records the history of the agent loop — messages, tool calls, and their results."
tier: foundational
sidebar:
  order: 1
---

A session records the history of the agent loop — messages, tool calls, and their results.

Harnesses persist sessions in local (disk) or remote (database) stores so you can reuse them later. The two primary scenarios are continuing (or resuming) a session to keep working with prior context, and forking a session to explore an alternative without losing the original.

## Considerations

- A session persists conversation events, not environment changes such as file edits.
- Harnesses use compaction on long sessions to manage context size.
- Review sessions to evaluate the path the agent took, not just its final output.

## Specifics

- Anthropic writes sessions to local disk, keyed by working directory — resuming from another host requires mirroring transcripts to a shared store.
- OpenAI relies on pluggable stores behind a small interface that reads, appends, and clears conversation items, and can undo the last one.
- Google derives session state from the event history — changes flow through committed events rather than in-place updates, so the state is a clean projection of what happened.

## References

- [Session | Anthropic](https://code.claude.com/docs/en/agent-sdk/sessions)
- [Session | OpenAI](https://openai.github.io/openai-agents-python/sessions/)
- [Session | Google](https://adk.dev/sessions/session/)
