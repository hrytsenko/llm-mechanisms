---
title: "Context window"
description: "The context window limits the combined input and output tokens of a single request."
tier: foundational
sidebar:
  order: 1
---

The context window limits the combined input and output tokens of a single request.

The input combines system instructions, tool definitions, conversation state, and the new turn; the output, including internal reasoning, fills the rest. Models process input tokens in parallel but generate output tokens one by one, which is why output tokens cost more. Windows reach ~1M tokens on frontier and economy models alike.

## Considerations

- Keep the context small to avoid context rot and lost-in-the-middle degradation.
- Set the output token limit with room for reasoning, and check for truncation.
- Use compaction to stay within the window in long conversations.

## References

- [Context window | Anthropic](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Compaction | Anthropic](https://platform.claude.com/docs/en/build-with-claude/compaction)
- [Conversation state | OpenAI](https://developers.openai.com/api/docs/guides/conversation-state)
- [Compaction | OpenAI](https://developers.openai.com/api/docs/guides/compaction)
- [Context window | Google](https://aistudio.google.com/docs/long-context)
