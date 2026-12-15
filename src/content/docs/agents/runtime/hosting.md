---
title: "Hosting"
description: "Hosting provides the infrastructure that runs the whole agent."
tier: foundational
sidebar:
  order: 1
---

Hosting provides the infrastructure that runs the whole agent.

Platforms support two variants for hosting agents: managed, where the platform runs them for you, and self-hosted, where your infrastructure runs the agent instances. Self-hosting ranges from a lighter container-based variant to a heavier VM-based one, balancing isolation against complexity.

## Considerations

- Persist state outside the serving process — otherwise a restarted agent cannot resume its run.
- Choose between managed and self-hosted early — switching can mean rebuilding the agent.

## Specifics

- Anthropic and OpenAI offer API-first managed runtimes that run their own harness rather than your SDK agent.
- Google hosts the same SDK agent across managed and self-hosted runtimes.

## References

- [Hosting | Anthropic](https://code.claude.com/docs/en/agent-sdk/hosting)
- [Managed hosting | Anthropic](https://platform.claude.com/docs/en/managed-agents/overview)
- [Agents | OpenAI](https://developers.openai.com/api/docs/guides/agents)
- [Managed hosting | OpenAI](https://developers.openai.com/api/docs/guides/agents-api/overview)
- [Hosting | Google](https://adk.dev/deploy/)
