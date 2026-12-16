---
title: "System instructions"
description: "System instructions steer the model's behavior with high authority."
tier: foundational
sidebar:
  order: 1
---

System instructions steer the model's behavior with high authority.

Model APIs accept system instructions as a top-level parameter or as privileged messages in the conversation. The model favors them over conflicting user messages. Stable instructions at the front of the prompt are a primary target for prompt caching, while instructions added later steer the model without breaking the cache.

## Considerations

- Focus instructions on the model's role and goal first, then on rules and constraints.
- Don't put any untrusted or external content into system instructions.

## Specifics

- Anthropic and Google take stable instructions as a top-level parameter and add later ones in the conversation.
- OpenAI expects stable instructions in an opening developer message and applies top-level ones only to the current request, outside the cache.

## References

- [Messages API | Anthropic](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)
- [Mid-conversation instructions | Anthropic](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages)
- [Prompt engineering | OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Text generation | Google](https://aistudio.google.com/docs/text-generation)
- [Mid-conversation instructions | Google](https://aistudio.google.com/docs/mid-conversation-instructions)
