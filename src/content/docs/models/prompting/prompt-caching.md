---
title: "Prompt caching"
description: "Prompt caching reuses a precomputed prefix to make later requests cheaper and faster."
tier: situational
sidebar:
  order: 3
---

Prompt caching reuses a precomputed prefix to make later requests cheaper and faster.

The cached prefix is the stable head of the prompt — system instructions, tool definitions, inlined documents — with changing content placed after it; any change within the prefix invalidates the cache from that point on. Cache entries expire after a short idle window by default, refreshed on each hit.

## Considerations

- Prefixes below a model-specific minimum (0.5K–4K tokens) aren't cached.
- Skip cache writes on one-off prompts, since writes cost more than regular input.
- Extend cache retention when requests are spaced beyond the idle window.

## Specifics

- Anthropic caches only on request, either for the whole prompt or up to explicit breakpoints.
- OpenAI caches by default, with an optional explicit-only mode.
- Google caches by default, without explicit breakpoints.

## References

- [Prompt caching | Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Prompt caching | OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching)
- [Prompt caching | Google](https://aistudio.google.com/docs/caching)
