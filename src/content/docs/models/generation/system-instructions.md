---
title: "System instructions"
description: "System instructions are a high-authority channel for steering the model's reasoning."
tier: foundational
sidebar:
  order: 1
---

System instructions are a high-authority channel for steering the model's reasoning.

Model APIs expose system instructions as a separate top-level parameter. The model favors them over conflicting user messages, and because they sit at the front of the prompt and rarely change, they're a primary target for prompt caching.

## Considerations

- Focus instructions on the model's role and goal first, then on rules and constraints.
- Don't put any untrusted or external content into system instructions.

## Specifics

- Anthropic and Google accept system instructions mid-conversation, which steer the model without breaking prompt caching.
- OpenAI offers both top-level and developer instructions to steer the model, but only the latter work with prompt caching on its newest models.

## References

- [Messages API | Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)
- [Mid-conversation instructions | Anthropic](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages)
- [Prompt engineering | OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Text generation | Google](https://aistudio.google.com/docs/text-generation)
- [Mid-conversation instructions | Google](https://aistudio.google.com/docs/mid-conversation-instructions)
