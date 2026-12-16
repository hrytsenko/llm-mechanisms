---
title: "Harness"
description: "The agent harness wraps the model with everything that lets it complete tasks."
tier: foundational
sidebar:
  order: 1
---

The agent harness wraps the model with everything that lets it complete tasks.

The harness manages the loop and context, preserves sessions and memory, invokes tools and spawns subagents, and imposes controls and guardrails — each a mechanism of its own, owned by the harness. Vendors ship harnesses as development kits, typically called agent SDKs.

## Considerations

- Prefer the harness's built-in capabilities and conventions — models are often trained against them.
- Revisit custom scaffolding as models improve — remove what they now handle.

## Specifics

- Anthropic ships a complete harness that runs outside your process, configured with code or specifications.
- OpenAI ships a model-native harness that runs inside your process, composed from primitives in code.
- Google ships a framework that runs inside your process, with prescribed structure and a mature ecosystem.

## References

- [Agent SDK | Anthropic](https://code.claude.com/docs/en/agent-sdk/overview)
- [Agents SDK | OpenAI](https://openai.github.io/openai-agents-python/)
- [Agent Development Kit | Google](https://adk.dev/)
