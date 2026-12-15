---
title: "Telemetry"
description: "Telemetry collects the traces, metrics, and logs the agent emits."
tier: foundational
sidebar:
  order: 3
---

Telemetry collects the traces, metrics, and logs the agent emits.

Telemetry gives a near real-time view of an agent's operational health and expense, surfacing faults that a correct final answer would otherwise hide, such as latency creep, cost spikes, or a tool timing out before the agent recovers. Harnesses propagate trace context from the host application and across agent boundaries, combining both into a single timeline.

## Considerations

- Strip sensitive data such as prompts from telemetry unless you need it.
- Track cost per turn, not per call — resent context makes long loops grow faster than linearly.

## Specifics

- Anthropic builds OpenTelemetry traces, metrics, and logs into the harness, off by default and leaving out the content the agent reads and writes unless enabled.
- OpenAI emits only traces, on by default with inputs and outputs included, to its own dashboard, and reaches other backends through custom trace processors.
- Google implements the OpenTelemetry GenAI semantic conventions, exporting traces, metrics, and logs to any OTLP collector.

## References

- [Telemetry | Anthropic](https://code.claude.com/docs/en/agent-sdk/observability)
- [Telemetry | OpenAI](https://openai.github.io/openai-agents-python/tracing/)
- [Telemetry | Google](https://adk.dev/observability/)
- [Traces | Google](https://adk.dev/observability/traces/)
