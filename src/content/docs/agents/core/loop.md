---
title: "Loop"
description: "The agent loop alternates model decisions and actions until the task is done."
tier: foundational
sidebar:
  order: 2
---

The agent loop alternates model decisions and actions until the task is done.

Each turn follows the Thought → Action → Observation framing (ReAct): the model reasons, requests actions, and observes the results the harness returns as new context. Under the hood it's a plain while loop, which ends when the model answers without requesting an action, or earlier, at a limit or on an error.

## Considerations

- Check why the loop stopped before consuming the result — stopping at the turn limit or on an error is not completion.
- Cap the maximum number of turns — without a cap, an agent that cannot complete the task can loop indefinitely.

## Specifics

- Anthropic runs a turn's read-only tool calls concurrently and the rest in sequence, and ends the loop with a result that reports why it stopped.
- OpenAI runs all of a turn's tool calls concurrently, and ends the loop with an error instead of a result in cases such as exceeding the turn cap.
- Google pauses the agent at each event of a turn, such as a model response or a tool result, and the runtime commits its state changes and forwards the event before the agent continues.

## References

- [Loop | Anthropic](https://code.claude.com/docs/en/agent-sdk/agent-loop)
- [Loop | OpenAI](https://openai.github.io/openai-agents-python/running_agents/)
- [Loop | Google](https://adk.dev/runtime/event-loop/)
