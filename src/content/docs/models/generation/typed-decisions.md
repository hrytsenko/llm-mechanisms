---
title: "Typed decisions"
description: "Typed decisions answer a closed question with a probability for each option."
sidebar:
  order: 4
---

Typed decisions answer a closed question with a probability for each option.

A dedicated decision model answers a set of typed questions about the same input, each a yes-or-no check, a choice among options, or a score on an ordered scale. Since the model generates no text, a request completes many times faster than a generative one and bills only input tokens.

## Considerations

- Use typed decisions for high-volume checks such as routing, triage, and evaluation.
- Offer a fallback option, such as "other", for input that fits none of the options.
- Use probability thresholds to escalate uncertain cases to a stronger model or a human.

## Specifics

- Anthropic has no typed decisions.
- OpenAI evaluates whole conversations and caches repeated input.
- Google accepts audio, video, and PDF input beyond text and images.

## References

- [Typed decisions | OpenAI](https://developers.openai.com/api/docs/guides/decisions)
- [Typed decisions | Google](https://aistudio.google.com/docs/decisions-api)
