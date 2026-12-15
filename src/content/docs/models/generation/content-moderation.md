---
title: "Content moderation"
description: "Content moderation screens the model's input and output for harmful content."
tier: foundational
sidebar:
  order: 4
---

Content moderation screens the model's input and output for harmful content.

Moderation works in layers. The model declines requests that violate its usage policies, and platform safety classifiers or filters stop harmful input or output before it reaches the application. A standalone moderation check screens content the application handles on its own, such as user input before it reaches the model.

## Considerations

- Treat a refusal or block as its own outcome; resending the same request rarely helps.
- Add standalone moderation as the application opens up to a wider audience.

## Specifics

- Anthropic's safety classifiers refuse with a dedicated stop reason and can fall back to another model.
- OpenAI's moderation service scores content, standalone or inline with a request, and leaves the decision to the application.
- Google's safety filters are adjustable per category and fail the request with an error when they block.

## References

- [Content moderation | Anthropic](https://platform.claude.com/docs/en/about-claude/use-case-guides/content-moderation)
- [Refusals | Anthropic](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)
- [Content moderation | OpenAI](https://developers.openai.com/api/docs/guides/moderation)
- [Content moderation | Google](https://aistudio.google.com/docs/safety-settings)
