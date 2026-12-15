---
title: "Session"
description: "A session records conversation history across runs."
tier: foundational
sidebar:
  order: 1
---

A session records conversation history across runs.

Harnesses persist sessions in local (disk) or remote (database) stores, which serve two primary scenarios: continuing (or resuming) a session to keep working with prior context, and forking a session to explore an alternative without losing the original.

## Considerations

- A session persists conversation events, not environment changes such as file edits.
- Review sessions to evaluate the trajectory the agent took, not just its final output.

## Specifics

- Anthropic writes session transcripts to local disk, keyed by working directory, and can mirror them to your own store through an adapter.
- OpenAI relies on pluggable stores behind a small interface that reads, appends, and clears conversation items, and can undo the last one.
- Google keeps session state apart from the event history and updates it only through events, so the state is a clean projection of what happened.

## References

- [Session | Anthropic](https://code.claude.com/docs/en/agent-sdk/sessions)
- [Session storage | Anthropic](https://code.claude.com/docs/en/agent-sdk/session-storage)
- [Session | OpenAI](https://openai.github.io/openai-agents-python/sessions/)
- [Session | Google](https://adk.dev/sessions/session/)
